export interface BrainItem {
  id: string;
  title: string;
  content: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  pinned: boolean;
  favorite: boolean;
  archived: boolean;
}

export type InboxFilter = "all" | "pinned" | "favorites" | "archived";

export type InboxSort = "newest" | "oldest" | "alphabetical" | "updated";
