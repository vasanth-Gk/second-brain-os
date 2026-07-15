"use client";
import { useState, useEffect, useMemo } from "react";
import { Idea, IdeaFilter, IdeaSort, IdeaPriority } from "../types/ideas";

const STORAGE_KEY = "second_brain_ideas";

export function useIdeas() {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<IdeaFilter>("all");
  const [sort, setSort] = useState<IdeaSort>("newest");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setIdeas(JSON.parse(stored));
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const saveIdeas = (newIdeas: Idea[]) => {
    setIdeas(newIdeas);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newIdeas));
    } catch (e) {
      console.error(e);
    }
  };

  const createIdea = (
    title: string,
    content: string,
    category: string,
    priority: IdeaPriority,
    tags: string[]
  ) => {
    const newIdea: Idea = {
      id: crypto.randomUUID(),
      title: title.trim(),
      content: content.trim(),
      tags: tags.map(t => t.trim()).filter(Boolean),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      favorite: false,
      archived: false,
      category: category.trim() || "General",
      priority,
      pinned: false,
      votes: 0
    };
    const updated = [newIdea, ...ideas];
    saveIdeas(updated);
    setSelectedId(newIdea.id);
  };

  const updateIdea = (id: string, updates: Partial<Omit<Idea, "id" | "createdAt">>) => {
    const updated = ideas.map(idea => {
      if (idea.id === id) {
        return { ...idea, ...updates, updatedAt: new Date().toISOString() };
      }
      return idea;
    });
    saveIdeas(updated);
  };

  const deleteIdea = (id: string) => {
    const updated = ideas.filter(idea => idea.id !== id);
    saveIdeas(updated);
    if (selectedId === id) setSelectedId(null);
  };

  const toggleFavorite = (id: string) => {
    const idea = ideas.find(i => i.id === id);
    if (idea) updateIdea(id, { favorite: !idea.favorite });
  };

  const toggleArchive = (id: string) => {
    const idea = ideas.find(i => i.id === id);
    if (idea) updateIdea(id, { archived: !idea.archived });
  };

  const togglePin = (id: string) => {
    const idea = ideas.find(i => i.id === id);
    if (idea) updateIdea(id, { pinned: !idea.pinned });
  };

  const incrementVote = (id: string) => {
    const idea = ideas.find(i => i.id === id);
    if (idea) updateIdea(id, { votes: idea.votes + 1 });
  };

  const decrementVote = (id: string) => {
    const idea = ideas.find(i => i.id === id);
    if (idea && idea.votes > 0) updateIdea(id, { votes: idea.votes - 1 });
  };

  const filteredIdeas = useMemo(() => {
    let result = [...ideas];

    if (filter === "pinned") {
      result = result.filter(idea => idea.pinned && !idea.archived);
    } else if (filter === "archived") {
      result = result.filter(idea => idea.archived);
    } else if (filter === "favorites") {
      result = result.filter(idea => idea.favorite && !idea.archived);
    } else {
      result = result.filter(idea => !idea.archived);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        idea =>
          idea.title.toLowerCase().includes(q) ||
          idea.content.toLowerCase().includes(q) ||
          idea.category.toLowerCase().includes(q) ||
          idea.tags.some(tag => tag.toLowerCase().includes(q))
      );
    }

    result.sort((a, b) => {
      // Pinned ideas float to top in "all" or general list, unless explicitly viewing archived
      if (filter !== "archived" && filter !== "pinned") {
        if (a.pinned && !b.pinned) return -1;
        if (!a.pinned && b.pinned) return 1;
      }

      if (sort === "votes") {
        return b.votes - a.votes;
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
  }, [ideas, searchQuery, filter, sort]);

  const selectedIdea = useMemo(() => {
    return ideas.find(idea => idea.id === selectedId) || null;
  }, [ideas, selectedId]);

  return {
    ideas,
    filteredIdeas,
    selectedIdea,
    searchQuery,
    setSearchQuery,
    filter,
    setFilter,
    sort,
    setSort,
    selectedId,
    setSelectedId,
    isLoading,
    createIdea,
    updateIdea,
    deleteIdea,
    toggleFavorite,
    toggleArchive,
    togglePin,
    incrementVote,
    decrementVote
  };
}
