/**
 * Task Management Types
 */
export type TaskPriority = "high" | "medium" | "low";
export type TaskStatus = "pending" | "completed";

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: TaskPriority;
  dueDate: string; // ISO date string
  status: TaskStatus;
  createdAt: string;
  completedAt?: string;
}

/**
 * Time Block Types
 */
export interface TimeBlock {
  id: string;
  title: string;
  description?: string;
  startTime: string; // HH:mm format
  endTime: string; // HH:mm format
  date: string; // ISO date string
  reminderMinutes?: number; // minutes before start
  createdAt: string;
}

/**
 * Goal Types
 */
export type GoalStatus = "active" | "completed" | "archived";

export interface Milestone {
  id: string;
  title: string;
  completed: boolean;
  completedAt?: string;
}

export interface Goal {
  id: string;
  title: string;
  description?: string;
  targetDate: string; // ISO date string
  status: GoalStatus;
  milestones: Milestone[];
  createdAt: string;
  completedAt?: string;
}

/**
 * App Settings Types
 */
export interface AppSettings {
  darkMode: boolean;
  notificationsEnabled: boolean;
  reminderTime: string; // HH:mm format
}
