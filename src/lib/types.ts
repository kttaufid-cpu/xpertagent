export type AgentStatus = "idle" | "running" | "paused" | "completed" | "error";
export type TaskStatus = "pending" | "in_progress" | "completed" | "failed" | "waiting_human";
export type TaskPriority = "low" | "medium" | "high" | "critical";
export type MessageRole = "user" | "agent" | "system" | "dispatcher" | "planner" | "actor";
export type ToolCategory = "web" | "code" | "file" | "data" | "communication" | "custom";

export interface Agent {
  id: string;
  name: string;
  description: string;
  icon: string;
  status: AgentStatus;
  capabilities: string[];
  tasksCompleted: number;
  createdAt: Date;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  agentId: string | null;
  subtasks: Subtask[];
  milestones: Milestone[];
  createdAt: Date;
  updatedAt: Date;
  completedAt: Date | null;
}

export interface Subtask {
  id: string;
  title: string;
  status: TaskStatus;
  tool: string | null;
  output: string | null;
}

export interface Milestone {
  id: string;
  title: string;
  completed: boolean;
}

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
  taskId?: string;
}

export interface Tool {
  id: string;
  name: string;
  description: string;
  category: ToolCategory;
  enabled: boolean;
  icon: string;
  parameters: ToolParameter[];
}

export interface ToolParameter {
  name: string;
  type: string;
  description: string;
  required: boolean;
  default?: string;
}

export interface ActionLog {
  id: string;
  timestamp: Date;
  agentId: string;
  action: string;
  tool: string | null;
  input: string;
  output: string;
  status: "success" | "error" | "pending";
  duration: number;
}
