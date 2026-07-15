"use client";
import { useState, useEffect, useMemo } from "react";
import { LearningItem, LearningFilter, LearningSort, LearningStatus } from "../types/learning";

const STORAGE_KEY = "second_brain_learning";

export function useLearning() {
  const [learningItems, setLearningItems] = useState<LearningItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<LearningFilter>("all");
  const [sort, setSort] = useState<LearningSort>("newest");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setLearningItems(JSON.parse(stored));
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const saveItems = (newItems: LearningItem[]) => {
    setLearningItems(newItems);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newItems));
    } catch (e) {
      console.error(e);
    }
  };

  const createLearningItem = (
    title: string,
    content: string,
    subject: string,
    topic: string,
    revisionDate: string,
    tags: string[]
  ) => {
    const newItem: LearningItem = {
      id: crypto.randomUUID(),
      title: title.trim(),
      content: content.trim(),
      tags: tags.map(t => t.trim()).filter(Boolean),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      favorite: false,
      archived: false,
      subject: subject.trim() || "General",
      topic: topic.trim() || "Uncategorized",
      revisionDate: revisionDate || "",
      status: "Learning"
    };
    const updated = [newItem, ...learningItems];
    saveItems(updated);
    setSelectedId(newItem.id);
  };

  const updateLearningItem = (id: string, updates: Partial<Omit<LearningItem, "id" | "createdAt">>) => {
    const updated = learningItems.map(item => {
      if (item.id === id) {
        return { ...item, ...updates, updatedAt: new Date().toISOString() };
      }
      return item;
    });
    saveItems(updated);
  };

  const deleteLearningItem = (id: string) => {
    const updated = learningItems.filter(item => item.id !== id);
    saveItems(updated);
    if (selectedId === id) setSelectedId(null);
  };

  const toggleFavorite = (id: string) => {
    const item = learningItems.find(i => i.id === id);
    if (item) updateLearningItem(id, { favorite: !item.favorite });
  };

  const toggleArchive = (id: string) => {
    const item = learningItems.find(i => i.id === id);
    if (item) updateLearningItem(id, { archived: !item.archived });
  };

  const filteredLearningItems = useMemo(() => {
    let result = [...learningItems];

    if (filter === "learning") {
      result = result.filter(i => i.status === "Learning" && !i.archived);
    } else if (filter === "reviewing") {
      result = result.filter(i => i.status === "Reviewing" && !i.archived);
    } else if (filter === "mastered") {
      result = result.filter(i => i.status === "Mastered" && !i.archived);
    } else if (filter === "archived") {
      result = result.filter(i => i.archived);
    } else if (filter === "favorites") {
      result = result.filter(i => i.favorite && !i.archived);
    } else {
      result = result.filter(i => !i.archived);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        i =>
          i.title.toLowerCase().includes(q) ||
          i.content.toLowerCase().includes(q) ||
          i.subject.toLowerCase().includes(q) ||
          i.topic.toLowerCase().includes(q) ||
          i.tags.some(tag => tag.toLowerCase().includes(q))
      );
    }

    result.sort((a, b) => {
      if (sort === "revision") {
        if (!a.revisionDate) return 1;
        if (!b.revisionDate) return -1;
        return new Date(a.revisionDate).getTime() - new Date(b.revisionDate).getTime();
      }
      if (sort === "oldest") {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
      if (sort === "alphabetical") {
        return a.title.localeCompare(b.title);
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

    return result;
  }, [learningItems, searchQuery, filter, sort]);

  const selectedLearningItem = useMemo(() => {
    return learningItems.find(i => i.id === selectedId) || null;
  }, [learningItems, selectedId]);

  return {
    learningItems,
    filteredLearningItems,
    selectedLearningItem,
    searchQuery,
    setSearchQuery,
    filter,
    setFilter,
    sort,
    setSort,
    selectedId,
    setSelectedId,
    isLoading,
    createLearningItem,
    updateLearningItem,
    deleteLearningItem,
    toggleFavorite,
    toggleArchive
  };
}
