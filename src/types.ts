export interface Subtask {
  title: string;
  durationMinutes: number;
  description: string;
  completed: boolean;
}

export interface TaskAnalysis {
  taskId: string;
  quadrant: string; // 'Do First' | 'Schedule' | 'Delegate' | 'Decline'
  reason: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  deadline: string; // ISO string or simple date
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'pending' | 'completed';
  subtasks?: Subtask[];
  subtasksRationale?: string;
  analysis?: TaskAnalysis;
  isCustomPrioritized?: boolean;
}

export interface Habit {
  id: string;
  title: string;
  streak: number;
  frequency: string; // 'daily' | 'weekly'
  completedToday?: boolean;
}

export interface TimeSlot {
  timeRange: string;
  activity: string;
  type: 'work' | 'break' | 'breathing';
  focusTip: string;
}

export interface SmartSchedule {
  timeSlots: TimeSlot[];
  scheduleRationale: string;
}

export interface ProcrastinationCoaching {
  procrastinationRating: number;
  cognitiveDistortion: string;
  actionableFirstStep: string;
  mentorAdvice: string;
}

export interface EmergencyRescuePlan {
  survivalPlan: string[];
  scopeReduction: string[];
  encouragement: string;
}

export interface DailyBriefing {
  pepTalk: string;
  missionBullets: string[];
  dailyQuote: string;
}
