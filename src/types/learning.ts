import { BaseBrainItem } from "./shared";

export type LearningStatus = "Learning" | "Reviewing" | "Mastered";

export interface LearningItem extends BaseBrainItem {
  subject: string;
  topic: string;
  revisionDate: string; // ISO Date String or empty
  status: LearningStatus;
}
export type LearningFilter = "all" | "learning" | "reviewing" | "mastered" | "archived" | "favorites";
export type LearningSort = "revision" | "newest" | "oldest" | "alphabetical";
