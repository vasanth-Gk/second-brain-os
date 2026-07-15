import { BaseBrainItem } from "./shared";

export type ResourceType = "PDF" | "Website" | "GitHub" | "YouTube" | "Book" | "Article" | "Reference" | "Other";

export interface Resource extends BaseBrainItem {
  type: ResourceType;
  url: string;
}
export type ResourceFilter = "all" | "pdfs" | "websites" | "github" | "youtube" | "books" | "articles" | "archived" | "favorites";
export type ResourceSort = "newest" | "oldest" | "alphabetical";
