import { BaseBrainItem } from "./shared";

export type IdeaPriority = "Low" | "Medium" | "High";

export interface Idea extends BaseBrainItem {
  category: string;
  priority: IdeaPriority;
  pinned: boolean;
  votes: number;
}
export type IdeaFilter = "all" | "pinned" | "archived" | "favorites";
export type IdeaSort = "votes" | "newest" | "oldest" | "alphabetical";
