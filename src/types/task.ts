export type TaskPriority = "Low" | "Medium" | "High";

export type TaskStatus = "Todo" | "In Progress" | "Completed";

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string; // ISO date string or empty string
  createdAt: string;
  updatedAt: string;
  tags: string[];
  favorite: boolean;
  archived: boolean;
}

export type TaskFilter = "all" | "todo" | "in_progress" | "completed" | "archived" | "favorites";

export type TaskSort = "dueDate" | "newest" | "oldest" | "alphabetical" | "priority";
