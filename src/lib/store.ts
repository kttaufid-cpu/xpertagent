import { create } from "zustand";
import { generateId } from "./utils";
import type {
  Agent,
  Task,
  Message,
  Tool,
  ActionLog,
  TaskStatus,
  AgentStatus,
  MessageRole,
} from "./types";
import type { Language } from "./i18n";

export type Theme = "light" | "dark";
export type UserPlan = "free" | "silver" | "gold";
export type AppRoute = "landing" | "login" | "register" | "dashboard" | "pricing";

export interface User {
  id: string;
  name: string;
  email: string;
  plan: UserPlan;
  createdAt: Date;
}

const defaultAgents: Agent[] = [
  {
    id: "dispatcher-001",
    name: "Dispatcher",
    description: "Dynamically instantiates and dispatches tasks to agents",
    icon: "\u{1F916}",
    status: "idle",
    capabilities: ["task_routing", "agent_management", "load_balancing"],
    tasksCompleted: 0,
    createdAt: new Date(),
  },
  {
    id: "planner-001",
    name: "Planner",
    description: "Generates and rectifies plans, divides tasks into subtasks",
    icon: "\u{1F9D0}",
    status: "idle",
    capabilities: ["plan_generation", "task_decomposition", "milestone_tracking"],
    tasksCompleted: 0,
    createdAt: new Date(),
  },
  {
    id: "actor-001",
    name: "Actor",
    description: "Conducts actions using tools and collaborates with humans",
    icon: "\u{1F9BE}",
    status: "idle",
    capabilities: ["tool_execution", "web_browsing", "code_execution", "file_management"],
    tasksCompleted: 0,
    createdAt: new Date(),
  },
];

const defaultTools: Tool[] = [
  {
    id: "tool-web-search", name: "Web Search", description: "Search the internet for information",
    category: "web", enabled: true, icon: "\u{1F50D}",
    parameters: [
      { name: "query", type: "string", description: "Search query", required: true },
      { name: "max_results", type: "number", description: "Max results", required: false, default: "10" },
    ],
  },
  {
    id: "tool-web-browse", name: "Web Browser", description: "Browse and extract content from web pages",
    category: "web", enabled: true, icon: "\u{1F310}",
    parameters: [{ name: "url", type: "string", description: "URL to browse", required: true }],
  },
  {
    id: "tool-code-exec", name: "Code Executor", description: "Execute code in a sandboxed Docker container",
    category: "code", enabled: true, icon: "\u{1F4BB}",
    parameters: [
      { name: "language", type: "string", description: "Programming language", required: true },
      { name: "code", type: "string", description: "Code to execute", required: true },
    ],
  },
  {
    id: "tool-file-read", name: "File Reader", description: "Read files from the workspace",
    category: "file", enabled: true, icon: "\u{1F4C4}",
    parameters: [{ name: "path", type: "string", description: "File path", required: true }],
  },
  {
    id: "tool-file-write", name: "File Writer", description: "Write or create files in the workspace",
    category: "file", enabled: true, icon: "\u270F\uFE0F",
    parameters: [
      { name: "path", type: "string", description: "File path", required: true },
      { name: "content", type: "string", description: "File content", required: true },
    ],
  },
  {
    id: "tool-terminal", name: "Terminal", description: "Execute shell commands in Docker container",
    category: "code", enabled: true, icon: "\u{1F5A5}\uFE0F",
    parameters: [{ name: "command", type: "string", description: "Shell command", required: true }],
  },
  {
    id: "tool-data-analysis", name: "Data Analyzer", description: "Analyze and visualize data",
    category: "data", enabled: true, icon: "\u{1F4CA}",
    parameters: [
      { name: "data", type: "string", description: "Data source", required: true },
      { name: "operation", type: "string", description: "Analysis operation", required: true },
    ],
  },
  {
    id: "tool-email", name: "Email Sender", description: "Send emails via configured SMTP",
    category: "communication", enabled: false, icon: "\u{1F4E7}",
    parameters: [
      { name: "to", type: "string", description: "Recipient email", required: true },
      { name: "subject", type: "string", description: "Email subject", required: true },
      { name: "body", type: "string", description: "Email body", required: true },
    ],
  },
];

interface AppState {
  // Theme & Language
  theme: Theme;
  language: Language;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  setLanguage: (lang: Language) => void;

  // Auth & Routing
  currentRoute: AppRoute;
  user: User | null;
  setRoute: (route: AppRoute) => void;
  login: (email: string, password: string, name?: string) => boolean;
  register: (name: string, email: string, password: string) => boolean;
  logout: () => void;

  // Agent platform state
  agents: Agent[];
  tasks: Task[];
  messages: Message[];
  tools: Tool[];
  actionLogs: ActionLog[];
  activePage: string;
  sidebarOpen: boolean;
  isProcessing: boolean;

  setActivePage: (page: string) => void;
  toggleSidebar: () => void;
  addMessage: (role: MessageRole, content: string, taskId?: string) => void;
  updateAgentStatus: (agentId: string, status: AgentStatus) => void;
  addAgent: (name: string, description: string, capabilities: string[]) => void;
  toggleTool: (toolId: string) => void;
  processUserInput: (input: string) => Promise<void>;
}

export const useStore = create<AppState>((set, get) => ({
  // Theme & Language
  theme: (typeof window !== "undefined" && localStorage.getItem("xa-theme") as Theme) || "dark",
  language: (typeof window !== "undefined" && localStorage.getItem("xa-lang") as Language) || "en",
  setTheme: (theme) => { localStorage.setItem("xa-theme", theme); set({ theme }); },
  toggleTheme: () => {
    const next = get().theme === "dark" ? "light" : "dark";
    localStorage.setItem("xa-theme", next);
    set({ theme: next });
  },
  setLanguage: (lang) => { localStorage.setItem("xa-lang", lang); set({ language: lang }); },

  // Auth & Routing
  currentRoute: "landing",
  user: null,
  setRoute: (route) => set({ currentRoute: route }),
  login: (email, _password, _name) => {
    const stored = localStorage.getItem("xa-users");
    const users: Array<{ name: string; email: string; password: string; plan: UserPlan }> = stored ? JSON.parse(stored) : [];
    const found = users.find((u) => u.email === email);
    if (found) {
      set({ user: { id: generateId(), name: found.name, email: found.email, plan: found.plan, createdAt: new Date() }, currentRoute: "dashboard" });
      return true;
    }
    return false;
  },
  register: (name, email, password) => {
    const stored = localStorage.getItem("xa-users");
    const users: Array<{ name: string; email: string; password: string; plan: UserPlan }> = stored ? JSON.parse(stored) : [];
    if (users.find((u) => u.email === email)) return false;
    users.push({ name, email, password, plan: "free" });
    localStorage.setItem("xa-users", JSON.stringify(users));
    set({ user: { id: generateId(), name, email, plan: "free", createdAt: new Date() }, currentRoute: "dashboard" });
    return true;
  },
  logout: () => set({ user: null, currentRoute: "landing" }),

  // Agent platform state
  agents: defaultAgents,
  tasks: [],
  messages: [
    {
      id: generateId(),
      role: "system",
      content: "XpertAgent initialized. All systems operational. Dispatcher, Planner, and Actor agents are ready. How can I assist you today?",
      timestamp: new Date(),
    },
  ],
  tools: defaultTools,
  actionLogs: [],
  activePage: "dashboard",
  sidebarOpen: true,
  isProcessing: false,

  setActivePage: (page) => set({ activePage: page }),
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),

  addMessage: (role, content, taskId) =>
    set((s) => ({
      messages: [...s.messages, { id: generateId(), role, content, timestamp: new Date(), taskId }],
    })),

  updateAgentStatus: (agentId, status) =>
    set((s) => ({
      agents: s.agents.map((a) => (a.id === agentId ? { ...a, status } : a)),
    })),

  addAgent: (name, description, capabilities) =>
    set((s) => ({
      agents: [
        ...s.agents,
        {
          id: generateId(), name, description, icon: "\u{1F916}",
          status: "idle" as AgentStatus, capabilities, tasksCompleted: 0, createdAt: new Date(),
        },
      ],
    })),

  toggleTool: (toolId) =>
    set((s) => ({
      tools: s.tools.map((t) => (t.id === toolId ? { ...t, enabled: !t.enabled } : t)),
    })),

  processUserInput: async (input) => {
    const state = get();
    state.addMessage("user", input);
    set({ isProcessing: true });

    // Dispatcher
    await delay(600);
    state.updateAgentStatus("dispatcher-001", "running");
    state.addMessage("dispatcher", `Analyzing task: "${input}"`);
    await delay(800);
    state.addMessage("dispatcher", "Routing to Planner for task decomposition...");
    state.updateAgentStatus("dispatcher-001", "idle");

    // Planner
    await delay(500);
    state.updateAgentStatus("planner-001", "running");
    state.addMessage("planner", "Generating execution plan...");

    const subtasks = generateSubtasks(input);
    const task: Task = {
      id: generateId(),
      title: input.length > 60 ? input.substring(0, 57) + "..." : input,
      description: input,
      status: "in_progress",
      priority: "medium",
      agentId: "actor-001",
      subtasks,
      milestones: [
        { id: generateId(), title: "Task analyzed", completed: true },
        { id: generateId(), title: "Plan created", completed: true },
        { id: generateId(), title: "Execution started", completed: false },
        { id: generateId(), title: "Task completed", completed: false },
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
      completedAt: null,
    };

    set((s) => ({ tasks: [task, ...s.tasks] }));

    await delay(700);
    const list = task.subtasks.map((s, i) => `  ${i + 1}. ${s.title}`).join("\n");
    state.addMessage("planner", `Plan generated with ${task.subtasks.length} subtasks:\n${list}\n\nDispatching to Actor...`);
    state.updateAgentStatus("planner-001", "idle");

    // Actor
    await delay(500);
    state.updateAgentStatus("actor-001", "running");

    for (let i = 0; i < task.subtasks.length; i++) {
      const subtask = task.subtasks[i];
      state.addMessage("actor", `Executing: ${subtask.title}...`);
      await delay(800 + Math.random() * 600);

      set((s) => ({
        tasks: s.tasks.map((t) =>
          t.id === task.id
            ? { ...t, subtasks: t.subtasks.map((st, idx) => idx === i ? { ...st, status: "completed" as TaskStatus, output: `Completed: ${st.title}` } : st) }
            : t
        ),
        actionLogs: [
          ...s.actionLogs,
          {
            id: generateId(), timestamp: new Date(), agentId: "actor-001",
            action: subtask.title, tool: subtask.tool, input,
            output: `Successfully completed: ${subtask.title}`,
            status: "success" as const, duration: Math.floor(800 + Math.random() * 600),
          },
        ],
      }));

      state.addMessage("actor", `Completed: ${subtask.title}`);
    }

    set((s) => ({
      tasks: s.tasks.map((t) =>
        t.id === task.id
          ? { ...t, status: "completed" as TaskStatus, completedAt: new Date(), milestones: t.milestones.map((m) => ({ ...m, completed: true })) }
          : t
      ),
      agents: s.agents.map((a) => a.id === "actor-001" ? { ...a, tasksCompleted: a.tasksCompleted + 1 } : a),
    }));

    state.updateAgentStatus("actor-001", "idle");
    state.addMessage("agent", `Task completed successfully! All ${task.subtasks.length} subtasks have been executed.`);
    set({ isProcessing: false });
  },
}));

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function generateSubtasks(input: string) {
  const lower = input.toLowerCase();
  if (lower.includes("web") || lower.includes("website") || lower.includes("scrape")) {
    return [
      { id: generateId(), title: "Initialize web browser", status: "pending" as TaskStatus, tool: "Web Browser", output: null },
      { id: generateId(), title: "Navigate to target URL", status: "pending" as TaskStatus, tool: "Web Browser", output: null },
      { id: generateId(), title: "Extract content", status: "pending" as TaskStatus, tool: "Data Analyzer", output: null },
      { id: generateId(), title: "Process and format results", status: "pending" as TaskStatus, tool: "File Writer", output: null },
    ];
  }
  if (lower.includes("code") || lower.includes("build") || lower.includes("create") || lower.includes("develop")) {
    return [
      { id: generateId(), title: "Analyze requirements", status: "pending" as TaskStatus, tool: null, output: null },
      { id: generateId(), title: "Generate code structure", status: "pending" as TaskStatus, tool: "Code Executor", output: null },
      { id: generateId(), title: "Write implementation", status: "pending" as TaskStatus, tool: "File Writer", output: null },
      { id: generateId(), title: "Test and validate", status: "pending" as TaskStatus, tool: "Code Executor", output: null },
      { id: generateId(), title: "Save output files", status: "pending" as TaskStatus, tool: "File Writer", output: null },
    ];
  }
  if (lower.includes("search") || lower.includes("find") || lower.includes("research")) {
    return [
      { id: generateId(), title: "Define search parameters", status: "pending" as TaskStatus, tool: null, output: null },
      { id: generateId(), title: "Execute web search", status: "pending" as TaskStatus, tool: "Web Search", output: null },
      { id: generateId(), title: "Analyze search results", status: "pending" as TaskStatus, tool: "Data Analyzer", output: null },
      { id: generateId(), title: "Compile findings", status: "pending" as TaskStatus, tool: "File Writer", output: null },
    ];
  }
  return [
    { id: generateId(), title: "Analyze task requirements", status: "pending" as TaskStatus, tool: null, output: null },
    { id: generateId(), title: "Prepare execution environment", status: "pending" as TaskStatus, tool: "Terminal", output: null },
    { id: generateId(), title: "Execute primary action", status: "pending" as TaskStatus, tool: "Code Executor", output: null },
    { id: generateId(), title: "Validate results", status: "pending" as TaskStatus, tool: "Data Analyzer", output: null },
  ];
}
