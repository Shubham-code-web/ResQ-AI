import React, { useState, useEffect, useRef } from "react";
import {
  Zap,
  Activity,
  AlertTriangle,
  Flame,
  CheckCircle2,
  Clock,
  Volume2,
  VolumeX,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Award,
  ChevronRight,
  TrendingUp,
  ShieldAlert,
  ArrowRight,
  MessageSquare,
  HelpCircle,
  FileText,
  Plus,
  Trash2,
  Calendar,
  Layers,
  ChevronDown,
  Info,
  Check,
  Compass,
  Copy,
  Sliders,
  ExternalLink
} from "lucide-react";
import { HACKATHON_SECTIONS, HackathonSection } from "./data";
import { Task, Subtask, Habit, SmartSchedule, ProcrastinationCoaching, EmergencyRescuePlan, DailyBriefing } from "./types";
import { audioEngine } from "./audio";

// Setup high-fidelity default demo data for the student-centric demo
const DEFAULT_TASKS: Task[] = [
  {
    id: "task-1",
    title: "Organic Chemistry Lab Report",
    description: "Write the comprehensive reaction mechanism of esterification and summarize experimental outcomes.",
    deadline: "Tonight at 11:59 PM",
    priority: "urgent",
    status: "pending",
    subtasks: [
      { title: "Draw chemical structures on scrap paper", durationMinutes: 5, description: "Bypass typing stress; sketch key structures first.", completed: false },
      { title: "Draft Esterification introduction", durationMinutes: 15, description: "Write 3 simple sentences explaining esters.", completed: false },
      { title: "List experimental measurements", durationMinutes: 10, description: "Copy raw numbers directly from lab manual.", completed: false }
    ],
    subtasksRationale: "High cognitive resistance detected. We started with low-friction visual sketching to bypass action paralysis.",
    analysis: {
      taskId: "task-1",
      quadrant: "Do First",
      reason: "Worth 15% of grade and due in under 12 hours. Clear non-essential items immediately."
    }
  },
  {
    id: "task-2",
    title: "Venture Pitch Slide Deck Draft",
    description: "Build the customer discovery and problem-solution slides for the final startup proposal.",
    deadline: "Tomorrow afternoon",
    priority: "high",
    status: "pending",
    subtasks: [
      { title: "Synthesize user interview quotes", durationMinutes: 10, description: "Extract the best 3 pain point quotes.", completed: false }
    ],
    analysis: {
      taskId: "task-2",
      quadrant: "Do First",
      reason: "High peer presentation impact. Draft slides today so tomorrow is pure delivery practice."
    }
  },
  {
    id: "task-3",
    title: "Review Biology Midterm Study Guide",
    description: "Review cellular metabolism cycles, electron transport chain, and glycolysis pathways.",
    deadline: "In 3 days",
    priority: "medium",
    status: "pending",
    subtasks: []
  },
  {
    id: "task-4",
    title: "Organize Dorm Workstation",
    description: "Clear monitors, sort cables, and archive old paper handouts to clean visual workspace.",
    deadline: "No rush",
    priority: "low",
    status: "completed",
    subtasks: []
  }
];

const DEFAULT_HABITS: Habit[] = [
  { id: "habit-1", title: "Review top priorities before opening phone", streak: 8, frequency: "daily", completedToday: true },
  { id: "habit-2", title: "5-min Mindful Deep Breathing Break", streak: 4, frequency: "daily", completedToday: false },
  { id: "habit-3", title: "Stay Hydrated (3L Pure Water)", streak: 12, frequency: "daily", completedToday: true }
];

export default function App() {
  // Navigation & Workspace Switcher
  const [activeWorkspace, setActiveWorkspace] = useState<"interactive" | "docs">("interactive");
  const [activeDocSection, setActiveDocSection] = useState<string>("problem-analysis");

  // Core App States
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem("lifesaver_tasks");
    return saved ? JSON.parse(saved) : DEFAULT_TASKS;
  });

  const [habits, setHabits] = useState<Habit[]>(() => {
    const saved = localStorage.getItem("lifesaver_habits");
    return saved ? JSON.parse(saved) : DEFAULT_HABITS;
  });

  // Task selection for coaching/details
  const [selectedTaskId, setSelectedTaskId] = useState<string>("task-1");

  // New task form fields
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskDesc, setNewTaskDesc] = useState("");
  const [newTaskDeadline, setNewTaskDeadline] = useState("");
  const [newTaskPriority, setNewTaskPriority] = useState<"low" | "medium" | "high" | "urgent">("medium");

  // New habit form fields
  const [newHabitTitle, setNewHabitTitle] = useState("");

  // AI Loading & Simulated Fallbacks
  const [aiLoading, setAiLoading] = useState<Record<string, boolean>>({});
  const [aiError, setAiError] = useState<string | null>(null);

  // Procrastination Coach
  const [showCoach, setShowCoach] = useState(false);
  const [procrastinationInput, setProcrastinationInput] = useState("");
  const [coachingResult, setCoachingResult] = useState<ProcrastinationCoaching | null>(null);

  // Emergency Rescue Mode
  const [showRescueConsole, setShowRescueConsole] = useState(false);
  const [rescueHours, setRescueHours] = useState(3);
  const [rescuePlan, setRescuePlan] = useState<EmergencyRescuePlan | null>(null);
  const [rescueTargetTask, setRescueTargetTask] = useState<string>("task-1");

  // Smart Scheduler parameters
  const [availableHours, setAvailableHours] = useState(6);
  const [startHour, setStartHour] = useState("09:00");
  const [smartSchedule, setSmartSchedule] = useState<SmartSchedule | null>(null);

  // Focus Bubble Mode states
  const [activeFocusTask, setActiveFocusTask] = useState<Task | null>(null);
  const [isFocusing, setIsFocusing] = useState(false);
  const [focusTimeLeft, setFocusTimeLeft] = useState(25 * 60);
  const [focusTimerRunning, setFocusTimerRunning] = useState(false);
  const [pomodoroCycles, setPomodoroCycles] = useState(0);
  const [ambienceSound, setAmbienceSound] = useState<"none" | "lofi" | "rain" | "space">("lofi");
  const [visualizerBars, setVisualizerBars] = useState<number[]>([15, 30, 10, 45, 20, 35, 12, 50, 25, 40]);

  // Future Self Simulator parameters
  const [simulatorDelayRate, setSimulatorDelayRate] = useState<number>(30); // Percentage of task delay multiplier

  // Daily AI Morning Briefing state
  const [dailyBriefing, setDailyBriefing] = useState<DailyBriefing | null>(() => {
    const saved = localStorage.getItem("lifesaver_briefing");
    return saved ? JSON.parse(saved) : {
      pepTalk: "Rise and shine! Today, let's treat action paralysis as a simple brain hack challenge rather than a moral failing. You've conquered harder weeks than this.",
      missionBullets: [
        "Settle the Chemistry Lab Report sketch before lunch.",
        "Synthesize customer quotes for the Venture Slides.",
        "Take a 5-minute deep breath to reset neural fatigue."
      ],
      dailyQuote: "Perfectionism is procrastination in a fancy coat. Let's make something beautifully terrible first."
    };
  });

  // Clipboard copy feedback
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  // Radar sweep sound state
  const [radarAudioEnabled, setRadarAudioEnabled] = useState(false);

  // Sync Focus Ambience state with actual synthesizer
  useEffect(() => {
    if (ambienceSound === "none") {
      audioEngine.stopAmbience();
    } else {
      audioEngine.startAmbience(ambienceSound);
    }
    return () => {
      audioEngine.stopAmbience();
    };
  }, [ambienceSound]);

  // Synchronized Radar audio sweeps
  useEffect(() => {
    const currentPending = tasks.filter(t => t.status === "pending");
    if (!radarAudioEnabled || currentPending.length === 0) return;
    
    // Play immediately on toggle
    const highestPriority = currentPending.some(t => t.priority === "urgent") ? "urgent" :
                            currentPending.some(t => t.priority === "high") ? "high" :
                            currentPending.some(t => t.priority === "medium") ? "medium" : "low";
    audioEngine.playRadarPing(highestPriority);

    const interval = setInterval(() => {
      const livePending = tasks.filter(t => t.status === "pending");
      const highest = livePending.some(t => t.priority === "urgent") ? "urgent" :
                      livePending.some(t => t.priority === "high") ? "high" :
                      livePending.some(t => t.priority === "medium") ? "medium" : "low";
      audioEngine.playRadarPing(highest);
    }, 6000);

    return () => clearInterval(interval);
  }, [radarAudioEnabled, tasks]);

  // Audio simulation ticker ref for Focus Bubble visualizer
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem("lifesaver_tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("lifesaver_habits", JSON.stringify(habits));
  }, [habits]);

  // Pomodoro Ticker
  useEffect(() => {
    let interval: any = null;
    if (focusTimerRunning && focusTimeLeft > 0) {
      interval = setInterval(() => {
        setFocusTimeLeft(prev => prev - 1);
        // Simulate bouncing equalizer bars for ambient background visualizer
        if (ambienceSound !== "none") {
          setVisualizerBars(bars => bars.map(() => Math.floor(Math.random() * 50) + 10));
        }
      }, 1000);
    } else if (focusTimeLeft === 0 && focusTimerRunning) {
      audioEngine.playGong();
      setFocusTimerRunning(false);
      setPomodoroCycles(prev => prev + 1);
      alert("🎉 Focus session completed! Your Future Self is incredibly grateful.");
      setFocusTimeLeft(25 * 60);
    }
    return () => clearInterval(interval);
  }, [focusTimerRunning, focusTimeLeft, ambienceSound]);

  // Calculate stats
  const completedTasksCount = tasks.filter(t => t.status === "completed").length;
  const pendingTasks = tasks.filter(t => t.status === "pending");
  const criticalTasksCount = pendingTasks.filter(t => t.priority === "urgent" || t.priority === "high").length;
  const averageHabitStreak = habits.length ? Math.round(habits.reduce((acc, h) => acc + h.streak, 0) / habits.length) : 0;
  
  // Calculate dynamic hackathon-winning "Productivity Score" & XP
  const baseScore = 60;
  const taskCompletionBonus = completedTasksCount * 10;
  const habitBonus = habits.filter(h => h.completedToday).length * 5;
  const delayPenalty = Math.round(simulatorDelayRate * 0.4);
  const computedProductivityScore = Math.max(10, Math.min(100, baseScore + taskCompletionBonus + habitBonus - delayPenalty));
  const userXP = 1200 + (completedTasksCount * 100) + (habits.reduce((acc, h) => acc + h.streak * 20, 0));

  // Server API handler with fail-safe local simulation generators
  const callServerApi = async (endpoint: string, body: object, fallbackGenerator: () => any) => {
    setAiError(null);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.message || errData.error || `Server responded with status ${response.status}`);
      }

      return await response.json();
    } catch (error: any) {
      console.warn(`API server failure on ${endpoint}. Falling back to client-side model logic:`, error.message);
      // Give users elegant non-blocking hint that we are executing locally
      setAiError("Simulated Node: Server running in fallback mode. Mock AI generated response to preserve high-fidelity offline functionality.");
      return fallbackGenerator();
    }
  };

  // 1. Task Operations
  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    audioEngine.playClick();
    const newTask: Task = {
      id: "task-" + Date.now(),
      title: newTaskTitle,
      description: newTaskDesc,
      deadline: newTaskDeadline || "In 24 hours",
      priority: newTaskPriority,
      status: "pending",
      subtasks: []
    };
    const updated = [newTask, ...tasks];
    setTasks(updated);
    setSelectedTaskId(newTask.id);
    setNewTaskTitle("");
    setNewTaskDesc("");
    setNewTaskDeadline("");
    setNewTaskPriority("medium");
  };

  const handleDeleteTask = (id: string) => {
    audioEngine.playClick();
    const remaining = tasks.filter(t => t.id !== id);
    setTasks(remaining);
    if (selectedTaskId === id) {
      setSelectedTaskId(remaining.length > 0 ? remaining[0].id : "");
    }
  };

  const handleToggleTask = (id: string) => {
    let wasCompleted = false;
    setTasks(tasks.map(t => {
      if (t.id === id) {
        wasCompleted = t.status !== "completed";
        return { ...t, status: t.status === "completed" ? "pending" : "completed" };
      }
      return t;
    }));
    if (wasCompleted) {
      audioEngine.playSuccessChime();
    } else {
      audioEngine.playClick();
    }
  };

  const handleToggleSubtask = (taskId: string, subIndex: number) => {
    let wasCompleted = false;
    setTasks(tasks.map(t => {
      if (t.id === taskId && t.subtasks) {
        const updatedSub = [...t.subtasks];
        wasCompleted = !updatedSub[subIndex].completed;
        updatedSub[subIndex] = { ...updatedSub[subIndex], completed: !updatedSub[subIndex].completed };
        return { ...t, subtasks: updatedSub };
      }
      return t;
    }));
    if (wasCompleted) {
      audioEngine.playSuccessChime();
    } else {
      audioEngine.playClick();
    }
  };

  // 2. Habit Operations
  const handleAddHabit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHabitTitle.trim()) return;
    audioEngine.playClick();
    const newHabit: Habit = {
      id: "habit-" + Date.now(),
      title: newHabitTitle,
      streak: 0,
      frequency: "daily",
      completedToday: false
    };
    setHabits([...habits, newHabit]);
    setNewHabitTitle("");
  };

  const handleToggleHabit = (id: string) => {
    let wasCompleted = false;
    setHabits(habits.map(h => {
      if (h.id === id) {
        const completed = !h.completedToday;
        wasCompleted = completed;
        return {
          ...h,
          completedToday: completed,
          streak: completed ? h.streak + 1 : Math.max(0, h.streak - 1)
        };
      }
      return h;
    }));
    if (wasCompleted) {
      audioEngine.playSuccessChime();
    } else {
      audioEngine.playClick();
    }
  };

  // AI ACTIONS

  // Action: AI Prioritize Tasks (Eisenhower Re-ordering)
  const triggerAiPrioritization = async () => {
    setAiLoading(prev => ({ ...prev, prioritize: true }));
    const payload = {
      tasks: tasks.map(t => ({ id: t.id, title: t.title, description: t.description, deadline: t.deadline }))
    };

    const result = await callServerApi("/api/ai/prioritize", payload, () => {
      const prioritizedTaskIds = [...tasks].sort((a, b) => {
        const score = (t: Task) => (t.priority === 'urgent' ? 4 : t.priority === 'high' ? 3 : t.priority === 'medium' ? 2 : 1);
        return score(b) - score(a);
      }).map(t => t.id);

      const analyses = tasks.map(t => {
        let quadrant = "Schedule";
        let reason = "This is a great milestone project. Let's schedule a deep focus block to execute without mental blockages.";
        if (t.priority === "urgent") {
          quadrant = "Do First";
          reason = "Due tonight! This is causing underlying anxiety. Start drawing quick drafts immediately.";
        } else if (t.priority === "high") {
          quadrant = "Do First";
          reason = "High grading weight. Tackling a draft outline now relieves high passive stress levels.";
        } else if (t.priority === "low") {
          quadrant = "Decline";
          reason = "Low systemic return on investment. Minimize this or process as a rapid 5-minute workspace tidying ritual.";
        }
        return { taskId: t.id, quadrant, reason };
      });

      return { prioritizedTaskIds, analyses };
    });

    if (result) {
      const { prioritizedTaskIds, analyses } = result;
      const orderedTasks = [...tasks].sort((a, b) => {
        const indexA = prioritizedTaskIds.indexOf(a.id);
        const indexB = prioritizedTaskIds.indexOf(b.id);
        if (indexA === -1) return 1;
        if (indexB === -1) return -1;
        return indexA - indexB;
      });

      const withAnalyses = orderedTasks.map(t => {
        const foundAnalysis = analyses.find((a: any) => a.taskId === t.id);
        return {
          ...t,
          analysis: foundAnalysis || t.analysis,
          isCustomPrioritized: true
        };
      });

      setTasks(withAnalyses);
    }
    setAiLoading(prev => ({ ...prev, prioritize: false }));
  };

  // Action: AI Task Breakdown
  const triggerTaskBreakdown = async (taskId: string) => {
    const targetTask = tasks.find(t => t.id === taskId);
    if (!targetTask) return;

    setAiLoading(prev => ({ ...prev, [taskId]: true }));
    const payload = {
      taskTitle: targetTask.title,
      deadline: targetTask.deadline,
      description: targetTask.description
    };

    const result = await callServerApi("/api/ai/breakdown", payload, () => {
      return {
        subtasks: [
          { title: "Open files and make a blank document", durationMinutes: 2, description: "Just write the title. That's the entire battle.", completed: false },
          { title: "Draft bullet points of your 3 main arguments", durationMinutes: 10, description: "Write simple fragments, ignoring full sentence grammar for now.", completed: false },
          { title: "Write a sloppy initial introduction paragraph", durationMinutes: 15, description: "Allow it to be bad. The inner editor is banned during this step.", completed: false }
        ],
        rationale: "By splitting this project into subtasks where the first action takes only 120 seconds, we stop the brain from running away in fear."
      };
    });

    if (result) {
      setTasks(tasks.map(t => {
        if (t.id === taskId) {
          return {
            ...t,
            subtasks: result.subtasks.map((st: any) => ({ ...st, completed: false })),
            subtasksRationale: result.rationale
          };
        }
        return t;
      }));
    }
    setAiLoading(prev => ({ ...prev, [taskId]: false }));
  };

  // Action: Smart Daily Scheduler
  const triggerSmartSchedule = async () => {
    setAiLoading(prev => ({ ...prev, schedule: true }));
    const payload = {
      tasks: pendingTasks.map(t => ({ title: t.title, priority: t.priority })),
      availableHours,
      startHour
    };

    const result = await callServerApi("/api/ai/schedule", payload, () => {
      return {
        timeSlots: [
          { timeRange: "09:00 - 10:15", activity: "High-Cognitive deep work: " + (pendingTasks[0]?.title || "Organic Chemistry Lab Report"), type: "work", focusTip: "Close all messenger tabs. Set phone to black and white." },
          { timeRange: "10:15 - 10:30", activity: "Mindful Hydration Break", type: "break", focusTip: "Stretch arms, step outside or look out a window to reset visual focal depth." },
          { timeRange: "10:30 - 11:30", activity: "Medium-Cognitive work: " + (pendingTasks[1]?.title || "Venture Pitch Slide Deck Draft"), type: "work", focusTip: "Focus solely on slide flow, leave fancy transitions for later." },
          { timeRange: "11:30 - 11:45", activity: "Box Breathing session", type: "breathing", focusTip: "4s inhale, 4s hold, 4s exhale, 4s hold. Lowers pre-deadline cortisol." }
        ],
        scheduleRationale: "Interleaving short high-focus sprints with deliberate breathing cycles stops you from hitting the burnout wall by early afternoon."
      };
    });

    if (result) {
      setSmartSchedule(result);
    }
    setAiLoading(prev => ({ ...prev, schedule: false }));
  };

  // Action: Procrastination Coaching Conversation
  const triggerProcrastinationCoach = async () => {
    const targetTask = tasks.find(t => t.id === selectedTaskId);
    if (!targetTask) return;

    setAiLoading(prev => ({ ...prev, coaching: true }));
    const payload = {
      taskTitle: targetTask.title,
      procrastinationFeelings: procrastinationInput
    };

    const result = await callServerApi("/api/ai/coaching", payload, () => {
      return {
        procrastinationRating: 8,
        cognitiveDistortion: "All-or-Nothing Thinking",
        actionableFirstStep: "Open the file, write exactly 15 garbage words, and then close it or walk away if you wish.",
        mentorAdvice: "You are avoiding this because you feel that if you don't write an A+ essay instantly, it is a failure. Forgive yourself for being overwhelmed, and let's make a terrible, messy draft. Bad drafts are easily edited; blank screens are paralyzing."
      };
    });

    if (result) {
      setCoachingResult(result);
    }
    setAiLoading(prev => ({ ...prev, coaching: false }));
  };

  // Action: Emergency Rescue (Deadline Crisis Mode)
  const triggerCrisisRescue = async () => {
    const targetTask = tasks.find(t => t.id === rescueTargetTask);
    if (!targetTask) return;

    setAiLoading(prev => ({ ...prev, rescue: true }));
    const payload = {
      taskTitle: targetTask.title,
      hoursRemaining: rescueHours
    };

    const result = await callServerApi("/api/ai/rescue", payload, () => {
      return {
        survivalPlan: [
          "Spend exactly 10 minutes writing a bulleted core skeleton.",
          "Write simple, unpolished sentences filling each bullet, aiming for raw completion.",
          "Compile, format immediately, and submit. Done is infinitely better than perfect!"
        ],
        scopeReduction: [
          "Bypass elaborate custom diagrams; use basic text-based tables or raw descriptions.",
          "Cut secondary reference appendixes entirely. Focus purely on main rubrics."
        ],
        encouragement: "The panic is real, but you are fully capable of drafting a passing piece in 2 hours. Move fast, suppress your inner critic, and build momentum!"
      };
    });

    if (result) {
      setRescuePlan(result);
    }
    setAiLoading(prev => ({ ...prev, rescue: false }));
  };

  // Action: Generate Daily Briefing
  const triggerDailyBriefing = async () => {
    setAiLoading(prev => ({ ...prev, briefing: true }));
    const payload = {
      tasks: tasks.map(t => ({ title: t.title, priority: t.priority, status: t.status })),
      habits: habits.map(h => ({ title: h.title, streak: h.streak, completed: h.completedToday }))
    };

    const result = await callServerApi("/api/ai/briefing", payload, () => {
      return {
        pepTalk: "A fresh morning awaits! Remember, you are not lazy. You are just protecting your nervous system from conceptual overwhelm. Let's make today about progress, not pressure.",
        missionBullets: [
          "Break down your O-Chem Lab Report with AI (takes 3 mins).",
          "Complete habit 'Review priorities' to build initial micro-momentum.",
          "Start your first 25-minute Pomodoro focus block on startup slides."
        ],
        dailyQuote: "The secret to getting ahead is simply starting. The secret to starting is breaking complex, scary tasks into small, approachable chunks."
      };
    });

    if (result) {
      setDailyBriefing(result);
      localStorage.setItem("lifesaver_briefing", JSON.stringify(result));
    }
    setAiLoading(prev => ({ ...prev, briefing: false }));
  };

  const currentSelectedTask = tasks.find(t => t.id === selectedTaskId);

  return (
    <div className="min-h-screen bg-[#090a0f] text-slate-100 font-sans flex flex-col relative overflow-x-hidden selection:bg-purple-500/30 selection:text-white">
      
      {/* Glow Orbs background */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none -translate-y-1/2" />
      <div className="absolute bottom-1/4 right-10 w-[450px] h-[450px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* HEADER BAR */}
      <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-md sticky top-0 z-40 px-6 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
                <Zap className="h-5 w-5 text-white animate-pulse" />
              </div>
              <span className="absolute -bottom-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
            </div>
            <div>
              <h1 className="font-display font-bold text-lg tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-200 to-purple-200">
                ResQ AI
              </h1>
              <div className="flex items-center gap-1.5 text-[11px] text-indigo-400 font-mono">
                <Activity className="h-3 w-3 animate-pulse" />
                <span>AI Study Companion for Students</span>
              </div>
            </div>
          </div>

          {/* Gamified Level & XP system */}
          <div className="hidden md:flex items-center gap-4 bg-slate-900/60 px-4 py-1.5 rounded-xl border border-slate-800/80">
            <div className="text-right">
              <div className="text-xs font-semibold text-indigo-300">Study Level 3</div>
              <div className="text-[10px] font-mono text-slate-400">{userXP} XP</div>
            </div>
            <div className="w-24 bg-slate-800 h-2 rounded-full overflow-hidden relative">
              <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full transition-all duration-500" style={{ width: "65%" }}></div>
            </div>
            <div className="flex items-center gap-1 bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded text-xs font-bold font-mono">
              <Flame className="h-3.5 w-3.5 text-amber-500 animate-bounce" />
              <span>12 Day Streak</span>
            </div>
          </div>

          {/* Nav / View selector */}
          <div className="flex items-center bg-slate-900 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveWorkspace("interactive")}
              className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeWorkspace === "interactive"
                  ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              My Dashboard
            </button>
            <button
              onClick={() => setActiveWorkspace("docs")}
              className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1 ${
                activeWorkspace === "docs"
                  ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <FileText className="h-3 w-3" />
              <span>Project Reports & Prompts</span>
            </button>
          </div>

        </div>
      </header>

      {/* ERROR / Fallback Mode banner */}
      {aiError && (
        <div className="bg-slate-900/90 border-b border-indigo-500/20 px-6 py-2">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 text-xs font-mono text-indigo-300">
            <div className="flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-indigo-400 animate-pulse" />
              <span>{aiError}</span>
            </div>
            <button 
              onClick={() => setAiError(null)}
              className="text-slate-400 hover:text-slate-200 underline font-sans text-[10px]"
            >
              Dismiss Info
            </button>
          </div>
        </div>
      )}

      {/* CORE WORKSPACE */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 flex flex-col gap-6">

        {activeWorkspace === "interactive" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

            {/* LEFT COLUMN: AI Twin & Daily Briefing (4 Cols) */}
            <div className="lg:col-span-4 flex flex-col gap-6">

              {/* SECTION: AI STUDY BUDDY AVATAR & MOTIVATION */}
              <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-2xl p-5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-3 text-[10px] font-mono text-indigo-500/60">StudyBuddy v1.0</div>
                
                <div className="flex items-center gap-4">
                  {/* Cybernetic Animated Avatar */}
                  <div className="relative flex-shrink-0">
                    <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-purple-500 via-indigo-500 to-pink-500 opacity-70 blur-md group-hover:opacity-100 transition-opacity animate-pulse" />
                    <div className="relative w-16 h-16 rounded-full bg-slate-950 flex items-center justify-center border border-slate-800">
                      <div className="w-12 h-12 rounded-full border-2 border-dashed border-indigo-400/60 animate-spin flex items-center justify-center">
                        <div className="w-8 h-8 rounded-full border border-purple-400 animate-ping" />
                      </div>
                      <Sparkles className="absolute h-5 w-5 text-indigo-400 animate-pulse" />
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display font-semibold text-white tracking-tight flex items-center gap-1.5">
                      <span>StudyBuddy</span>
                      <span className="text-[9px] font-mono bg-indigo-500/20 text-indigo-300 px-1.5 py-0.5 rounded-full uppercase tracking-wider">AI Coach</span>
                    </h3>
                    <p className="text-xs text-slate-400">
                      AI Status: <span className="text-emerald-400 font-mono font-bold">Active & Ready</span>
                    </p>
                    <p className="text-[11px] text-indigo-300/80 italic mt-1 font-mono">
                      &quot;Ready to tackle these assignments!&quot;
                    </p>
                  </div>
                </div>

                {/* AI PEER MOTIVATION GREETING */}
                <div className="mt-4 bg-slate-950/60 rounded-xl p-3.5 border border-slate-800/50">
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    {dailyBriefing?.pepTalk}
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <div className="text-[10px] text-slate-500 font-mono">
                    Quote of the Day:
                  </div>
                  <button 
                    onClick={triggerDailyBriefing}
                    disabled={aiLoading.briefing}
                    className="text-[10px] text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors"
                  >
                    <RotateCcw className="h-2.5 w-2.5" />
                    <span>Get New AI Quote & Tips</span>
                  </button>
                </div>
                <p className="text-xs text-indigo-300/90 italic mt-1 font-sans border-l-2 border-indigo-500/40 pl-2.5">
                  &ldquo;{dailyBriefing?.dailyQuote}&rdquo;
                </p>
              </div>

              {/* MY FUTURE SELF (SLIDER COMPONENT) */}
              <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-2xl p-5 relative overflow-hidden">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-display font-semibold text-white text-sm flex items-center gap-1.5">
                    <Sliders className="h-4 w-4 text-purple-400" />
                    <span>My Future Self Checker</span>
                  </h3>
                  <div className="text-[10px] text-slate-400 bg-slate-950 px-2 py-0.5 rounded-md font-mono">
                    Visual Predictor
                  </div>
                </div>
                
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  See what happens if you procrastinate on your work this week. Slide to adjust!
                </p>

                {/* SLIDER FOR MULTIPLIER */}
                <div className="bg-slate-950/60 rounded-xl p-3 border border-slate-800/60 mb-4">
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                    <span>Procrastination Level</span>
                    <span className="font-mono font-bold text-purple-400">{simulatorDelayRate}% delay</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={simulatorDelayRate}
                    onChange={(e) => setSimulatorDelayRate(parseInt(e.target.value))}
                    className="w-full accent-purple-500 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-[9px] text-slate-500 mt-1 font-mono">
                    <span>Study Now!</span>
                    <span>Absolute Panic</span>
                  </div>
                </div>

                {/* COLLAPSIBLE TWO PATHWAYS COMPARISON */}
                <div className="grid grid-cols-2 gap-3.5">
                  {/* PATH OF THE VICTOR */}
                  <div className={`p-3 rounded-xl border transition-all duration-300 ${simulatorDelayRate < 50 ? 'bg-emerald-500/5 border-emerald-500/30' : 'bg-slate-950/30 border-slate-800/40 opacity-50'}`}>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400 mb-1">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Happy Path (Done Early!)</span>
                    </div>
                    <ul className="text-[10px] text-slate-300 space-y-1.5 list-disc list-inside">
                      <li>Stress level: <b className="text-emerald-400 font-mono">{Math.round(20 + simulatorDelayRate * 0.2)}%</b></li>
                      <li>Weekend fully free!</li>
                      <li>XP Multiplier: <b className="text-emerald-400 font-mono">1.5x</b></li>
                      <li className="text-slate-400">Good night's sleep</li>
                    </ul>
                  </div>

                  {/* PATH OF THE PROCRASTINATOR */}
                  <div className={`p-3 rounded-xl border transition-all duration-300 ${simulatorDelayRate >= 50 ? 'bg-red-500/5 border-red-500/30 shadow-lg shadow-red-500/5' : 'bg-slate-950/30 border-slate-800/40 opacity-50'}`}>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-red-400 mb-1">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      <span>Stressful Path (Last Minute)</span>
                    </div>
                    <ul className="text-[10px] text-slate-300 space-y-1.5 list-disc list-inside">
                      <li>Stress level: <b className="text-red-400 font-mono">{Math.round(50 + simulatorDelayRate * 0.45)}%</b></li>
                      <li>No sleep on Sunday</li>
                      <li>Too many deadlines</li>
                      <li className="text-red-300 font-semibold animate-pulse">Emergency mode needed</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* SMART STUDY TIPS */}
              <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-2xl p-5 relative overflow-hidden">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-display font-semibold text-white text-sm flex items-center gap-1.5">
                    <TrendingUp className="h-4 w-4 text-emerald-400" />
                    <span>Smart Study Tips</span>
                  </h3>
                  <span className="text-[9px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded font-mono uppercase">Online</span>
                </div>
                <div className="space-y-3 mt-3">
                  <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800/50">
                    <div className="text-[11px] font-semibold text-indigo-300 font-mono mb-0.5">YOUR BEST FOCUS TIME</div>
                    <p className="text-xs text-slate-300">
                      You focus best around <b className="text-white">10:00 AM</b>. Try scheduling your hardest subjects then!
                    </p>
                  </div>
                  <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800/50">
                    <div className="text-[11px] font-semibold text-pink-300 font-mono mb-0.5">PROCRASTINATION TRAP</div>
                    <p className="text-xs text-slate-300">
                      You usually delay high-stress assignments. Break them down early to prevent last-minute cramming.
                    </p>
                  </div>
                </div>
              </div>

              {/* SECTION: HABIT STREAKS */}
              <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-2xl p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display font-semibold text-white text-sm flex items-center gap-1.5">
                    <Flame className="h-4.5 w-4.5 text-amber-500" />
                    <span>Daily Micro-Habits</span>
                  </h3>
                  <span className="text-xs font-semibold text-amber-400 font-mono">Streak Master</span>
                </div>

                <div className="space-y-2.5">
                  {habits.map((h) => (
                    <div 
                      key={h.id}
                      className="flex items-center justify-between bg-slate-950/40 hover:bg-slate-950/80 p-3 rounded-xl border border-slate-800/60 transition-colors"
                    >
                      <div className="flex items-center gap-2.5">
                        <button
                          onClick={() => handleToggleHabit(h.id)}
                          className={`w-5 h-5 rounded-md flex items-center justify-center border transition-all ${
                            h.completedToday 
                              ? "bg-amber-500 border-amber-400 text-slate-950" 
                              : "border-slate-700 hover:border-slate-500 text-transparent"
                          }`}
                        >
                          <Check className="h-3.5 w-3.5 stroke-[3]" />
                        </button>
                        <span className={`text-xs ${h.completedToday ? "line-through text-slate-500" : "text-slate-300"}`}>
                          {h.title}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-xs font-mono font-bold text-amber-500">{h.streak}d</span>
                        <Flame className="h-3.5 w-3.5 text-amber-500" />
                      </div>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleAddHabit} className="mt-4 flex gap-2">
                  <input
                    type="text"
                    value={newHabitTitle}
                    onChange={(e) => setNewHabitTitle(e.target.value)}
                    placeholder="E.g., Review priorities at sunset..."
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-all"
                  />
                  <button
                    type="submit"
                    className="bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-slate-600 px-3 py-1.5 rounded-xl text-xs font-medium text-slate-200 transition-colors"
                  >
                    Add
                  </button>
                </form>
              </div>

            </div>

            {/* CENTER COLUMN: COMMAND CENTER, DEADLINE RADAR & TASKS (5 Cols) */}
            <div className="lg:col-span-5 flex flex-col gap-6">

              {/* DYNAMIC DEADLINE RADAR GRID */}
              <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-2xl p-5 relative overflow-hidden">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="font-display font-semibold text-white text-sm flex items-center gap-1.5">
                      <Compass className="h-4.5 w-4.5 text-indigo-400 animate-spin-slow" />
                      <span>Deadline Radar Map</span>
                    </h3>
                    <p className="text-[11px] text-slate-400">See how close your upcoming exam and assignment deadlines are!</p>
                  </div>
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const next = !radarAudioEnabled;
                        setRadarAudioEnabled(next);
                        if (next) {
                          audioEngine.setMute(false);
                        } else {
                          audioEngine.stopAmbience();
                        }
                      }}
                      className={`text-[10px] font-mono border px-2 py-0.5 rounded-md flex items-center gap-1 transition-all ${
                        radarAudioEnabled 
                          ? "bg-red-500/20 text-red-400 border-red-500/40 animate-pulse font-bold" 
                          : "bg-slate-950/80 text-slate-400 border-slate-800 hover:text-slate-350 hover:border-slate-700"
                      }`}
                      title={radarAudioEnabled ? "Mute warning sounds" : "Enable warning sounds"}
                    >
                      {radarAudioEnabled ? <Volume2 className="h-3 w-3 animate-pulse" /> : <VolumeX className="h-3 w-3" />}
                      <span>{radarAudioEnabled ? "Beeps: ON" : "Beeps: OFF"}</span>
                    </button>
                    
                    <button
                      type="button"
                      onClick={() => {
                        const highest = pendingTasks.some(t => t.priority === "urgent") ? "urgent" :
                                        pendingTasks.some(t => t.priority === "high") ? "high" :
                                        pendingTasks.some(t => t.priority === "medium") ? "medium" : "low";
                        audioEngine.playRadarPing(highest);
                      }}
                      className="text-[10px] text-indigo-400 hover:text-indigo-300 bg-slate-950/80 border border-slate-800 px-2 py-0.5 rounded-md font-mono flex items-center gap-1 transition-colors"
                      title="Play study sound effect"
                    >
                      <span>Play Beep</span>
                    </button>
                  </div>
                </div>

                {/* VISUAL SVG RADAR DRAWING */}
                <div className="relative w-full h-[220px] bg-slate-950/80 rounded-2xl border border-slate-800/60 overflow-hidden flex items-center justify-center p-4">
                  {/* Scan Sweep line effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-indigo-500/5 to-transparent pointer-events-none animate-radar-sweep origin-center" />
                  
                  {/* Concentric rings */}
                  <svg className="absolute w-[200px] h-[200px]" viewBox="0 0 200 200">
                    {/* Ring 1 (Critical zone) */}
                    <circle cx="100" cy="100" r="30" fill="none" stroke="rgba(239, 68, 68, 0.2)" strokeWidth="1" strokeDasharray="3 3" />
                    {/* Ring 2 (At risk zone) */}
                    <circle cx="100" cy="100" r="60" fill="none" stroke="rgba(245, 158, 11, 0.15)" strokeWidth="1" />
                    {/* Ring 3 (Safe zone) */}
                    <circle cx="100" cy="100" r="90" fill="none" stroke="rgba(99, 102, 241, 0.1)" strokeWidth="1" />
                    {/* Axis lines */}
                    <line x1="100" y1="10" x2="100" y2="190" stroke="rgba(51, 65, 85, 0.2)" strokeWidth="1" />
                    <line x1="10" y1="100" x2="190" y2="100" stroke="rgba(51, 65, 85, 0.2)" strokeWidth="1" />
                  </svg>

                  {/* LABELS FOR RADAR RINGS */}
                  <div className="absolute top-[85px] left-[103px] text-[8px] font-mono text-red-500/70 font-semibold tracking-wide uppercase">Critical</div>
                  <div className="absolute top-[52px] left-[103px] text-[8px] font-mono text-amber-500/70 font-semibold tracking-wide uppercase">At Risk</div>
                  <div className="absolute top-[22px] left-[103px] text-[8px] font-mono text-indigo-400/60 font-semibold tracking-wide uppercase">Safe Zone</div>

                  {/* PLOTTED DOTS FOR TASKS */}
                  {pendingTasks.map((t, idx) => {
                    // Calculate relative x, y coordinates based on priority & deadline
                    let distance = 80; // Default safe distance
                    let colorClass = "bg-indigo-400 shadow-indigo-500/50";
                    if (t.priority === "urgent") {
                      distance = 25;
                      colorClass = "bg-red-500 shadow-red-500/80 animate-ping-slow";
                    } else if (t.priority === "high") {
                      distance = 52;
                      colorClass = "bg-amber-500 shadow-amber-500/80";
                    } else if (t.priority === "medium") {
                      distance = 75;
                      colorClass = "bg-indigo-400 shadow-indigo-500/50";
                    }

                    // Spread angles evenly on the radar
                    const angle = (idx * (360 / Math.max(1, pendingTasks.length))) * (Math.PI / 180);
                    const x = 100 + distance * Math.cos(angle);
                    const y = 100 + distance * Math.sin(angle);

                    return (
                      <button
                        key={t.id}
                        onClick={() => {
                          setSelectedTaskId(t.id);
                          audioEngine.playRadarPing(t.priority);
                        }}
                        className="absolute group/node focus:outline-none transition-transform hover:scale-125 z-20"
                        style={{ left: `${x}px`, top: `${y}px`, transform: "translate(-50%, -50%)" }}
                        title={`${t.title} (${t.priority})`}
                      >
                        <span className="relative flex h-3 w-3">
                          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${colorClass}`}></span>
                          <span className={`relative inline-flex rounded-full h-3 w-3 border border-slate-950 ${colorClass}`}></span>
                        </span>
                        
                        {/* Hover tag display */}
                        <span className="absolute left-4 -top-3 scale-0 group-hover/node:scale-100 bg-slate-950 border border-slate-800 text-[10px] text-white px-2 py-0.5 rounded-md whitespace-nowrap transition-transform pointer-events-none z-30 font-mono">
                          {t.title.slice(0, 18)}...
                        </span>
                      </button>
                    );
                  })}
                  
                  {pendingTasks.length === 0 && (
                    <div className="text-center z-10">
                      <CheckCircle2 className="h-8 w-8 text-emerald-400 mx-auto mb-2 opacity-80" />
                      <p className="text-xs text-slate-400 font-medium">All clear! No pending targets detected.</p>
                    </div>
                  )}
                </div>

                <div className="mt-3 flex justify-between items-center text-[10px] text-slate-500 font-mono">
                  <span>Center indicates high deadline pressure</span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-red-500 inline-block"></span> Critical
                    <span className="w-2 h-2 rounded-full bg-amber-500 inline-block"></span> At Risk
                    <span className="w-2 h-2 rounded-full bg-indigo-500 inline-block"></span> Safe
                  </span>
                </div>
              </div>

              {/* MISSION HUB: TASK CREATOR & PRIORITIZER */}
              <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-2xl p-5">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="font-display font-semibold text-white text-base">
                      My Deadlines & Study Tasks
                    </h3>
                    <p className="text-xs text-slate-400">Organize and break down your study topics and assignments</p>
                  </div>
                  
                  <button
                    onClick={triggerAiPrioritization}
                    disabled={aiLoading.prioritize}
                    className="w-full sm:w-auto bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-medium text-xs px-3 py-1.5 rounded-xl shadow-lg shadow-indigo-600/10 flex items-center justify-center gap-1.5 transition-all"
                  >
                    <Sparkles className="h-3.5 w-3.5 animate-pulse" />
                    <span>{aiLoading.prioritize ? "Prioritizing..." : "AI Auto-Sort Tasks"}</span>
                  </button>
                </div>

                {/* TASK CREATOR FORM */}
                <form onSubmit={handleAddTask} className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/80 mb-5">
                  <div className="grid grid-cols-1 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono text-indigo-300 uppercase tracking-wide mb-1">Task or Subject Name</label>
                      <input
                        type="text"
                        required
                        value={newTaskTitle}
                        onChange={(e) => setNewTaskTitle(e.target.value)}
                        placeholder="E.g., Practice math formulas..."
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-all"
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-mono text-indigo-300 uppercase tracking-wide mb-1">Deadline Description</label>
                        <input
                          type="text"
                          value={newTaskDeadline}
                          onChange={(e) => setNewTaskDeadline(e.target.value)}
                          placeholder="Tonight at 11:59 PM..."
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono text-indigo-300 uppercase tracking-wide mb-1">Priority Metric</label>
                        <select
                          value={newTaskPriority}
                          onChange={(e: any) => setNewTaskPriority(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-2 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 transition-all"
                        >
                          <option value="low">Low (Trivial)</option>
                          <option value="medium">Medium (Regular)</option>
                          <option value="high">High (Heavy)</option>
                          <option value="urgent">Urgent (Deadline Crisis)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-indigo-300 uppercase tracking-wide mb-1">Conceptual Context / Description</label>
                      <textarea
                        value={newTaskDesc}
                        onChange={(e) => setNewTaskDesc(e.target.value)}
                        placeholder="Briefly summarize key requirements or files involved..."
                        rows={2}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-all resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full mt-1 bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs py-2 rounded-xl transition-all border border-slate-700 hover:border-slate-600 flex items-center justify-center gap-1.5"
                    >
                      <Plus className="h-4 w-4" />
                      <span>Add Study Task</span>
                    </button>
                  </div>
                </form>

                {/* TASKS LIST */}
                <div className="space-y-3">
                  {tasks.map((t) => {
                    const isSelected = t.id === selectedTaskId;
                    
                    // Priority Badge styles
                    let priorityBadge = "bg-slate-800 text-slate-400 border-slate-700";
                    if (t.priority === "urgent") priorityBadge = "bg-red-500/10 text-red-400 border-red-500/30 font-bold";
                    else if (t.priority === "high") priorityBadge = "bg-amber-500/10 text-amber-400 border-amber-500/30";
                    else if (t.priority === "medium") priorityBadge = "bg-indigo-500/10 text-indigo-400 border-indigo-500/30";

                    return (
                      <div
                        key={t.id}
                        className={`border rounded-xl transition-all duration-300 relative overflow-hidden ${
                          isSelected 
                            ? "bg-slate-900/95 border-indigo-500/60 shadow-lg shadow-indigo-500/5" 
                            : "bg-slate-950/45 border-slate-800/80 hover:bg-slate-900/40 hover:border-slate-800"
                        }`}
                      >
                        {/* Task Priority Accent line */}
                        <div className={`absolute left-0 top-0 bottom-0 w-1 ${
                          t.priority === 'urgent' ? 'bg-red-500' : t.priority === 'high' ? 'bg-amber-500' : t.priority === 'medium' ? 'bg-indigo-500' : 'bg-slate-600'
                        }`} />

                        <div className="p-4 pl-5">
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-start gap-3">
                              <button
                                onClick={() => handleToggleTask(t.id)}
                                className={`w-5 h-5 mt-0.5 rounded-md flex items-center justify-center border transition-all ${
                                  t.status === "completed" 
                                    ? "bg-emerald-500 border-emerald-400 text-slate-950" 
                                    : "border-slate-700 hover:border-indigo-500 text-transparent"
                                }`}
                              >
                                <Check className="h-3.5 w-3.5 stroke-[3]" />
                              </button>
                              
                              <div>
                                <h4 
                                  onClick={() => setSelectedTaskId(t.id)}
                                  className={`text-xs font-semibold cursor-pointer select-none transition-colors ${
                                    t.status === "completed" ? "line-through text-slate-500" : "text-white group-hover:text-indigo-200"
                                  }`}
                                >
                                  {t.title}
                                </h4>
                                
                                <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                                  <span className="text-[9px] font-mono font-semibold text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800 flex items-center gap-1">
                                    <Clock className="h-2.5 w-2.5" />
                                    <span>{t.deadline}</span>
                                  </span>
                                  <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded border ${priorityBadge}`}>
                                    {t.priority}
                                  </span>
                                  
                                  {t.analysis?.quadrant && (
                                    <span className="text-[9px] font-mono bg-purple-500/10 text-purple-400 border border-purple-500/20 px-2 py-0.5 rounded">
                                      AI: {t.analysis.quadrant}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => setSelectedTaskId(t.id)}
                                className={`p-1.5 rounded-lg text-xs font-medium transition-colors ${
                                  isSelected ? "bg-slate-800 text-slate-200" : "text-slate-500 hover:text-slate-300"
                                }`}
                                title="Expand details"
                              >
                                <ChevronDown className={`h-4 w-4 transform transition-transform duration-300 ${isSelected ? 'rotate-180' : ''}`} />
                              </button>
                              <button
                                onClick={() => handleDeleteTask(t.id)}
                                className="p-1.5 text-slate-600 hover:text-red-400 rounded-lg transition-colors"
                                title="Delete task"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>

                          {/* EXPANDED SUBTASKS & DESCRIPTION */}
                          {isSelected && (
                            <div className="mt-4 pt-3.5 border-t border-slate-800/80">
                              {t.description && (
                                <p className="text-xs text-slate-400 leading-relaxed mb-4 italic pl-2.5 border-l border-slate-700">
                                  {t.description}
                                </p>
                              )}

                              {/* AI Breakdown triggers */}
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-[10px] font-mono text-indigo-300 uppercase tracking-wide">
                                  Simple Subtasks Checklist
                                </span>
                                <button
                                  type="button"
                                  onClick={() => triggerTaskBreakdown(t.id)}
                                  disabled={aiLoading[t.id]}
                                  className="text-[10px] text-indigo-400 hover:text-indigo-300 flex items-center gap-1 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded-md transition-all font-mono"
                                >
                                  <Sparkles className="h-3 w-3" />
                                  <span>{aiLoading[t.id] ? "Breaking down..." : "AI Breakdown"}</span>
                                </button>
                              </div>

                              {t.subtasks && t.subtasks.length > 0 ? (
                                <div className="space-y-2 mt-2 bg-slate-950/60 p-3 rounded-xl border border-slate-800/60">
                                  {t.subtasks.map((st, sIdx) => (
                                    <div key={sIdx} className="flex items-start gap-2.5 text-xs">
                                      <button
                                        type="button"
                                        onClick={() => handleToggleSubtask(t.id, sIdx)}
                                        className={`w-4 h-4 mt-0.5 rounded flex items-center justify-center border transition-all flex-shrink-0 ${
                                          st.completed 
                                            ? "bg-indigo-500 border-indigo-400 text-slate-950" 
                                            : "border-slate-700 hover:border-slate-500 text-transparent"
                                        }`}
                                      >
                                        <Check className="h-3 w-3 stroke-[3]" />
                                      </button>
                                      <div className="flex-1">
                                        <div className="flex items-center justify-between">
                                          <span className={`font-medium ${st.completed ? "line-through text-slate-500" : "text-slate-200"}`}>
                                            {st.title}
                                          </span>
                                          <span className="text-[9px] font-mono text-slate-500">{st.durationMinutes}m</span>
                                        </div>
                                        {st.description && (
                                          <p className="text-[11px] text-slate-400 mt-0.5">{st.description}</p>
                                        )}
                                      </div>
                                    </div>
                                  ))}

                                  {t.subtasksRationale && (
                                    <div className="mt-3 pt-2.5 border-t border-slate-800 text-[10px] text-indigo-300 leading-relaxed italic flex items-start gap-1">
                                      <Sparkles className="h-3.5 w-3.5 text-indigo-400 flex-shrink-0 mt-0.5" />
                                      <span>{t.subtasksRationale}</span>
                                    </div>
                                  )}
                                </div>
                              ) : (
                                <div className="text-center py-4 bg-slate-950/20 rounded-xl border border-dashed border-slate-800">
                                  <p className="text-[11px] text-slate-500">No atomic subtasks generated yet.</p>
                                  <button
                                    type="button"
                                    onClick={() => triggerTaskBreakdown(t.id)}
                                    className="text-[10px] text-indigo-400 hover:underline mt-1 inline-flex items-center gap-1 font-mono"
                                  >
                                    Create Approach Plan →
                                  </button>
                                </div>
                              )}

                              {/* TASK AI COMMENTARY */}
                              {t.analysis && (
                                <div className="mt-4 p-3 bg-slate-950/40 rounded-xl border border-slate-800/60 flex items-start gap-2.5">
                                  <Info className="h-4 w-4 text-purple-400 flex-shrink-0 mt-0.5" />
                                  <div className="text-xs">
                                    <span className="font-mono font-bold text-indigo-300 mr-1.5 uppercase text-[10px]">AI TIP:</span>
                                    <span className="text-slate-300 leading-relaxed">{t.analysis.reason}</span>
                                  </div>
                                </div>
                              )}

                              {/* ACTIVE FOCUS TRIGGERS */}
                              <div className="mt-4 flex gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setActiveFocusTask(t);
                                    setFocusTimeLeft(25 * 60);
                                    setIsFocusing(true);
                                  }}
                                  className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 text-xs font-semibold py-2 rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                                >
                                  <Clock className="h-4 w-4" />
                                  <span>Start Study Timer</span>
                                </button>
                                
                                <button
                                  type="button"
                                  onClick={() => {
                                    setRescueTargetTask(t.id);
                                    setShowRescueConsole(true);
                                  }}
                                  className="bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 text-xs font-bold px-4 py-2 rounded-xl flex items-center justify-center gap-1.5 transition-all animate-pulse"
                                >
                                  <ShieldAlert className="h-4 w-4 text-red-500" />
                                  <span>Panic Mode!</span>
                                </button>
                              </div>

                            </div>
                          )}

                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* RIGHT COLUMN: FOCUS BUBBLE, ACTION CENTER & SCHEDULER (3 Cols) */}
            <div className="lg:col-span-3 flex flex-col gap-6">

              {/* STUDY TIMER WORKSPACE */}
              <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-2xl p-5 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-3 text-[9px] font-mono text-indigo-400/50">StudyTimer v1.0</div>
                
                <h3 className="font-display font-semibold text-white text-sm flex items-center gap-1.5 mb-2">
                  <Clock className="h-4.5 w-4.5 text-indigo-400" />
                  <span>Study Timer</span>
                </h3>

                {activeFocusTask ? (
                  <div className="space-y-4">
                    <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
                      <span className="text-[10px] text-indigo-400 font-mono tracking-wider uppercase">Active Study Task</span>
                      <h4 className="text-xs font-bold text-white mt-1 truncate">{activeFocusTask.title}</h4>
                    </div>

                    {/* TIMER CLOCK GRAPHIC */}
                    <div className="relative py-4 flex flex-col items-center justify-center">
                      {/* Pulse Circle representing the active focus bubble */}
                      <div className={`w-32 h-32 rounded-full border-4 border-slate-800 flex flex-col items-center justify-center relative ${focusTimerRunning ? 'animate-pulse border-indigo-500/50' : ''}`}>
                        <span className="text-2xl font-mono font-bold tracking-tight text-white">
                          {Math.floor(focusTimeLeft / 60).toString().padStart(2, '0')}
                          <span className="animate-pulse">:</span>
                          {(focusTimeLeft % 60).toString().padStart(2, '0')}
                        </span>
                        <span className="text-[10px] text-slate-500 mt-1 uppercase tracking-widest font-semibold font-mono">
                          {focusTimerRunning ? 'Focusing' : 'Paused'}
                        </span>
                      </div>
                    </div>

                    {/* FOCUS CONTROLS */}
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => {
                          audioEngine.playClick();
                          setFocusTimerRunning(!focusTimerRunning);
                        }}
                        className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1 transition-all ${
                          focusTimerRunning 
                            ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' 
                            : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20'
                        }`}
                      >
                        {focusTimerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                        <span>{focusTimerRunning ? 'Pause' : 'Start'}</span>
                      </button>

                      <button
                        onClick={() => {
                          audioEngine.playClick();
                          setFocusTimerRunning(false);
                          setFocusTimeLeft(25 * 60);
                        }}
                        className="p-2 bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl text-slate-400 hover:text-slate-200 transition-colors"
                        title="Reset pomodoro timer"
                      >
                        <RotateCcw className="h-4 w-4" />
                      </button>
                    </div>

                    {/* AMBIENCE SOUND SELECTOR */}
                    <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800/80">
                      <div className="flex items-center justify-between text-[11px] text-slate-400 mb-2 font-mono">
                        <span>STUDY MUSIC</span>
                        <Volume2 className="h-3.5 w-3.5 text-indigo-400 animate-pulse" />
                      </div>
                      
                      <div className="grid grid-cols-4 gap-1.5 text-[10px] font-medium">
                        {[
                          { id: "none", label: "Mute" },
                          { id: "lofi", label: "Lo-Fi" },
                          { id: "rain", label: "Rain" },
                          { id: "space", label: "Space" }
                        ].map(snd => (
                          <button
                            key={snd.id}
                            onClick={() => {
                              audioEngine.playClick();
                              setAmbienceSound(snd.id as any);
                            }}
                            className={`py-1 rounded transition-colors text-center ${
                              ambienceSound === snd.id 
                                ? 'bg-indigo-500/20 text-indigo-300 font-bold border border-indigo-500/30' 
                                : 'bg-slate-900 hover:bg-slate-850 text-slate-500 hover:text-slate-350'
                            }`}
                          >
                            {snd.label}
                          </button>
                        ))}
                      </div>

                      {/* Equalizer animation */}
                      {ambienceSound !== "none" && (
                        <div className="flex items-end justify-center gap-1 h-8 mt-3">
                          {visualizerBars.map((val, bIdx) => (
                            <div 
                              key={bIdx} 
                              className="w-1.5 bg-indigo-500/40 rounded-t transition-all duration-300"
                              style={{ height: `${val}%` }}
                            />
                          ))}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveFocusTask(null)}
                      className="w-full text-center text-[10px] text-slate-500 hover:text-slate-350 underline"
                    >
                      Exit Focus Mode
                    </button>
                  </div>
                ) : (
                  <div className="text-center py-6 bg-slate-950/30 rounded-xl border border-dashed border-slate-800/80">
                    <Clock className="h-9 w-9 text-slate-600 mx-auto mb-2 animate-pulse" />
                    <p className="text-xs text-slate-400">No active focus session.</p>
                    <p className="text-[10px] text-slate-500 mt-1 max-w-[180px] mx-auto">
                      Select a task from your list and click &quot;Start Study Timer&quot; to begin.
                    </p>
                  </div>
                )}
              </div>

              {/* ACTION-BASED NOTIFICATIONS WIDGET */}
              <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-2xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-display font-semibold text-white text-sm flex items-center gap-1.5">
                    <Sparkles className="h-4.5 w-4.5 text-purple-400" />
                    <span>Immediate Next Steps</span>
                  </h3>
                  <span className="text-[9px] bg-purple-500/20 text-purple-400 px-1.5 py-0.5 rounded font-mono uppercase">AI FEED</span>
                </div>

                <div className="space-y-2.5">
                  <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 hover:border-slate-750 transition-colors">
                    <span className="text-[9px] font-mono font-bold text-emerald-400 uppercase tracking-wide">HIGH APPROACHABILITY</span>
                    <h5 className="text-xs font-semibold text-white mt-0.5">Sketch Esterification structure</h5>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Instead of typing the whole Chemistry paragraph, take out scrap paper and draw just 1 structure in 4 minutes.
                    </p>
                    <button 
                      onClick={() => setSelectedTaskId("task-1")}
                      className="mt-2 text-[10px] text-indigo-400 hover:text-indigo-300 font-mono flex items-center gap-1"
                    >
                      <span>Begin microtask</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>

                  <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 hover:border-slate-750 transition-colors">
                    <span className="text-[9px] font-mono font-bold text-amber-400 uppercase tracking-wide">FIGHT PROCRASTINATION</span>
                    <h5 className="text-xs font-semibold text-white mt-0.5">Synthesize startup Discovery Quotes</h5>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Open slide 4 of Venture Pitch, type 2 short focus quotes from the interview logs. Takes under 10 minutes.
                    </p>
                    <button 
                      onClick={() => setSelectedTaskId("task-2")}
                      className="mt-2 text-[10px] text-indigo-400 hover:text-indigo-300 font-mono flex items-center gap-1"
                    >
                      <span>Begin microtask</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>

              {/* ACHIEVEMENTS JOURNEY (MEDALS & LIFETIME PROGRESSION) */}
              <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-2xl p-5">
                <div className="flex items-center justify-between mb-3.5">
                  <h3 className="font-display font-semibold text-white text-sm flex items-center gap-1.5">
                    <Award className="h-4.5 w-4.5 text-amber-400" />
                    <span>My Milestones</span>
                  </h3>
                  <span className="text-[10px] text-slate-400 font-mono">{completedTasksCount} / {tasks.length} completed</span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 bg-slate-950/40 p-2.5 rounded-xl border border-slate-800/60">
                    <div className="w-9 h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 flex-shrink-0">
                      <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-slate-200">Doom Loop Destroyer</h5>
                      <p className="text-[10px] text-slate-500">Broke a high-stress task down successfully</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 bg-slate-950/40 p-2.5 rounded-xl border border-slate-800/60 opacity-60">
                    <div className="w-9 h-9 rounded-lg bg-amber-500/10 flex items-center justify-center border border-amber-500/20 flex-shrink-0">
                      <Clock className="h-5 w-5 text-amber-400" />
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-slate-200">Timer Initiate</h5>
                      <p className="text-[10px] text-slate-500 font-mono">Run 4 focus cycles in the study timer</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 bg-slate-950/40 p-2.5 rounded-xl border border-slate-800/60">
                    <div className="w-9 h-9 rounded-lg bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 flex-shrink-0">
                      <Flame className="h-5 w-5 text-indigo-400 animate-pulse" />
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-slate-200">Double Digit Master</h5>
                      <p className="text-[10px] text-slate-500">Maintain a habit streak of &gt; 10 days</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* SMART SCHEDULER WIDGET */}
              <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-2xl p-5">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-display font-semibold text-white text-sm flex items-center gap-1.5">
                    <Calendar className="h-4.5 w-4.5 text-indigo-400" />
                    <span>My Day Planner</span>
                  </h3>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  Let the AI build a custom daily schedule to balance study time and breaks.
                </p>

                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[9px] font-mono text-slate-400 uppercase tracking-wider mb-1">Study Hours</label>
                      <input
                        type="number"
                        min="2"
                        max="16"
                        value={availableHours}
                        onChange={(e) => setAvailableHours(parseInt(e.target.value) || 6)}
                        className="w-full bg-slate-950 border border-slate-850 rounded-lg px-2.5 py-1 text-xs text-slate-200 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] font-mono text-slate-400 uppercase tracking-wider mb-1">Start Time</label>
                      <input
                        type="text"
                        value={startHour}
                        onChange={(e) => setStartHour(e.target.value)}
                        placeholder="09:00"
                        className="w-full bg-slate-950 border border-slate-850 rounded-lg px-2.5 py-1 text-xs text-slate-200 focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    onClick={triggerSmartSchedule}
                    disabled={aiLoading.schedule}
                    className="w-full bg-slate-950 hover:bg-slate-900 border border-slate-800 text-indigo-400 hover:text-indigo-300 font-semibold text-xs py-2 rounded-xl transition-all"
                  >
                    {aiLoading.schedule ? "Optimizing timelines..." : "Generate AI Daily Schedule"}
                  </button>

                  {smartSchedule && (
                    <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-850/80 space-y-3">
                      <div className="space-y-2.5">
                        {smartSchedule.timeSlots.map((slot, sIdx) => (
                          <div key={sIdx} className="text-xs flex gap-3 pb-2.5 border-b border-slate-900 last:border-0 last:pb-0">
                            <span className="font-mono text-[10px] text-indigo-400 font-bold flex-shrink-0">{slot.timeRange}</span>
                            <div>
                              <div className="font-semibold text-white">{slot.activity}</div>
                              <p className="text-[11px] text-slate-400 mt-0.5 italic">{slot.focusTip}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                      <p className="text-[11px] text-indigo-300/90 leading-relaxed border-t border-slate-900 pt-2.5 font-sans italic">
                        {smartSchedule.scheduleRationale}
                      </p>
                    </div>
                  )}
                </div>
              </div>

            </div>

          </div>
        )}

        {/* WORKSPACE: HACKATHON DOCUMENTATION REPORT */}
        {activeWorkspace === "docs" && (
          <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-2xl p-6">
            <div className="flex flex-col md:flex-row gap-6">
              
              {/* Left sidebar nav for docs */}
              <div className="md:w-64 flex-shrink-0 flex flex-col gap-1 border-r border-slate-800/80 pr-4">
                <div className="text-[10px] font-mono text-indigo-300 uppercase tracking-widest pl-3.5 mb-2">Project Reports</div>
                {HACKATHON_SECTIONS.map((sec) => (
                  <button
                    key={sec.id}
                    onClick={() => {
                      setActiveDocSection(sec.id);
                      setCopiedSection(null);
                    }}
                    className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center justify-between transition-all ${
                      activeDocSection === sec.id
                        ? "bg-gradient-to-r from-indigo-500/10 to-purple-500/10 text-indigo-300 border-l-2 border-indigo-500 pl-2.5"
                        : "text-slate-400 hover:text-slate-200 hover:bg-slate-950/20"
                    }`}
                  >
                    <span>{sec.title}</span>
                    <ChevronRight className="h-3 w-3 opacity-60" />
                  </button>
                ))}
              </div>

              {/* Right document display */}
              <div className="flex-1 bg-slate-950/60 rounded-2xl p-6 border border-slate-850/80 relative min-h-[500px]">
                {(() => {
                  const currentSection = HACKATHON_SECTIONS.find(s => s.id === activeDocSection);
                  if (!currentSection) return null;

                  return (
                    <div className="space-y-4">
                      
                      {/* Section Title & Clipboard copier */}
                      <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
                        <div>
                          <span className="text-[9px] font-mono text-purple-400 uppercase tracking-widest">SUBMITTED REPORT</span>
                          <h2 className="text-lg font-display font-bold text-white mt-0.5">{currentSection.title}</h2>
                        </div>
                        
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(currentSection.content);
                            setCopiedSection(currentSection.id);
                            setTimeout(() => setCopiedSection(null), 2000);
                          }}
                          className="bg-slate-900 hover:bg-slate-850 border border-slate-800 text-[11px] font-mono text-slate-300 px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all"
                        >
                          {copiedSection === currentSection.id ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-400" />
                              <span className="text-emerald-400">Copied Text!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy Report Text</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* Custom Markdown Renderer for robust readability */}
                      <div className="text-xs text-slate-300 leading-relaxed font-sans space-y-4">
                        {currentSection.content.split("\n\n").map((para, pIdx) => {
                          const trimmed = para.trim();
                          
                          // Handle major Headers in docs
                          if (trimmed.startsWith("###")) {
                            return (
                              <h4 key={pIdx} className="text-sm font-semibold text-indigo-300 font-display pt-3 flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-indigo-400"></span>
                                <span>{trimmed.replace("###", "").trim()}</span>
                              </h4>
                            );
                          }
                          if (trimmed.startsWith("##")) {
                            return (
                              <h3 key={pIdx} className="text-base font-bold text-white font-display border-b border-slate-850/80 pb-1.5 pt-4">
                                {trimmed.replace("##", "").trim()}
                              </h3>
                            );
                          }
                          
                          // Handle code blocks safely with custom theme mapping
                          if (trimmed.startsWith("```") || trimmed.startsWith("`")) {
                            const codeClean = trimmed.replace(/```ts|```/g, "").replace(/`/g, "").trim();
                            return (
                              <pre key={pIdx} className="bg-slate-900 border border-slate-800/80 p-4 rounded-xl text-[11px] font-mono text-indigo-200 overflow-x-auto leading-relaxed shadow-inner">
                                {codeClean}
                              </pre>
                            );
                          }

                          // Render standard paragraphs
                          return (
                            <p key={pIdx} className="text-slate-300 leading-relaxed pl-1">
                              {trimmed}
                            </p>
                          );
                        })}
                      </div>

                    </div>
                  );
                })()}
              </div>

            </div>
          </div>
        )}

      </main>

      {/* MODAL: AI CRISIS RESCUE INTERACTION DRAWER */}
      {showRescueConsole && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 border-2 border-red-500/40 w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl shadow-red-500/10 transition-transform transform scale-100">
            <div className="bg-gradient-to-r from-red-600 via-pink-600 to-red-600 px-5 py-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShieldAlert className="h-5 w-5 animate-bounce" />
                <div>
                  <h3 className="font-display font-bold text-sm tracking-wide uppercase">AI PANIC BUTTON PROTOCOL</h3>
                  <p className="text-[10px] text-red-100 font-mono">EMERGENCY ASSISTANT ACTIVE</p>
                </div>
              </div>
              <button 
                onClick={() => {
                  setShowRescueConsole(false);
                  setRescuePlan(null);
                }}
                className="text-white hover:text-red-200 font-bold text-sm transition-colors focus:outline-none"
              >
                ✕ Close
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="bg-slate-950/80 p-3.5 rounded-xl border border-red-500/10">
                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  Don't panic! We will prioritize the most important parts of your assignment to make sure you submit something good. Tell us how much time is left:
                </p>
                <div className="mt-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-slate-400 font-mono">Time Horizon:</span>
                    <input
                      type="number"
                      min="1"
                      max="12"
                      value={rescueHours}
                      onChange={(e) => setRescueHours(parseInt(e.target.value) || 2)}
                      className="w-16 bg-slate-900 border border-slate-800 rounded px-2 py-0.5 text-xs text-white text-center font-mono"
                    />
                    <span className="text-xs font-semibold text-slate-400">hours left</span>
                  </div>

                  <button
                    onClick={triggerCrisisRescue}
                    disabled={aiLoading.rescue}
                    className="bg-red-500 hover:bg-red-600 text-white font-bold text-xs px-4 py-1.5 rounded-lg transition-colors flex items-center gap-1 shadow-lg shadow-red-500/15"
                  >
                    <Sparkles className="h-3 w-3" />
                    <span>{aiLoading.rescue ? "Prioritizing..." : "Solve Procrastination!"}</span>
                  </button>
                </div>
              </div>

              {rescuePlan ? (
                <div className="space-y-4">
                  <div>
                    <h4 className="text-[10px] font-mono font-bold text-red-400 uppercase tracking-wider mb-1.5">What to skip or simplify</h4>
                    <div className="space-y-1.5">
                      {rescuePlan.scopeReduction.map((item, idx) => (
                        <div key={idx} className="bg-slate-950 p-2.5 rounded-lg text-xs text-slate-300 border border-slate-800 flex items-start gap-2">
                          <span className="text-red-500 font-bold font-mono">-{idx+1}</span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-wider mb-1.5">Your Fast-Track Study Steps</h4>
                    <div className="space-y-1.5">
                      {rescuePlan.survivalPlan.map((item, idx) => (
                        <div key={idx} className="bg-slate-950 p-2.5 rounded-lg text-xs text-slate-300 border border-slate-800 flex items-start gap-2">
                          <span className="bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded text-[9px] font-mono font-bold">STEP {idx+1}</span>
                          <span className="font-semibold">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-red-950/30 to-slate-900 p-3 rounded-lg border border-red-500/20 text-center">
                    <p className="text-xs text-red-200 leading-relaxed font-display font-medium">
                      &ldquo;{rescuePlan.encouragement}&rdquo;
                    </p>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 bg-slate-950/20 rounded-xl border border-dashed border-slate-800/60">
                  <ShieldAlert className="h-10 w-10 text-red-500/40 mx-auto mb-2 animate-pulse" />
                  <p className="text-xs text-slate-400 font-medium">No rescue calculated yet.</p>
                  <p className="text-[10px] text-slate-500 max-w-[240px] mx-auto mt-1">
                    Select your crisis deadline, adjust remaining hours, and trigger the protocol above.
                  </p>
                </div>
              )}
            </div>

            <div className="bg-slate-950 px-5 py-3 border-t border-slate-850 flex justify-end">
              <button
                onClick={() => {
                  setShowRescueConsole(false);
                  setRescuePlan(null);
                }}
                className="bg-slate-850 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 px-4 py-1.5 rounded-xl text-xs font-semibold text-slate-300 transition-colors"
              >
                Dismiss Protocol
              </button>
            </div>
          </div>
        </div>
      )}

      {/* COMPANION FOOTER */}
      <footer className="border-t border-slate-850/80 bg-slate-950/40 py-6 px-6 text-center mt-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p className="font-mono">
            Designed for students to handle last-minute school deadlines.
          </p>
          <div className="flex gap-4">
            <a href="#docs" onClick={() => setActiveWorkspace("docs")} className="hover:text-indigo-400 font-medium transition-colors">Project Reports</a>
            <span>•</span>
            <span className="font-mono text-[11px]">STUDENT_BUILT</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
