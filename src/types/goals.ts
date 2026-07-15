import { BaseBrainItem } from "./shared";

export type GoalStatus = "Not Started" | "In Progress" | "Achieved" | "On Hold";

export interface Milestone {
  id: string;
  title: string;
  completed: boolean;
}

export interface Goal extends BaseBrainItem {
  status: GoalStatus;
  targetDate: string; // ISO date string or empty
  milestones: Milestone[];
}
export type GoalFilter = "all" | "in_progress" | "achieved" | "archived" | "favorites";
export type GoalSort = "dueDate" | "newest" | "oldest" | "alphabetical";
