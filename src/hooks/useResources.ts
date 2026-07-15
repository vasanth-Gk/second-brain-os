"use client";
import { useState, useEffect, useMemo } from "react";
import { Resource, ResourceFilter, ResourceSort, ResourceType } from "../types/resources";

const STORAGE_KEY = "second_brain_resources";

export function useResources() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<ResourceFilter>("all");
  const [sort, setSort] = useState<ResourceSort>("newest");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setResources(JSON.parse(stored));
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const saveResources = (newResources: Resource[]) => {
    setResources(newResources);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newResources));
    } catch (e) {
      console.error(e);
    }
  };

  const createResource = (
    title: string,
    content: string,
    type: ResourceType,
    url: string,
    tags: string[]
  ) => {
    const newResource: Resource = {
      id: crypto.randomUUID(),
      title: title.trim(),
      content: content.trim(),
      tags: tags.map(t => t.trim()).filter(Boolean),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      favorite: false,
      archived: false,
      type,
      url: url.trim()
    };
    const updated = [newResource, ...resources];
    saveResources(updated);
    setSelectedId(newResource.id);
  };

  const updateResource = (id: string, updates: Partial<Omit<Resource, "id" | "createdAt">>) => {
    const updated = resources.map(res => {
      if (res.id === id) {
        return { ...res, ...updates, updatedAt: new Date().toISOString() };
      }
      return res;
    });
    saveResources(updated);
  };

  const deleteResource = (id: string) => {
    const updated = resources.filter(res => res.id !== id);
    saveResources(updated);
    if (selectedId === id) setSelectedId(null);
  };

  const toggleFavorite = (id: string) => {
    const res = resources.find(r => r.id === id);
    if (res) updateResource(id, { favorite: !res.favorite });
  };

  const toggleArchive = (id: string) => {
    const res = resources.find(r => r.id === id);
    if (res) updateResource(id, { archived: !res.archived });
  };

  const filteredResources = useMemo(() => {
    let result = [...resources];

    if (filter === "pdfs") {
      result = result.filter(r => r.type === "PDF" && !r.archived);
    } else if (filter === "websites") {
      result = result.filter(r => r.type === "Website" && !r.archived);
    } else if (filter === "github") {
      result = result.filter(r => r.type === "GitHub" && !r.archived);
    } else if (filter === "youtube") {
      result = result.filter(r => r.type === "YouTube" && !r.archived);
    } else if (filter === "books") {
      result = result.filter(r => r.type === "Book" && !r.archived);
    } else if (filter === "articles") {
      result = result.filter(r => r.type === "Article" && !r.archived);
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
          r.url.toLowerCase().includes(q) ||
          r.tags.some(tag => tag.toLowerCase().includes(q))
      );
    }

    result.sort((a, b) => {
      if (sort === "oldest") {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
      if (sort === "alphabetical") {
        return a.title.localeCompare(b.title);
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

    return result;
  }, [resources, searchQuery, filter, sort]);

  const selectedResource = useMemo(() => {
    return resources.find(r => r.id === selectedId) || null;
  }, [resources, selectedId]);

  return {
    resources,
    filteredResources,
    selectedResource,
    searchQuery,
    setSearchQuery,
    filter,
    setFilter,
    sort,
    setSort,
    selectedId,
    setSelectedId,
    isLoading,
    createResource,
    updateResource,
    deleteResource,
    toggleFavorite,
    toggleArchive
  };
}
