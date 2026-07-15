"use client";
import { useState, useEffect, useMemo } from "react";
import { Reminder, ReminderFilter, ReminderSort, ReminderPriority, ReminderRecurrence } from "../types/reminders";

const STORAGE_KEY = "second_brain_reminders";

export function useReminders() {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<ReminderFilter>("all");
  const [sort, setSort] = useState<ReminderSort>("dateTime");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setReminders(JSON.parse(stored));
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const saveReminders = (newReminders: Reminder[]) => {
    setReminders(newReminders);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newReminders));
    } catch (e) {
      console.error(e);
    }
  };

  const createReminder = (
    title: string,
    content: string,
    dueDate: string,
    dueTime: string,
    priority: ReminderPriority,
    recurrence: ReminderRecurrence,
    tags: string[]
  ) => {
    const newReminder: Reminder = {
      id: crypto.randomUUID(),
      title: title.trim(),
      content: content.trim(),
      tags: tags.map(t => t.trim()).filter(Boolean),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      favorite: false,
      archived: false,
      dueDate: dueDate || new Date().toISOString().split('T')[0],
      dueTime: dueTime || "09:00",
      priority,
      recurrence,
      completed: false
    };
    const updated = [newReminder, ...reminders];
    saveReminders(updated);
    setSelectedId(newReminder.id);
  };

  const updateReminder = (id: string, updates: Partial<Omit<Reminder, "id" | "createdAt">>) => {
    const updated = reminders.map(rem => {
      if (rem.id === id) {
        return { ...rem, ...updates, updatedAt: new Date().toISOString() };
      }
      return rem;
    });
    saveReminders(updated);
  };

  const deleteReminder = (id: string) => {
    const updated = reminders.filter(rem => rem.id !== id);
    saveReminders(updated);
    if (selectedId === id) setSelectedId(null);
  };

  const toggleFavorite = (id: string) => {
    const rem = reminders.find(r => r.id === id);
    if (rem) updateReminder(id, { favorite: !rem.favorite });
  };

  const toggleArchive = (id: string) => {
    const rem = reminders.find(r => r.id === id);
    if (rem) updateReminder(id, { archived: !rem.archived });
  };

  const toggleComplete = (id: string) => {
    const rem = reminders.find(r => r.id === id);
    if (rem) updateReminder(id, { completed: !rem.completed });
  };

  const filteredReminders = useMemo(() => {
    let result = [...reminders];

    if (filter === "pending") {
      result = result.filter(r => !r.completed && !r.archived);
    } else if (filter === "completed") {
      result = result.filter(r => r.completed && !r.archived);
    } else if (filter === "archived") {
      result = result.filter(r => r.archived);
    } else if (filter === "favorites") {
      result = result.filter(r => r.favorite && !r.archived);
    } else {
      result = result.filter(r => !r.archived);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        r =>
          r.title.toLowerCase().includes(q) ||
          r.content.toLowerCase().includes(q) ||
          r.tags.some(tag => tag.toLowerCase().includes(q))
      );
    }

    const priorityWeights = { High: 3, Medium: 2, Low: 1 };

    result.sort((a, b) => {
      if (sort === "dateTime") {
        const dateA = new Date(`${a.dueDate}T${a.dueTime || "00:00"}`).getTime();
        const dateB = new Date(`${b.dueDate}T${b.dueTime || "00:00"}`).getTime();
        return dateA - dateB;
      }
      if (sort === "priority") {
        return priorityWeights[b.priority] - priorityWeights[a.priority];
      }
      if (sort === "oldest") {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

    return result;
  }, [reminders, searchQuery, filter, sort]);

  const selectedReminder = useMemo(() => {
    return reminders.find(r => r.id === selectedId) || null;
  }, [reminders, selectedId]);

  return {
    reminders,
    filteredReminders,
    selectedReminder,
    searchQuery,
    setSearchQuery,
    filter,
    setFilter,
    sort,
    setSort,
    selectedId,
    setSelectedId,
    isLoading,
    createReminder,
    updateReminder,
    deleteReminder,
    toggleFavorite,
    toggleArchive,
    toggleComplete
  };
}
