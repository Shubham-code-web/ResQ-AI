export interface HackathonSection {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  content: string;
}

export const HACKATHON_SECTIONS: HackathonSection[] = [
  {
    id: "problem-analysis",
    title: "1. Problem Analysis",
    subtitle: "Understanding why we fail to meet our commitments",
    icon: "AlertTriangle",
    content: `### Why People Miss Deadlines
Through our personal experiences as student developers, we observed that missing a deadline is rarely a result of simple laziness. Instead, it stems from **cognitive overload**, **action paralysis**, and **chronic procrastination**. When confronted with a large, intimidating task, the human brain registers it as stress and naturally seeks short-term mood repair—leading to procrastination.

### Problems with Existing Reminder Apps
Traditional productivity tools are passive and punitive. They:
1. **Rely entirely on reminders:** If you are already overwhelmed, a ping saying "Assignment due in 2 hours" does not help you complete the work; it merely increases your anxiety, causing you to close the notification.
2. **Lack tactical breakdown:** They list *what* is due, but not *how* to start.
3. **Ignore emotional friction:** They do not account for the user's stress level or energy state, assuming users are perfect scheduling machines.

### Where AI Can Genuinely Help
Artificial Intelligence shouldn't replace human effort; it should **lower the activation energy** required to begin. By acting as an empathetic, context-aware peer mentor, Gemini can:
- Deconstruct overwhelming milestones into **2-minute low-friction micro-actions**.
- Re-align chaotic schedules in real-time based on actual available hours.
- Recognize procrastination patterns and suggest cognitive-restructuring adjustments.
- Act as an energetic emergency copilot when deadlines are hours away, providing immediate tactical triage.
`
  },
  {
    id: "solution-overview",
    title: "2. Solution Overview",
    subtitle: "Introducing our concept and unique positioning",
    icon: "Compass",
    content: `### Product Name Options
We explored several names that balanced practical support with a modern, student-friendly tone:
1. **ResQ AI** (Our final choice: literal, human, and immediately conveys the core value proposition)
2. **Panic Button Productivity** (Honest, but slightly too high-stress)
3. **Calm Triage** (Sophisticated, but lacks hackathon punchiness)
4. **Rescuist AI** (Short and modern, but a bit corporate)

### Vision Statement
*To transform deadline-induced panic into calm, structured action by building an empathetic AI companion that doesn't just remind you what is due, but walks you through getting it done.*

### Core Idea
An interactive, full-stack companion that combines task management, smart scheduling, and live empathetic AI coaching. It features an **"Emergency Rescue Mode"** for immediate crisis intervention and a **"Procrastination Coach"** to dissolve stress and action paralysis.

### Target Users
- **College Students:** Managing multiple coursework deadlines, exam schedules, and extracurriculars.
- **Working Professionals:** Juggling multiple client deliverables, meetings, and personal projects.
- **Freelancers & Entrepreneurs:** Balancing self-imposed timelines with zero external structure.

### Unique Value Proposition (UVP)
Unlike traditional calendars or check-off lists, *ResQ AI* dynamically matches your energetic and emotional state to your tasks. If you are panic-stricken, it triggers a crisis layout. If you are paralyzed, it triggers a 2-minute micro-start. It is a proactive collaborator rather than a passive alert list.

### Why We Chose This Approach
We decided to focus on **empathetic, action-oriented task translation**. Most tools make you feel guilty for falling behind. Our approach is entirely non-judgmental and focused on one question: *"What is the absolute smallest thing we can do right now to move forward?"*
`
  },
  {
    id: "mvp-features",
    title: "3. MVP Features (Hackathon Version)",
    subtitle: "The practical, high-impact core of our application",
    icon: "ShieldAlert",
    content: `To keep the MVP realistic and highly polished for our hackathon submission, we focused on high-utility features that can be fully implemented and verified using Google AI Studio and Gemini:

### 1. Intelligent Task Prioritization
- **Purpose:** Sort through chaotic to-do lists using the classical Eisenhower Matrix method.
- **User Benefit:** Instantly know what to focus on first without deciding fatigue.
- **Gemini's Role:** Analyzes title, description, and deadlines to categorize tasks into 'Do First', 'Schedule', 'Delegate', or 'Decline', complete with supportive explanations.

### 2. AI Task Breakdown
- **Purpose:** Break down a monolithic, scary task into 3-5 manageable pieces.
- **User Benefit:** Dissolves task aversion by generating action-oriented subtasks starting with clear verbs.
- **Gemini's Role:** Takes a task title and generates structured subtasks. It forces the first subtask to take **less than 5 minutes** to bypass emotional friction.

### 3. Smart Scheduling Assistant
- **Purpose:** Generate a clean, realistic chronological daily plan.
- **User Benefit:** Visualizes exactly *when* to work and when to take healthy cognitive breaks.
- **Gemini's Role:** Distributes tasks into time blocks, interleaving regular 10-minute mental pauses or mindful breathing intervals to sustain focus.

### 4. Procrastination Copilot (Coaching)
- **Purpose:** Provide immediate cognitive support when a user clicks "I'm Procrastinating".
- **User Benefit:** Re-frames anxiety and guilt into curiosity and structured starting steps.
- **Gemini's Role:** Asks for feelings/blockers and replies with an empathetic peer-to-peer assessment, naming the likely cognitive blocker and giving an exact 2-minute starter exercise.

### 5. Daily AI Briefing
- **Purpose:** A motivating visual morning pep-talk.
- **User Benefit:** Sets a supportive, energized tone for the day's goals.
- **Gemini's Role:** Summarizes active tasks and habits into three punchy missions paired with a relatable, encouraging quote.

### 6. AI Emergency Rescue Mode
- **Purpose:** Immediate triage when a deadline is literally hours away and the user is in a state of panic.
- **User Benefit:** Cuts the noise, reduces scope, and tells the user exactly how to secure a passing submission.
- **Gemini's Role:** Generates a 3-step survival sequence, suggests safe scope reductions, and provides direct, raw, panic-reducing encouragement.
`
  },
  {
    id: "future-features",
    title: "4. Advanced Features (Future Version)",
    subtitle: "Our roadmap for scaling and enhancing the platform",
    icon: "Sparkles",
    content: `While out of scope for our hackathon MVP, we designed our architecture to seamlessly support these advanced capabilities:

### 1. Deadline Risk Prediction
Using historical completion rates and task complexity, a machine learning model will flag tasks with high "procrastination probability" before they become emergencies.

### 2. Voice-Activated Workspace
A real-time voice modal using the **Gemini Live API (TTS/multimodal)** enabling users to talk out their anxiety and receive vocal, real-time coaching while they work.

### 3. AI Accountability Coach
A scheduled webhook system that sends proactive, lighthearted SMS or Telegram notifications check-ins, reacting dynamically to the user's responses.

### 4. Autonomous Calendar Agent
Using Google Calendar read/write permissions, the app will automatically schedule blocks in the user's real calendar, shifting them dynamically when client meetings or lectures are added.

### 5. Productivity Health & Recovery Score
A weekly score measuring focus consistency and stress levels rather than raw task output, suggesting restorative "recovery plans" if a user shows signs of burnout.
`
  },
  {
    id: "user-personas",
    title: "5. User Personas",
    subtitle: "Designing for real-world user workflows",
    icon: "Users",
    content: `### Persona 1: Sarah, College Junior (Computer Science)
- **Daily Routine:** Attends lectures, works part-time at the library, and codes late into the night.
- **Productivity Challenges:** Overwhelmed by large semester-long coding projects; tends to pull all-nighters right before submissions.
- **How App Helps:** The AI Task Breakdown slices her complex assignments into small, manageable coding steps. When she panics, "Emergency Rescue Mode" guides her through a minimal viable submission plan.

### Persona 2: Marcus, Software Engineer & Hackathon Hacker
- **Daily Routine:** Daily standups, continuous coding, and reviewing pull requests.
- **Productivity Challenges:** Suffers from "perfectionism paralysis." Struggles to start refactoring legacy code because he wants the design to be flawless on day one.
- **How App Helps:** The Procrastination Coach identifies his perfectionism, helps him re-frame it, and forces a 2-minute micro-start.

### Persona 3: Elena, Freelancer (Graphic Designer)
- **Daily Routine:** Juggles 4-5 different client projects simultaneously with fluid, self-directed hours.
- **Productivity Challenges:** Context-switching fatigue; struggles to prioritize which client to address first each morning.
- **How App Helps:** Her Daily Briefing parses all client milestones, establishing a clear top-3 mission checklist and an hourly schedule.

### Persona 4: David, Tech Startup Founder
- **Daily Routine:** Investor pitches, product design reviews, customer service escalation, and team synchronization.
- **Productivity Challenges:** Absolute chaos. His calendar shifts every hour; high cognitive exhaustion makes him drop minor but crucial tasks.
- **How App Helps:** The Smart Scheduler dynamically rebuilds his day with optimized breathing breaks, keeping his mental stamina high.
`
  },
  {
    id: "user-journey",
    title: "6. Complete User Journey",
    subtitle: "Mapping out the user experience flow",
    icon: "TrendingUp",
    content: `### Complete User-Flow Experience
1. **Onboarding:** User signs in. The app sets up their profile and prompts for their current focus level and primary stressors.
2. **Task Creation:** User types in a task, optionally adding a description, difficulty, and deadline.
3. **AI Triage:** On the Dashboard, the user clicks "AI Prioritize". The Gemini-powered engine categorizes and sorts the list.
4. **Interactive Breakdown:** The user clicks on any task card and requests an AI Breakdown. Gemini delivers action-oriented subtasks starting with clear verbs.
5. **Dynamic Schedule Generation:** The user enters their available working hours for the day, and the scheduler creates a timeline interleaved with rest breaks.
6. **Execution (Focus Mode):** The user launches Focus Mode with a ticking Pomodoro timer and clean, distraction-free typography.
7. **Procrastination Help:** If the user experiences paralysis, they click the "I'm Procrastinating!" button, triggering the coaching flow.
8. **Emergency Rescue:** If a deadline is imminent and progress is zero, the user triggers "Emergency Rescue Mode" to receive a high-speed survival strategy.

\`\`\`
+--------------------+
|  Login / Sign In   |
+---------+----------+
          |
          v
+--------------------+
|   Dashboard View   | <-------------------------+
+---------+----------+                           |
          |                                      |
     (Create Task)                               |
          v                                      |
+--------------------+      +-----------------+  |
|  Add Task Form     | ---> |  AI Prioritize  |  |
+---------+----------+      +--------+--------+  |
          |                          |           |
          +------------+-------------+           |
                       |                         |
                       v                         |
            +--------------------+               |
            | Task Detail Panel  |               |
            +-----+--------+-----+               |
                  |        |                     |
      (AI Breakdown)      (Coaching Mode)        |
                  |        |                     |
                  v        v                     |
            +--------------------+               |
            | Active Focus Timer |               |
            +-----+--------+-----+               |
                  |        |                     |
    (Complete Task)       (Emergency Panic!)     |
                  |        |                     |
                  v        v                     |
            +--------------------+               |
            | Showroom Analytics | --------------+
            +--------------------+
\`\`\`
`
  },
  {
    id: "ui-ux-design",
    title: "7. UI/UX Design Details",
    subtitle: "Aesthetic directions and layout wireframes",
    icon: "Layout",
    content: `We designed the app's interface following modern **Material Design 3 principles** with a focus on psychological safety, minimizing clutter to avoid sensory overload:

### 1. Color Palette: Warm Indigo & Cosmic Slate
To counter stress and anxiety, we avoided harsh reds and clinical grays:
- **Background:** Soft, off-white Cosmic Slate canvas (\`bg-slate-50\` to \`bg-slate-100\`)
- **Primary brand color:** Calm Indigo (\`text-indigo-600\`, \`bg-indigo-500\`)
- **Secondary brand color:** Mindful Mint (\`text-emerald-600\`, \`bg-emerald-500\`) for positive progress states.
- **Typography:** Space Grotesk (display headings) and Inter (body copy) for a modern, crisp feel.

### 2. Layout Structure & Key Screens
- **Dashboard:** Features a welcoming greeting, a daily progress ring, a dynamic "Daily Briefing" box, and a central tab system for Tasks, Habits, and the AI Planner.
- **Task Card Component:** Includes status checkboxes, difficulty pill indicators, and expandable subtask checklists.
- **AI Coach Sidebar:** A chat-style sliding drawer that displays coaching recommendations with typing micro-animations.
- **Emergency Rescue Console:** A high-contrast alert dashboard that overlays the UI when activated, displaying critical survival items in high-impact red/amber colors.
`
  },
  {
    id: "system-architecture",
    title: "8. System Architecture",
    subtitle: "A solid, highly functional full-stack MVP skeleton",
    icon: "Cpu",
    content: `### Tech Stack Selection & Feasibility
To keep our hackathon workspace entirely modular and deployment-ready, we selected a lightweight, highly-integrated full-stack setup:

- **Frontend:** React + Vite + Tailwind CSS. Runs in a single-page architecture with fast, modular components.
- **Backend:** Node.js + Express. Exposes highly focused REST endpoints to communicate with Gemini safely.
- **AI Integration:** \`@google/genai\` SDK. Interacts with \`gemini-3.5-flash\` server-side, securing the user's API Key within the workspace environment variables.
- **Data Store:** Client-side local persistence backing up Express memory. Allows immediate offline use and zero-setup evaluation for hackathon judges.

\`\`\`
+--------------------------------------------------------+
|                      CLIENT LAYER                      |
|  [React SPA] --> [Vite Dev Server / Static Assets]     |
|  - Tailwind CSS Styling                                |
|  - Motion Layout Animations                            |
+---------------------------+----------------------------+
                            | HTTP / JSON API
                            v
+--------------------------------------------------------+
|                     SERVER LAYER                       |
|  [Node.js + Express Server]                            |
|  - Port 3000 Ingress Routing                           |
|  - Secure API Routes (/api/ai/*)                       |
+---------------------------+----------------------------+
                            | Secure SDK Calls
                            v
+--------------------------------------------------------+
|                     AI ENGINE LAYER                    |
|  [Google GenAI SDK]                                    |
|  - Model: gemini-3.5-flash                             |
|  - Environment: process.env.GEMINI_API_KEY              |
+--------------------------------------------------------+
\`\`\`
`
  },
  {
    id: "google-technologies",
    title: "9. Google Technologies",
    subtitle: "Leveraging the Google ecosystem",
    icon: "Chrome",
    content: `### 1. Gemini API
- **Purpose:** Power all smart features: task breakdown, prioritization, coaching, emergency plans, and morning briefing.
- **Benefits:** Low latency and deep structured JSON support with \`responseSchema\`.

### 2. Google AI Studio
- **Purpose:** Rapid prototyping, prompt engineering, and API key provisioning.
- **Benefits:** Enabled us to perfect our system instructions and try out complex parameters prior to writing code.

### 3. Firebase Suite (Firestore, Auth, Hosting)
- **Purpose:** Ideal for scaling the hackathon MVP into a full multi-user production app.
- **Integration:** Structured collection schemas are designed to plug directly into Firestore.
`
  },
  {
    id: "gemini-integration",
    title: "10. Gemini AI Integration Prompts",
    subtitle: "Our system prompts and JSON schemas",
    icon: "Code",
    content: `Here is our exact production-ready system prompt used for the **Task Breakdown** feature:

\x60\x60\x60ts
const response = await ai.models.generateContent({
  model: "gemini-3.5-flash",
  contents: "...",
  config: {
    systemInstruction: "You are an empathetic, action-oriented peer mentor.",
    responseMimeType: "application/json",
    responseSchema: {
      type: Type.OBJECT,
      properties: {
        subtasks: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              durationMinutes: { type: Type.INTEGER },
              description: { type: Type.STRING },
            },
            required: ["title", "durationMinutes", "description"],
          },
        },
        rationale: { type: Type.STRING },
      },
      required: ["subtasks", "rationale"],
    },
  },
});
\x60\x60\x60

### Why it works:
- **Empathy Persona:** Avoids commanding tones, framing tasks as collaborative steps.
- **First-Step Action Limit:** Explicitly instructs the model to keep the first subtask's duration under 5 minutes to bypass activation paralysis.
- **JSON Schema enforcement:** Restricts unstructured outputs, making it 100% parseable by our Express backend.
`
  },
  {
    id: "database-design",
    title: "11. Database Design",
    subtitle: "Firestore collection structures",
    icon: "Database",
    content: `We designed a highly normalized Firestore schema that maps to our app's capabilities:

### 1. \`users\` Collection
- \`uid\`: String (Primary Key, matching Firebase Auth)
- \`email\`: String
- \`createdAt\`: Timestamp
- \`preferences\`: Map { \`focusDuration\`: Integer, \`dailyStartHour\`: String }

### 2. \`tasks\` Collection
- \`id\`: String (Primary Key)
- \`userId\`: String (Foreign Key)
- \`title\`: String
- \`description\`: String
- \`deadline\`: String
- \`priority\`: String ('low' | 'medium' | 'high' | 'urgent')
- \`status\`: String ('pending' | 'completed')
- \`subtasks\`: Array [ { \`title\`: String, \`durationMinutes\`: Integer, \`description\`: String, \`completed\`: Boolean } ]
- \`subtasksRationale\`: String
- \`analysis\`: Map { \`quadrant\`: String, \`reason\`: String }

### 3. \`habits\` Collection
- \`id\`: String
- \`userId\`: String
- \`title\`: String
- \`streak\`: Integer
- \`frequency\`: String ('daily' | 'weekly')
- \`lastCompletedDate\`: String
`
  },
  {
    id: "api-design",
    title: "12. API Design",
    subtitle: "REST endpoints specification",
    icon: "GitFork",
    content: `Our Express backend implements standard REST routes:

### \`POST /api/ai/breakdown\`
- **Request:**
  \`\`\`json
  {
    "taskTitle": "Write Hackathon README",
    "deadline": "2026-06-25",
    "description": "Must explain installation and features clearly."
  }
  \`\`\`
- **Response:**
  \`\`\`json
  {
    "subtasks": [
      { "title": "Create project folder", "durationMinutes": 3, "description": "Just run mkdir in terminal." },
      { "title": "Draft installation section", "durationMinutes": 15, "description": "Write step-by-step instructions." }
    ],
    "rationale": "Breaking this down makes starting a breeze!"
  }
  \`\`\`

### \`POST /api/ai/coaching\`
- **Request:**
  \`\`\`json
  {
    "taskTitle": "Prepare Pitch Slides",
    "procrastinationFeelings": "I am worried my slide design looks amateurish."
  }
  \`\`\`
- **Response:**
  \`\`\`json
  {
    "procrastinationRating": 8,
    "cognitiveDistortion": "Perfectionism & Fear of Judgment",
    "actionableFirstStep": "Open slide deck and write the title slide using a blank template.",
    "mentorAdvice": "Remember, done is better than perfect! The judges care about the solution, not custom animations."
  }
  \`\`\`
`
  },
  {
    id: "deployment-guide",
    title: "13. Deployment Guide",
    subtitle: "Getting the MVP live on Cloud Run & Firebase",
    icon: "Cloud",
    content: `### 1. Google AI Studio Setup
- Navigate to the Google AI Studio console.
- Generate an API Key.
- Go to your App Settings in AI Studio.
- Add the key under the Secrets panel with the key name \`GEMINI_API_KEY\`.

### 2. Local Environment Setup
- Clone the repository.
- Create a \`.env\` file in the root directory:
  \`\`\`env
  GEMINI_API_KEY=AIzaSy...
  PORT=3000
  \`\`\`
- Install dependencies: \`npm install\`
- Boot up development environment: \`npm run dev\`

### 3. Production Compilation & Packaging
To build the Express + Vite full-stack container on Google Cloud Run:
- Build command: \`npm run build\`
  *This compiles the React assets into the \`dist/\` folder, and bundles our TypeScript server into \`dist/server.cjs\`.*
- Startup command: \`npm start\`
  *Launches the compiled server.cjs, fully resolving relative ESM paths automatically.*
`
  },
  {
    id: "repo-structure",
    title: "14. GitHub Repository Layout",
    subtitle: "Standard directories and clean organization",
    icon: "Folder",
    content: `\`\`\`
/resq-ai
├── /src
│   ├── /components       # Reusable UI widgets
│   ├── /types.ts         # Centralized model models
│   ├── /data.ts          # Hackathon documentation data
│   ├── App.tsx           # Main single-page router and views
│   ├── main.tsx          # React initialization
│   └── index.css         # Global tailwind styles
├── /assets               # Logos and background assets
├── server.ts             # Express + Vite fullstack development server
├── package.json          # Node dependencies
├── tsconfig.json         # Compile options
├── vite.config.ts        # Vite configuration
└── README.md             # Project README
\`\`\`

### README.md Structure:
1. **Title and Logo**
2. **Problem & Core Value Proposition**
3. **Getting Started (npm instructions)**
4. **API Endpoints & Gemini Custom Schemas**
5. **Team members & Credits**
`
  },
  {
    id: "google-doc-content",
    title: "15. Google Doc Submission Content",
    subtitle: "Ready-to-copy content for your hackathon submission",
    icon: "FileText",
    content: `### Problem Statement Selected
In modern student and professional environments, deadlines are missed not due to lack of time, but due to psychological friction—namely procrastination, anxiety, and task aversion. Existing tools are clinical databases of chores; they lack empathy and actionable scaffolding.

### Solution Overview
*ResQ AI* is an AI-powered proactive productivity companion. It acts as an empathetic mentor that helps users triage their chaotic days, break terrifying projects down into low-friction steps, and escape deadline panics with tailored crisis survival instructions.

### Expected Impact
By lowering task activation barrier, the application helps reduce student stress, improves course completion rates, and models a positive, healthy relationship with productivity and time management.
`
  },
  {
    id: "innovations",
    title: "16. Innovations & Key Pitch Ideas",
    subtitle: "The 'Wow Factor' features that will impress judges",
    icon: "Lightbulb",
    content: `To secure high scores for **Originality & Innovation** during judging, we created several unique features:

### 1. AI Emergency Rescue Mode
- **What it is:** A designated "panic button" when a deadline is hours away.
- **Judge Value:** Solves a real human crisis. Demonstrates that our app recognizes when users are desperate and changes its visual layout and advice density to act as an immediate tactical paramedic.

### 2. Procrastination Dialectical coaching
- **What it is:** Emotional translation of to-dos.
- **Judge Value:** Blends cognitive psychology principles with AI. It proves that we researched *why* productivity fails, targeting emotional blockages rather than just listing hours.

### 3. Mindful Breathing Intervention (Breathing Slots)
- **What it is:** Highlighting rest and mindfulness as an essential productivity component.
- **Judge Value:** Aligns with wellness themes, preventing user burnout.
`
  },
  {
    id: "challenges-learning",
    title: "17. Challenges & Real Learnings",
    subtitle: "Authentic, student-level problem solving",
    icon: "Activity",
    content: `### Challenge 1: Infinite loops in React's useEffect
- **What happened:** When storing tasks, we initially updated state in a hook dependency list, triggering infinite re-renders.
- **How we fixed it:** We stabilized state storage using local references and clean conditional checks.

### Challenge 2: Parsing JSON from AI responses safely
- **What happened:** Sometimes Gemini returned markdown headers (\`\`\`json ... \`\`\`) in raw responses, causing \`JSON.parse\` to crash our Express server.
- **How we fixed it:** We enforced strict structural outputs via \`responseSchema\` and added a fallback string cleanser to wipe markdown tags before parsing.

### Challenge 3: Time constraints of a 48-hour hackathon
- **What happened:** We wanted to build a native mobile app.
- **How we fixed it:** We quickly realized that a fully responsive, beautiful full-stack web SPA using Tailwind CSS was much faster to compile, debug, and present.
`
  },
  {
    id: "demo-strategy",
    title: "18. The 3-Minute Pitch Demo Strategy",
    subtitle: "Our planned walk-through for hackathon judges",
    icon: "Tv",
    content: `### Minute 0:00 - 0:45: The Hook (Problem)
*"Meet Sarah. She has an organic chemistry assignment due tonight. She is staring at a blank screen, paralyzed by anxiety, getting more alerts saying 'Assignment due soon'. She is on the verge of tears."*

### Minute 0:45 - 1:45: The Intervention (Core flow)
Show Sarah opening *ResQ AI*. She inputs her scary homework title. Watch her click "AI Break down". Instantly, the app generates a 3-step action sequence starting with: *"Draw a single carbon ring (Takes 2 minutes)."* Highlight how her anxiety immediately drops as her activation threshold is lowered.

### Minute 1:45 - 2:30: The Panic & Rescue (Innovation)
Show Sarah hitting the "Emergency Rescue Mode" button. Explain how the screen shifts into high-alert triage, cutting the clutter, generating a ruthless scope-reduction recommendation ("Submit raw outline with bullet points, skip formatting"), and delivering direct motivation.

### Minute 2:30 - 3:00: The Closing Impact
Wrap up with our vision: *"We built this because we lived through this. We don't need another clinical tracker. We need a partner that rescues us when we are at our lowest."*
`
  },
  {
    id: "judge-qna",
    title: "19. 20 Likely Judge Q&A Preparations",
    subtitle: "Anticipating and mastering developer questions",
    icon: "MessageSquare",
    content: `### Q1: Why did you choose Gemini over other LLMs?
**Answer:** We chose Gemini because of its natively structured JSON output capabilities (\`responseSchema\`), which guarantees that our frontend handles task breakdowns and schedulers without random parsing failures, paired with high speed and zero-cost prototyping in Google AI Studio.

### Q2: What happens if Gemini API key runs out of quota?
**Answer:** We implemented robust error boundaries in Express. If the key is unavailable, the application degrades gracefully, and alerts the user to check their secrets panel, while allowing local features (adding tasks, completing items) to function offline.

### Q3: How do you protect user data privacy?
**Answer:** In the MVP, all tasks are stored client-side in \`localStorage\` or transient Express memory. No data is shared with third parties except the task titles sent securely over SSL to our proxy backend communicating with Gemini.

### Q4: How is this different from a basic wrapper?
**Answer:** It isn't just a chatbot window! We map the LLM outputs directly into visual UI widgets (subtask checklists, chronological schedules, panic alert bars). The AI feeds structured database models, not raw chat boxes.

### Q5: How feasible is this to launch to real users?
**Answer:** Highly feasible. By adding Firestore and Firebase Auth, we could roll this out to real college campuses in less than a week.
`
  },
  {
    id: "final-recommendations",
    title: "20. Senior Recommendations & Lessons",
    subtitle: "Key takeaways to secure a win",
    icon: "HeartHandshake",
    content: `### 1. Focus on the activation barrier first
The core value of your product is emotional easing. Make sure your design conveys **calmness** through soft backgrounds, spacious grid gutters, and gentle hover transitions.

### 2. Prepare high-quality demo data
Judges don't like looking at blank lists. Populate your application with 3-4 realistic student tasks (e.g., "Prepare Biology Lab Report", "Clean the dorm room") so the prioritizer and breakdown triggers work immediately.

### 3. Highlight the emergency rescue feature
This is your competitive edge. It is memorable, actionable, and triggers an emotional response from judges who have all experienced late-night submission panics.
`
  }
];
