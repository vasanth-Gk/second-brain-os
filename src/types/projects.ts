import { BaseBrainItem } from "./shared";

export type ProjectStatus = "Planned" | "Active" | "Completed" | "On Hold";

export interface Project extends BaseBrainItem {
  status: ProjectStatus;
  deadline: string; // ISO date string or empty
  linkedTaskIds: string[];
  linkedGoalIds: string[];
}
export type ProjectFilter = "all" | "active" | "completed" | "archived" | "favorites";
export type ProjectSort = "deadline" | "newest" | "oldest" | "alphabetical";
