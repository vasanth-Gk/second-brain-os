"use client";
import { BaseBrainItem, WorkspaceType, WORKSPACE_STORAGE_KEYS } from "../types/shared";

export function loadItems<T>(key: string): T[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.error(`Error loading items for key ${key}`, e);
    return [];
  }
}

export function saveItems<T>(key: string, items: T[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch (e) {
    console.error(`Error saving items for key ${key}`, e);
  }
}

/**
 * Migration-safe mapping helper to cast property fields during workspace transfers.
 */
export function migrateItem(
  item: BaseBrainItem & Record<string, any>,
  targetWorkspace: WorkspaceType
): any {
  const base = {
    id: item.id || crypto.randomUUID(),
    title: item.title || "",
    tags: item.tags || [],
    createdAt: item.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    favorite: item.favorite || false,
    archived: item.archived || false
  };

  const bodyContent = item.content || item.description || "";

  switch (targetWorkspace) {
    case "Tasks":
      return {
        ...base,
        description: bodyContent,
        priority: "Medium",
        status: "Todo",
        dueDate: ""
      };
    case "Goals":
      return {
        ...base,
        content: bodyContent,
        status: "In Progress",
        targetDate: ""
      };
    case "Learning":
      return {
        ...base,
        content: bodyContent,
        sourceUrl: "",
        status: "To Read"
      };
    case "Projects":
      return {
        ...base,
        content: bodyContent,
        status: "Planned"
      };
    case "Ideas":
      return {
        ...base,
        content: bodyContent,
        status: "Draft"
      };
    case "Resources":
      return {
        ...base,
        content: bodyContent,
        linkUrl: ""
      };
    case "Journal":
      return {
        ...base,
        content: bodyContent,
        mood: "Neutral"
      };
    case "Reminders":
      return {
        ...base,
        content: bodyContent,
        alertTime: "",
        completed: false
      };
    default:
      // "Inbox"
      return {
        ...base,
        content: bodyContent,
        pinned: false
      };
  }
}

/**
 * Core utility to safely transfer a brain item between Local Storage partitions.
 */
export function transferItem(
  itemId: string,
  sourceWorkspace: WorkspaceType,
  targetWorkspace: WorkspaceType
): boolean {
  const sourceKey = WORKSPACE_STORAGE_KEYS[sourceWorkspace];
  const targetKey = WORKSPACE_STORAGE_KEYS[targetWorkspace];
  if (!sourceKey || !targetKey) return false;

  const sourceItems = loadItems<any>(sourceKey);
  const targetItems = loadItems<any>(targetKey);

  const itemIndex = sourceItems.findIndex((i: any) => i.id === itemId);
  if (itemIndex === -1) return false;

  const [originalItem] = sourceItems.splice(itemIndex, 1);
  const migratedItem = migrateItem(originalItem, targetWorkspace);

  saveItems(sourceKey, sourceItems);
  saveItems(targetKey, [migratedItem, ...targetItems]);

  return true;
}
