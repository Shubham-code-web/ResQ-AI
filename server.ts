import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with User-Agent header for telemetry
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("WARNING: GEMINI_API_KEY is not defined in the environment.");
  }
  return new GoogleGenAI({
    apiKey: apiKey || "MOCK_KEY",
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

const ai = getGeminiClient();

// Helper to check if API key exists
const checkApiKey = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  if (!process.env.GEMINI_API_KEY) {
    return res.status(400).json({
      error: "Missing GEMINI_API_KEY",
      message: "Please configure your Gemini API Key in the Settings > Secrets panel of Google AI Studio.",
    });
  }
  next();
};

// ==========================================
// API ENDPOINTS
// ==========================================

// 1. Task Prioritization Endpoint
app.post("/api/ai/prioritize", checkApiKey, async (req, res) => {
  try {
    const { tasks } = req.body;
    if (!tasks || !Array.isArray(tasks) || tasks.length === 0) {
      return res.status(400).json({ error: "Tasks list is required and cannot be empty." });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `You are an expert student mentor and hackathon advisor. Prioritize this list of tasks based on the Eisenhower Matrix (Urgent & Important, Important but Not Urgent, Urgent but Not Important, neither).
Tasks data: ${JSON.stringify(tasks)}

Analyze deadlines, task complexity, and energy requirements to determine an optimal priority order.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            prioritizedTaskIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "The IDs of the tasks ordered from highest priority to lowest priority.",
            },
            analyses: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  taskId: { type: Type.STRING },
                  quadrant: { type: Type.STRING, description: "Eisenhower quadrant: 'Do First', 'Schedule', 'Delegate', or 'Decline'" },
                  reason: { type: Type.STRING, description: "Empathetic, clear, and student-focused explanation of why this priority was assigned." },
                },
                required: ["taskId", "quadrant", "reason"],
              },
            },
          },
          required: ["prioritizedTaskIds", "analyses"],
        },
      },
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("Prioritization error:", error);
    res.status(500).json({ error: "Failed to prioritize tasks", details: error.message });
  }
});

// 2. Task Breakdown Endpoint
app.post("/api/ai/breakdown", checkApiKey, async (req, res) => {
  try {
    const { taskTitle, deadline, description } = req.body;
    if (!taskTitle) {
      return res.status(400).json({ error: "Task title is required." });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `You are an empathetic mentor. Take this large, scary task and break it down into 3-5 manageable, highly concrete, bite-sized steps. Make sure the first step takes LESS THAN 5 minutes to complete to eliminate action paralysis.
Task: "${taskTitle}"
Deadline: ${deadline || "Not specified"}
Description: ${description || "No description provided"}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            subtasks: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING, description: "Bite-sized, action-oriented title. Must start with a clear verb." },
                  durationMinutes: { type: Type.INTEGER, description: "Estimated time to complete in minutes." },
                  description: { type: Type.STRING, description: "A simple, supportive instruction on what exactly to do." },
                },
                required: ["title", "durationMinutes", "description"],
              },
            },
            rationale: { type: Type.STRING, description: "A warm, encouraging sentence from a mentor explaining why this breakdown makes the task super approachable." },
          },
          required: ["subtasks", "rationale"],
        },
      },
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("Task breakdown error:", error);
    res.status(500).json({ error: "Failed to breakdown task", details: error.message });
  }
});

// 3. Smart Scheduling Assistant Endpoint
app.post("/api/ai/schedule", checkApiKey, async (req, res) => {
  try {
    const { tasks, availableHours, startHour } = req.body;
    if (!tasks || !Array.isArray(tasks) || tasks.length === 0) {
      return res.status(400).json({ error: "Tasks list is required for scheduling." });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Create a realistic, chronological daily schedule starting at ${startHour || "09:00"} for a total of ${availableHours || 8} hours. Interleave the following tasks sensibly, and suggest regular rest intervals (e.g., Pomodoro style) or a designated mindful breathing break to prevent cognitive fatigue.
Tasks to fit: ${JSON.stringify(tasks)}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            timeSlots: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  timeRange: { type: Type.STRING, description: "e.g. '09:00 - 09:50'" },
                  activity: { type: Type.STRING, description: "The specific task or break activity." },
                  type: { type: Type.STRING, description: "Either 'work' or 'break' or 'breathing'" },
                  focusTip: { type: Type.STRING, description: "A prompt, friendly tip on what to ignore or how to frame this block." },
                },
                required: ["timeRange", "activity", "type", "focusTip"],
              },
            },
            scheduleRationale: { type: Type.STRING, description: "Brief advice explaining why this chronological flow works best for the user's energy level." },
          },
          required: ["timeSlots", "scheduleRationale"],
        },
      },
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("Scheduling error:", error);
    res.status(500).json({ error: "Failed to build smart schedule", details: error.message });
  }
});

// 4. Procrastination Coaching Endpoint
app.post("/api/ai/coaching", checkApiKey, async (req, res) => {
  try {
    const { taskTitle, procrastinationFeelings } = req.body;
    if (!taskTitle) {
      return res.status(400).json({ error: "Task title is required." });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `The user is procrastinating on the task: "${taskTitle}".
They describe their feelings/obstacle as: "${procrastinationFeelings || "Feeling overwhelmed and unsure where to start."}"
As their empathetic peer mentor, do a friendly micro-coaching assessment. Identify if they are suffering from a cognitive distortion (like 'All-or-Nothing' or 'Catastrophizing') or simply experiencing cognitive overwhelm. Give them an exact 2-minute micro-action to start immediately. No jargon, just warm, human, peer support.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            procrastinationRating: { type: Type.INTEGER, description: "Estimated procrastination threat level on a scale of 1 to 10" },
            cognitiveDistortion: { type: Type.STRING, description: "The underlying blocker (e.g. 'Fear of Failure', 'Perfectionism', 'Vague Scope')" },
            actionableFirstStep: { type: Type.STRING, description: "A simple, non-threatening action that takes exactly 2 minutes (e.g. 'Just open a blank Google Doc and write the title')." },
            mentorAdvice: { type: Type.STRING, description: "A warm, personal, supportive message addressing their emotional state." },
          },
          required: ["procrastinationRating", "cognitiveDistortion", "actionableFirstStep", "mentorAdvice"],
        },
      },
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("Coaching error:", error);
    res.status(500).json({ error: "Failed to generate coaching", details: error.message });
  }
});

// 5. Daily AI Briefing / Morning Pep-Talk
app.post("/api/ai/briefing", checkApiKey, async (req, res) => {
  try {
    const { tasks, habits } = req.body;
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Give me a warm, highly motivating morning briefing and pep-talk. Talk like an authentic, supportive student-friend. Summarize today's mission in 3 direct, punchy bullets.
Current tasks list: ${JSON.stringify(tasks || [])}
Habits tracker status: ${JSON.stringify(habits || [])}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            pepTalk: { type: Type.STRING, description: "A personalized, genuine, and encouraging 2-3 sentence greeting." },
            missionBullets: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3 highly punchy, action-oriented missions for the day."
            },
            dailyQuote: { type: Type.STRING, description: "An unconventional, relatable, and motivating thought." }
          },
          required: ["pepTalk", "missionBullets", "dailyQuote"]
        }
      }
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("Briefing error:", error);
    res.status(500).json({ error: "Failed to generate briefing", details: error.message });
  }
});

// 6. Emergency Rescue Endpoint (Deadline Crisis Mode)
app.post("/api/ai/rescue", checkApiKey, async (req, res) => {
  try {
    const { taskTitle, hoursRemaining } = req.body;
    if (!taskTitle) {
      return res.status(400).json({ error: "Task title is required." });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `CRITICAL CRISIS MODE: The user is in a deadline panic! They have ONLY ${hoursRemaining || 2} hours remaining to submit or complete: "${taskTitle}".
Provide an AI Emergency Rescue Action Plan. Deliver a ruthless prioritization of what is absolutely needed to pass/complete (Scope Reduction), a raw 3-step survival sequence, and an immediate dose of raw, focused encouragement. Keep it practical and realistic. No fluff!`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            survivalPlan: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "A sequence of 3 ultra-concrete, single-sentence actions."
            },
            scopeReduction: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "2-3 compromises to cut corners safely. What details can they throw away or simplify?"
            },
            encouragement: { type: Type.STRING, description: "An energetic, supportive, panic-reducing shoutout." }
          },
          required: ["survivalPlan", "scopeReduction", "encouragement"]
        }
      }
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("Rescue error:", error);
    res.status(500).json({ error: "Failed to generate emergency rescue plan", details: error.message });
  }
});

// ==========================================
// STATIC ASSET SERVING & VITE INNER INTEGRATION
// ==========================================

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development mode with Vite server
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production mode
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`The Last-Minute Life Saver fullstack server running on http://localhost:${PORT}`);
  });
}

startServer();
