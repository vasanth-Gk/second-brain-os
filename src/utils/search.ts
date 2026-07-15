"use client";
import { BaseBrainItem, WorkspaceType, WORKSPACE_STORAGE_KEYS } from "../types/shared";
import { loadItems } from "./storage";

export interface SearchResultItem {
  id: string;
  title: string;
  content: string;
  tags: string[];
  createdAt: string;
  workspace: WorkspaceType;
}

export interface SearchResults {
  query: string;
  results: Record<WorkspaceType, SearchResultItem[]>;
  totalCount: number;
}

/**
 * Shared utility to run queries across all Local Storage workspace partitions.
 */
export function searchAllWorkspaces(query: string): SearchResults {
  const cleanQuery = query.toLowerCase().trim();
  const results = {} as Record<WorkspaceType, SearchResultItem[]>;
  let totalCount = 0;

  const workspaces = Object.keys(WORKSPACE_STORAGE_KEYS) as WorkspaceType[];

  workspaces.forEach((workspace) => {
    results[workspace] = [];
    if (!cleanQuery) return;

    const storageKey = WORKSPACE_STORAGE_KEYS[workspace];
    const items = loadItems<any>(storageKey);

    const matches = items
      .filter((item: any) => {
        const titleMatch = (item.title || "").toLowerCase().includes(cleanQuery);
        const bodyContent = (item.content || item.description || "").toLowerCase();
        const contentMatch = bodyContent.includes(cleanQuery);
        const tagMatch = (item.tags || []).some((tag: string) =>
          tag.toLowerCase().includes(cleanQuery)
        );
        return titleMatch || contentMatch || tagMatch;
      })
      .map((item: any) => ({
        id: item.id,
        title: item.title || "Untitled",
        content: item.content || item.description || "",
        tags: item.tags || [],
        createdAt: item.createdAt || new Date().toISOString(),
        workspace
      }));

    results[workspace] = matches;
    totalCount += matches.length;
  });

  return {
    query,
    results,
    totalCount
  };
}
export function getWorkspaceIcon(workspace: WorkspaceType): string {
  switch (workspace) {
    case "Inbox": return "📥";
    case "Tasks": return "✅";
    case "Goals": return "🎯";
    case "Learning": return "📚";
    case "Projects": return "📂";
    case "Ideas": return "💡";
    case "Resources": return "📖";
    case "Journal": return "📝";
    case "Reminders": return "⏰";
    default: return "🧠";
  }
}
