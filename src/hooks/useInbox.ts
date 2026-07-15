"use client";
import { useState, useEffect, useMemo } from "react";
import { BrainItem, InboxFilter, InboxSort } from "../types/inbox";

const LOCAL_STORAGE_KEY = "second_brain_inbox_items";

export function useInbox() {
  const [items, setItems] = useState<BrainItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<InboxFilter>("all");
  const [sort, setSort] = useState<InboxSort>("newest");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load from local storage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        setItems(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Error reading localStorage", e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Save to local storage whenever items change
  const saveItems = (newItems: BrainItem[]) => {
    setItems(newItems);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newItems));
    } catch (e) {
      console.error("Error writing to localStorage", e);
    }
  };

  const createItem = (title: string, content: string, tags: string[]) => {
    const newItem: BrainItem = {
      id: crypto.randomUUID(),
      title: title.trim(),
      content: content.trim(),
      tags: tags.map(t => t.trim()).filter(Boolean),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      pinned: false,
      favorite: false,
      archived: false,
    };
    const updated = [newItem, ...items];
    saveItems(updated);
    setSelectedId(newItem.id);
  };

  const updateItem = (id: string, updates: Partial<Omit<BrainItem, "id" | "createdAt">>) => {
    const updated = items.map(item => {
      if (item.id === id) {
        return {
          ...item,
          ...updates,
          updatedAt: new Date().toISOString(),
        };
      }
      return item;
    });
    saveItems(updated);
  };

  const deleteItem = (id: string) => {
    const updated = items.filter(item => item.id !== id);
    saveItems(updated);
    if (selectedId === id) {
      setSelectedId(null);
    }
  };

  const togglePin = (id: string) => {
    const item = items.find(i => i.id === id);
    if (item) {
      updateItem(id, { pinned: !item.pinned });
    }
  };

  const toggleFavorite = (id: string) => {
    const item = items.find(i => i.id === id);
    if (item) {
      updateItem(id, { favorite: !item.favorite });
    }
  };

  const toggleArchive = (id: string) => {
    const item = items.find(i => i.id === id);
    if (item) {
      updateItem(id, { archived: !item.archived });
    }
  };

  // Filter and sort items
  const filteredItems = useMemo(() => {
    let result = [...items];

    // Filter
    if (filter === "pinned") {
      result = result.filter(item => item.pinned && !item.archived);
    } else if (filter === "favorites") {
      result = result.filter(item => item.favorite && !item.archived);
    } else if (filter === "archived") {
      result = result.filter(item => item.archived);
    } else {
      // "all" - don't show archived items in general list
      result = result.filter(item => !item.archived);
    }

    // Search query matching title, content, or tags
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(item => 
        item.title.toLowerCase().includes(q) ||
        item.content.toLowerCase().includes(q) ||
        item.tags.some(tag => tag.toLowerCase().includes(q))
      );
    }

    // Sort
    result.sort((a, b) => {
      // Pinned items float to top in "all" or general list, unless explicitly viewing archived
      if (filter !== "archived" && filter !== "pinned") {
        if (a.pinned && !b.pinned) return -1;
        if (!a.pinned && b.pinned) return 1;
      }

      if (sort === "oldest") {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
      if (sort === "alphabetical") {
        return a.title.localeCompare(b.title);
      }
      if (sort === "updated") {
        return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      }
      // default "newest"
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

    return result;
  }, [items, searchQuery, filter, sort]);

  const selectedItem = useMemo(() => {
    return items.find(item => item.id === selectedId) || null;
  }, [items, selectedId]);

  return {
    items,
    filteredItems,
    selectedItem,
    searchQuery,
    setSearchQuery,
    filter,
    setFilter,
    sort,
    setSort,
    selectedId,
    setSelectedId,
    isLoading,
    createItem,
    updateItem,
    deleteItem,
    togglePin,
    toggleFavorite,
    toggleArchive,
  };
}
