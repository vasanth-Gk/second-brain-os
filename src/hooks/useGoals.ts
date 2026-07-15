"use client";
import { useState, useEffect, useMemo } from "react";
import { Goal, GoalFilter, GoalSort, GoalStatus, Milestone } from "../types/goals";

const STORAGE_KEY = "second_brain_goals";

export function useGoals() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<GoalFilter>("all");
  const [sort, setSort] = useState<GoalSort>("newest");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setGoals(JSON.parse(stored));
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const saveGoals = (newGoals: Goal[]) => {
    setGoals(newGoals);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newGoals));
    } catch (e) {
      console.error(e);
    }
  };

  const createGoal = (title: string, content: string, targetDate: string, tags: string[]) => {
    const newGoal: Goal = {
      id: crypto.randomUUID(),
      title: title.trim(),
      content: content.trim(),
      tags: tags.map(t => t.trim()).filter(Boolean),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      favorite: false,
      archived: false,
      status: "In Progress",
      targetDate: targetDate || "",
      milestones: []
    };
    const updated = [newGoal, ...goals];
    saveGoals(updated);
    setSelectedId(newGoal.id);
  };

  const updateGoal = (id: string, updates: Partial<Omit<Goal, "id" | "createdAt">>) => {
    const updated = goals.map(g => {
      if (g.id === id) {
        return { ...g, ...updates, updatedAt: new Date().toISOString() };
      }
      return g;
    });
    saveGoals(updated);
  };

  const deleteGoal = (id: string) => {
    const updated = goals.filter(g => g.id !== id);
    saveGoals(updated);
    if (selectedId === id) setSelectedId(null);
  };

  const toggleFavorite = (id: string) => {
    const goal = goals.find(g => g.id === id);
    if (goal) updateGoal(id, { favorite: !goal.favorite });
  };

  const toggleArchive = (id: string) => {
    const goal = goals.find(g => g.id === id);
    if (goal) updateGoal(id, { archived: !goal.archived });
  };

  const addMilestone = (goalId: string, title: string) => {
    const goal = goals.find(g => g.id === goalId);
    if (!goal) return;

    const newMilestone: Milestone = {
      id: crypto.randomUUID(),
      title: title.trim(),
      completed: false
    };

    const updatedMilestones = [...goal.milestones, newMilestone];
    
    // Automatically update status based on milestone completion
    let newStatus = goal.status;
    if (updatedMilestones.every(m => m.completed) && updatedMilestones.length > 0) {
      newStatus = "Achieved";
    } else if (goal.status === "Achieved") {
      newStatus = "In Progress";
    }

    updateGoal(goalId, { 
      milestones: updatedMilestones,
      status: newStatus
    });
  };

  const toggleMilestone = (goalId: string, milestoneId: string) => {
    const goal = goals.find(g => g.id === goalId);
    if (!goal) return;

    const updatedMilestones = goal.milestones.map(m => {
      if (m.id === milestoneId) return { ...m, completed: !m.completed };
      return m;
    });

    let newStatus = goal.status;
    if (updatedMilestones.every(m => m.completed) && updatedMilestones.length > 0) {
      newStatus = "Achieved";
    } else if (goal.status === "Achieved") {
      newStatus = "In Progress";
    }

    updateGoal(goalId, { 
      milestones: updatedMilestones,
      status: newStatus
    });
  };

  const deleteMilestone = (goalId: string, milestoneId: string) => {
    const goal = goals.find(g => g.id === goalId);
    if (!goal) return;

    const updatedMilestones = goal.milestones.filter(m => m.id !== milestoneId);
    updateGoal(goalId, { milestones: updatedMilestones });
  };

  const filteredGoals = useMemo(() => {
    let result = [...goals];

    if (filter === "in_progress") {
      result = result.filter(g => g.status === "In Progress" && !g.archived);
    } else if (filter === "achieved") {
      result = result.filter(g => g.status === "Achieved" && !g.archived);
    } else if (filter === "archived") {
      result = result.filter(g => g.archived);
    } else if (filter === "favorites") {
      result = result.filter(g => g.favorite && !g.archived);
    } else {
      result = result.filter(g => !g.archived);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        g =>
          g.title.toLowerCase().includes(q) ||
          g.content.toLowerCase().includes(q) ||
          g.tags.some(tag => tag.toLowerCase().includes(q))
      );
    }

    result.sort((a, b) => {
      if (sort === "dueDate") {
        if (!a.targetDate) return 1;
        if (!b.targetDate) return -1;
        return new Date(a.targetDate).getTime() - new Date(b.targetDate).getTime();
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
  }, [goals, searchQuery, filter, sort]);

  const selectedGoal = useMemo(() => {
    return goals.find(g => g.id === selectedId) || null;
  }, [goals, selectedId]);

  return {
    goals,
    filteredGoals,
    selectedGoal,
    searchQuery,
    setSearchQuery,
    filter,
    setFilter,
    sort,
    setSort,
    selectedId,
    setSelectedId,
    isLoading,
    createGoal,
    updateGoal,
    deleteGoal,
    toggleFavorite,
    toggleArchive,
    addMilestone,
    toggleMilestone,
    deleteMilestone
  };
}
