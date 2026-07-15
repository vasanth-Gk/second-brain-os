"use client";
import { useState, useEffect, useMemo } from "react";
import { Task, TaskFilter, TaskSort, TaskPriority, TaskStatus } from "../types/task";

const LOCAL_STORAGE_KEY = "second_brain_tasks";

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<TaskFilter>("all");
  const [sort, setSort] = useState<TaskSort>("newest");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load from local storage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        setTasks(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Error reading localStorage tasks", e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Save helper
  const saveTasks = (newTasks: Task[]) => {
    setTasks(newTasks);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newTasks));
    } catch (e) {
      console.error("Error writing to localStorage tasks", e);
    }
  };

  const createTask = (
    title: string,
    description: string,
    priority: TaskPriority,
    status: TaskStatus,
    dueDate: string,
    tags: string[]
  ) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description.trim(),
      priority,
      status,
      dueDate: dueDate || "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      tags: tags.map(t => t.trim()).filter(Boolean),
      favorite: false,
      archived: false
    };

    const updated = [newTask, ...tasks];
    saveTasks(updated);
    setSelectedId(newTask.id);
  };

  const updateTask = (id: string, updates: Partial<Omit<Task, "id" | "createdAt">>) => {
    const updated = tasks.map(task => {
      if (task.id === id) {
        return {
          ...task,
          ...updates,
          updatedAt: new Date().toISOString()
        };
      }
      return task;
    });
    saveTasks(updated);
  };

  const deleteTask = (id: string) => {
    const updated = tasks.filter(task => task.id !== id);
    saveTasks(updated);
    if (selectedId === id) {
      setSelectedId(null);
    }
  };

  const duplicateTask = (id: string) => {
    const original = tasks.find(t => t.id === id);
    if (!original) return;

    const duplicate: Task = {
      ...original,
      id: crypto.randomUUID(),
      title: `${original.title} (Copy)`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      favorite: false,
      pinned: false // tasks don't have pinned status, but to be sure we clear metadata
    } as any; // Cast in case there are properties not in type

    const originalIndex = tasks.findIndex(t => t.id === id);
    const updated = [...tasks];
    // Insert immediately below the original task
    updated.splice(originalIndex + 1, 0, duplicate);
    saveTasks(updated);
    setSelectedId(duplicate.id);
  };

  const toggleComplete = (id: string) => {
    const task = tasks.find(t => t.id === id);
    if (task) {
      const newStatus: TaskStatus = task.status === "Completed" ? "Todo" : "Completed";
      updateTask(id, { status: newStatus });
    }
  };

  const toggleFavorite = (id: string) => {
    const task = tasks.find(t => t.id === id);
    if (task) {
      updateTask(id, { favorite: !task.favorite });
    }
  };

  const toggleArchive = (id: string) => {
    const task = tasks.find(t => t.id === id);
    if (task) {
      updateTask(id, { archived: !task.archived });
    }
  };

  // Filter and Sort logic
  const filteredTasks = useMemo(() => {
    let result = [...tasks];

    // Filter by category
    if (filter === "todo") {
      result = result.filter(t => t.status === "Todo" && !t.archived);
    } else if (filter === "in_progress") {
      result = result.filter(t => t.status === "In Progress" && !t.archived);
    } else if (filter === "completed") {
      result = result.filter(t => t.status === "Completed" && !t.archived);
    } else if (filter === "archived") {
      result = result.filter(t => t.archived);
    } else if (filter === "favorites") {
      result = result.filter(t => t.favorite && !t.archived);
    } else {
      // "all" - active tasks (exclude archived)
      result = result.filter(t => !t.archived);
    }

    // Search query matching
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        t =>
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.tags.some(tag => tag.toLowerCase().includes(q))
      );
    }

    // Sorting weights
    const priorityWeights = { High: 3, Medium: 2, Low: 1 };

    result.sort((a, b) => {
      if (sort === "dueDate") {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      }
      if (sort === "oldest") {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
      if (sort === "alphabetical") {
        return a.title.localeCompare(b.title);
      }
      if (sort === "priority") {
        return priorityWeights[b.priority] - priorityWeights[a.priority];
      }
      // default "newest"
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

    return result;
  }, [tasks, searchQuery, filter, sort]);

  const selectedTask = useMemo(() => {
    return tasks.find(t => t.id === selectedId) || null;
  }, [tasks, selectedId]);

  return {
    tasks,
    filteredTasks,
    selectedTask,
    searchQuery,
    setSearchQuery,
    filter,
    setFilter,
    sort,
    setSort,
    selectedId,
    setSelectedId,
    isLoading,
    createTask,
    updateTask,
    deleteTask,
    duplicateTask,
    toggleComplete,
    toggleFavorite,
    toggleArchive
  };
}
