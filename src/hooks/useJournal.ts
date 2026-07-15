"use client";
import { useState, useEffect, useMemo } from "react";
import { JournalEntry, JournalFilter, JournalSort, JournalMood } from "../types/journal";

const STORAGE_KEY = "second_brain_journal";

export function useJournal() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<JournalFilter>("all");
  const [sort, setSort] = useState<JournalSort>("newest");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setEntries(JSON.parse(stored));
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const saveEntries = (newEntries: JournalEntry[]) => {
    setEntries(newEntries);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newEntries));
    } catch (e) {
      console.error(e);
    }
  };

  const createEntry = (
    title: string,
    content: string,
    mood: JournalMood,
    gratitude: string,
    reflection: string,
    tags: string[]
  ) => {
    const newEntry: JournalEntry = {
      id: crypto.randomUUID(),
      title: title.trim() || `Journal: ${new Date().toLocaleDateString()}`,
      content: content.trim(),
      tags: tags.map(t => t.trim()).filter(Boolean),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      favorite: false,
      archived: false,
      mood,
      gratitude: gratitude.trim(),
      reflection: reflection.trim()
    };
    const updated = [newEntry, ...entries];
    saveEntries(updated);
    setSelectedId(newEntry.id);
  };

  const updateEntry = (id: string, updates: Partial<Omit<JournalEntry, "id" | "createdAt">>) => {
    const updated = entries.map(entry => {
      if (entry.id === id) {
        return { ...entry, ...updates, updatedAt: new Date().toISOString() };
      }
      return entry;
    });
    saveEntries(updated);
  };

  const deleteEntry = (id: string) => {
    const updated = entries.filter(entry => entry.id !== id);
    saveEntries(updated);
    if (selectedId === id) setSelectedId(null);
  };

  const toggleFavorite = (id: string) => {
    const entry = entries.find(e => e.id === id);
    if (entry) updateEntry(id, { favorite: !entry.favorite });
  };

  const toggleArchive = (id: string) => {
    const entry = entries.find(e => e.id === id);
    if (entry) updateEntry(id, { archived: !entry.archived });
  };

  const filteredEntries = useMemo(() => {
    let result = [...entries];

    if (filter === "archived") {
      result = result.filter(e => e.archived);
    } else if (filter === "favorites") {
      result = result.filter(e => e.favorite && !e.archived);
    } else {
      result = result.filter(e => !e.archived);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        e =>
          e.title.toLowerCase().includes(q) ||
          e.content.toLowerCase().includes(q) ||
          e.gratitude.toLowerCase().includes(q) ||
          e.reflection.toLowerCase().includes(q) ||
          e.tags.some(tag => tag.toLowerCase().includes(q))
      );
    }

    result.sort((a, b) => {
      if (sort === "oldest") {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

    return result;
  }, [entries, searchQuery, filter, sort]);

  const selectedEntry = useMemo(() => {
    return entries.find(e => e.id === selectedId) || null;
  }, [entries, selectedId]);

  return {
    entries,
    filteredEntries,
    selectedEntry,
    searchQuery,
    setSearchQuery,
    filter,
    setFilter,
    sort,
    setSort,
    selectedId,
    setSelectedId,
    isLoading,
    createEntry,
    updateEntry,
    deleteEntry,
    toggleFavorite,
    toggleArchive
  };
}
