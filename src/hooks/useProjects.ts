"use client";
import { useState, useEffect, useMemo } from "react";
import { Project, ProjectFilter, ProjectSort, ProjectStatus } from "../types/projects";

const STORAGE_KEY = "second_brain_projects";

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const [sort, setSort] = useState<ProjectSort>("newest");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setProjects(JSON.parse(stored));
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const saveProjects = (newProjects: Project[]) => {
    setProjects(newProjects);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newProjects));
    } catch (e) {
      console.error(e);
    }
  };

  const createProject = (
    title: string,
    content: string,
    deadline: string,
    tags: string[]
  ) => {
    const newProject: Project = {
      id: crypto.randomUUID(),
      title: title.trim(),
      content: content.trim(),
      tags: tags.map(t => t.trim()).filter(Boolean),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      favorite: false,
      archived: false,
      status: "Planned",
      deadline: deadline || "",
      linkedTaskIds: [],
      linkedGoalIds: []
    };
    const updated = [newProject, ...projects];
    saveProjects(updated);
    setSelectedId(newProject.id);
  };

  const updateProject = (id: string, updates: Partial<Omit<Project, "id" | "createdAt">>) => {
    const updated = projects.map(p => {
      if (p.id === id) {
        return { ...p, ...updates, updatedAt: new Date().toISOString() };
      }
      return p;
    });
    saveProjects(updated);
  };

  const deleteProject = (id: string) => {
    const updated = projects.filter(p => p.id !== id);
    saveProjects(updated);
    if (selectedId === id) setSelectedId(null);
  };

  const toggleFavorite = (id: string) => {
    const project = projects.find(p => p.id === id);
    if (project) updateProject(id, { favorite: !project.favorite });
  };

  const toggleArchive = (id: string) => {
    const project = projects.find(p => p.id === id);
    if (project) updateProject(id, { archived: !project.archived });
  };

  const linkTask = (projectId: string, taskId: string) => {
    const project = projects.find(p => p.id === projectId);
    if (!project) return;
    if (project.linkedTaskIds.includes(taskId)) return;
    updateProject(projectId, {
      linkedTaskIds: [...project.linkedTaskIds, taskId]
    });
  };

  const unlinkTask = (projectId: string, taskId: string) => {
    const project = projects.find(p => p.id === projectId);
    if (!project) return;
    updateProject(projectId, {
      linkedTaskIds: project.linkedTaskIds.filter(id => id !== taskId)
    });
  };

  const linkGoal = (projectId: string, goalId: string) => {
    const project = projects.find(p => p.id === projectId);
    if (!project) return;
    if (project.linkedGoalIds.includes(goalId)) return;
    updateProject(projectId, {
      linkedGoalIds: [...project.linkedGoalIds, goalId]
    });
  };

  const unlinkGoal = (projectId: string, goalId: string) => {
    const project = projects.find(p => p.id === projectId);
    if (!project) return;
    updateProject(projectId, {
      linkedGoalIds: project.linkedGoalIds.filter(id => id !== goalId)
    });
  };

  const filteredProjects = useMemo(() => {
    let result = [...projects];

    if (filter === "active") {
      result = result.filter(p => p.status === "Active" && !p.archived);
    } else if (filter === "completed") {
      result = result.filter(p => p.status === "Completed" && !p.archived);
    } else if (filter === "archived") {
      result = result.filter(p => p.archived);
    } else if (filter === "favorites") {
      result = result.filter(p => p.favorite && !p.archived);
    } else {
      result = result.filter(p => !p.archived);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        p =>
          p.title.toLowerCase().includes(q) ||
          p.content.toLowerCase().includes(q) ||
          p.tags.some(tag => tag.toLowerCase().includes(q))
      );
    }

    result.sort((a, b) => {
      if (sort === "deadline") {
        if (!a.deadline) return 1;
        if (!b.deadline) return -1;
        return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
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
  }, [projects, searchQuery, filter, sort]);

  const selectedProject = useMemo(() => {
    return projects.find(p => p.id === selectedId) || null;
  }, [projects, selectedId]);

  return {
    projects,
    filteredProjects,
    selectedProject,
    searchQuery,
    setSearchQuery,
    filter,
    setFilter,
    sort,
    setSort,
    selectedId,
    setSelectedId,
    isLoading,
    createProject,
    updateProject,
    deleteProject,
    toggleFavorite,
    toggleArchive,
    linkTask,
    unlinkTask,
    linkGoal,
    unlinkGoal
  };
}
