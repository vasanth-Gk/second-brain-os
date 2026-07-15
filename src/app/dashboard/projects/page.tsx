"use client";
import React, { useMemo, useState, useEffect } from "react";
import { useProjects } from "../../../hooks/useProjects";
import { Folder, Search, Plus, Calendar, Trash2, ArrowUpDown, Clock, CheckSquare, Target } from "lucide-react";
import EmptyState from "../../components/ui/EmptyState";
import { ProjectStatus } from "../../../types/projects";
import { loadItems, saveItems } from "../../../utils/storage";

export default function ProjectsPage() {
  const {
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
  } = useProjects();

  // Create Form State
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [newDeadline, setNewDeadline] = useState("");
  const [newTags, setNewTags] = useState("");
  const [createError, setCreateError] = useState("");

  // Edit Panel State
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");
  const [editDeadline, setEditDeadline] = useState("");
  const [editStatus, setEditStatus] = useState<ProjectStatus>("Planned");
  const [editTags, setEditTags] = useState("");

  // Pull all tasks & goals to link them
  const [allTasks, setAllTasks] = useState<any[]>([]);
  const [allGoals, setAllGoals] = useState<any[]>([]);

  // Load external workspace lists
  useEffect(() => {
    try {
      setAllTasks(loadItems("second_brain_tasks"));
      setAllGoals(loadItems("second_brain_goals"));
    } catch(e) {}
  }, [selectedId]);

  const counts = useMemo(() => ({
    all: projects.filter(p => !p.archived).length,
    active: projects.filter(p => p.status === "Active" && !p.archived).length,
    completed: projects.filter(p => p.status === "Completed" && !p.archived).length,
    favorites: projects.filter(p => p.favorite && !p.archived).length,
    archived: projects.filter(p => p.archived).length
  }), [projects]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      setCreateError("Project title is required");
      return;
    }
    createProject(newTitle, newContent, newDeadline, newTags.split(",").map(t => t.trim()).filter(Boolean));
    setNewTitle("");
    setNewContent("");
    setNewDeadline("");
    setNewTags("");
    setCreateError("");
  };

  const handleStartEdit = () => {
    if (!selectedProject) return;
    setEditTitle(selectedProject.title);
    setEditContent(selectedProject.content);
    setEditDeadline(selectedProject.deadline);
    setEditStatus(selectedProject.status);
    setEditTags(selectedProject.tags.join(", "));
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    if (!selectedProject || !editTitle.trim()) return;
    updateProject(selectedProject.id, {
      title: editTitle.trim(),
      content: editContent.trim(),
      deadline: editDeadline,
      status: editStatus,
      tags: editTags.split(",").map(t => t.trim()).filter(Boolean)
    });
    setIsEditing(false);
  };

  // Get project progress based on linked tasks completion
  const projectTasks = useMemo(() => {
    if (!selectedProject) return [];
    return allTasks.filter(t => selectedProject.linkedTaskIds.includes(t.id));
  }, [selectedProject, allTasks]);

  const projectGoals = useMemo(() => {
    if (!selectedProject) return [];
    return allGoals.filter(g => selectedProject.linkedGoalIds.includes(g.id));
  }, [selectedProject, allGoals]);

  const projectProgress = useMemo(() => {
    if (projectTasks.length === 0) return 0;
    const completed = projectTasks.filter(t => t.status === "Completed").length;
    return Math.round((completed / projectTasks.length) * 100);
  }, [projectTasks]);

  return (
    <div className="p-6 h-[calc(100vh-56px)] flex flex-col overflow-hidden">
      {/* Title Header */}
      <div className="pb-4 shrink-0 flex items-center justify-between select-none">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600/10 text-blue-505 border border-blue-500/10">
            <Folder className="h-4.5 w-4.5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-zinc-50 tracking-tight">Projects</h1>
            <p className="text-xs text-zinc-550">Workspace planner. Connects active goals, milestones, and task checklists.</p>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Filters */}
        <div className="lg:col-span-3 flex flex-col h-full bg-zinc-950/40 rounded-2xl border border-zinc-900/60 p-4 space-y-6 overflow-y-auto">
          <div className="relative">
            <Search className="absolute top-3 left-3 h-4 w-4 text-zinc-550" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects..."
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900/30 py-2.5 pr-3 pl-9 text-sm text-zinc-200 outline-none"
            />
          </div>

          <div className="space-y-1">
            <span className="px-3 text-[10px] font-semibold tracking-wider text-zinc-555 uppercase">Status Filters</span>
            <div className="mt-2 space-y-0.5">
              {[
                { id: "all", label: "All Projects", count: counts.all },
                { id: "active", label: "Active", count: counts.active },
                { id: "completed", label: "Completed", count: counts.completed },
                { id: "favorites", label: "Favorites", count: counts.favorites },
                { id: "archived", label: "Archived", count: counts.archived }
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => setFilter(item.id as any)}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition-all ${
                    filter === item.id ? "bg-zinc-900 text-zinc-100 border border-zinc-800" : "text-zinc-400 hover:bg-zinc-900/40"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-[10px] font-mono text-zinc-500 bg-zinc-950 px-1.5 py-0.5 rounded">{item.count}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <span className="px-3 text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">Sorting</span>
            <div className="mt-2 relative">
              <ArrowUpDown className="absolute top-3 left-3 h-3.5 w-3.5 text-zinc-500" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as any)}
                className="w-full appearance-none rounded-lg border border-zinc-800 bg-zinc-900/30 py-2.5 pr-3 pl-9 text-xs text-zinc-350 outline-none"
              >
                <option value="newest">Newest First</option>
                <option value="deadline">Deadline Date</option>
                <option value="alphabetical">Alphabetical</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>
          </div>
        </div>

        {/* Center: List & Create */}
        <div className="lg:col-span-5 flex flex-col h-full gap-4 min-h-0">
          <form onSubmit={handleCreate} className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-5 space-y-4 shrink-0">
            <input
              type="text"
              placeholder="Track a new project..."
              value={newTitle}
              onChange={(e) => { setNewTitle(e.target.value); if(e.target.value) setCreateError(""); }}
              className={`w-full bg-transparent text-sm font-semibold text-zinc-100 border-b py-1 outline-none ${createError ? "border-red-500/50" : "border-zinc-800/60"}`}
            />
            {createError && <span className="text-xs text-red-400">{createError}</span>}
            <textarea
              placeholder="Project outlines, scope, and objectives..."
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              rows={2}
              className="w-full bg-transparent text-xs text-zinc-350 outline-none resize-none"
            />
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-zinc-800/40">
              <div className="flex items-center gap-2 bg-zinc-950/40 border border-zinc-850 px-2 py-1 rounded-lg text-xs">
                <Calendar className="h-3.5 w-3.5 text-zinc-550" />
                <input
                  type="date"
                  value={newDeadline}
                  onChange={(e) => setNewDeadline(e.target.value)}
                  className="bg-transparent text-zinc-400 outline-none cursor-pointer"
                />
              </div>
              <input
                type="text"
                placeholder="tags (comma)..."
                value={newTags}
                onChange={(e) => setNewTags(e.target.value)}
                className="bg-transparent text-xs text-zinc-400 outline-none w-24"
              />
              <button type="submit" className="bg-blue-600 hover:bg-blue-600/90 text-white font-semibold text-xs px-3.5 py-1.5 rounded-lg cursor-pointer">
                Track Project
              </button>
            </div>
          </form>

          {/* List Scroll */}
          <div className="flex-1 overflow-y-auto pr-1">
            {isLoading ? (
              <div className="text-xs text-zinc-500">Loading projects...</div>
            ) : filteredProjects.length > 0 ? (
              <div className="space-y-3">
                {filteredProjects.map(p => {
                  const tasksList = allTasks.filter(t => p.linkedTaskIds.includes(t.id));
                  const progressVal = tasksList.length ? Math.round((tasksList.filter(t => t.status === "Completed").length / tasksList.length) * 100) : 0;

                  return (
                    <div
                      key={p.id}
                      onClick={() => setSelectedId(p.id)}
                      className={`group relative rounded-xl border p-4 cursor-pointer transition-all ${
                        selectedId === p.id ? "border-blue-500/50 bg-blue-600/[0.02]" : "border-zinc-800 bg-zinc-900/10 hover:border-zinc-700/80"
                      }`}
                    >
                      {selectedId === p.id && <div className="absolute top-0 bottom-0 left-0 w-1 bg-blue-500 rounded-l-xl" />}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-semibold text-zinc-200">{p.title}</h4>
                          <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${
                            p.status === "Completed" ? "text-emerald-450 bg-emerald-500/10 border-emerald-500/20" : "text-blue-400 bg-blue-500/10 border-blue-500/20"
                          }`}>{p.status}</span>
                        </div>
                        {p.content && <p className="text-xs text-zinc-400 line-clamp-1">{p.content}</p>}
                        
                        {/* Progress */}
                        {tasksList.length > 0 && (
                          <div className="space-y-1">
                            <div className="flex justify-between text-[9px] font-mono text-zinc-500">
                              <span>Linked Tasks Progress: {progressVal}%</span>
                            </div>
                            <div className="w-full h-1 bg-zinc-850 rounded-full overflow-hidden">
                              <div className="h-full bg-blue-500" style={{ width: `${progressVal}%` }} />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <EmptyState icon={Folder} title="No Projects Active" description="Assemble multiline initiatives and connect task checklists to milestones." />
            )}
          </div>
        </div>

        {/* Right Column: Preview, Edit & Linking */}
        <div className="lg:col-span-4 h-full min-h-0">
          {selectedProject ? (
            <div className="flex h-full flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/20 p-5 space-y-6">
              <div className="flex items-center justify-between border-b border-zinc-855 pb-3">
                {isEditing ? (
                  <button onClick={() => setIsEditing(false)} className="text-xs font-semibold text-zinc-450 hover:text-zinc-250 cursor-pointer">Cancel</button>
                ) : (
                  <button onClick={handleStartEdit} className="text-xs font-semibold text-zinc-350 hover:text-zinc-150 cursor-pointer">Edit Project</button>
                )}
                <div className="flex items-center gap-2">
                  <button onClick={() => toggleFavorite(selectedProject.id)} className={`p-1.5 rounded-lg border border-zinc-800 text-zinc-450 hover:text-amber-400 cursor-pointer ${selectedProject.favorite ? "text-amber-400 bg-amber-500/10 border-amber-500/20" : ""}`}>
                    ★
                  </button>
                  <button onClick={() => toggleArchive(selectedProject.id)} className={`p-1.5 rounded-lg border border-zinc-800 text-zinc-450 hover:text-zinc-250 cursor-pointer ${selectedProject.archived ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" : ""}`}>
                    📁
                  </button>
                  <button onClick={() => deleteProject(selectedProject.id)} className="p-1.5 rounded-lg border border-zinc-800 hover:border-red-500/30 hover:text-red-400 text-zinc-450 cursor-pointer">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Scroll panel */}
              <div className="flex-1 overflow-y-auto space-y-5">
                {isEditing ? (
                  <div className="space-y-4">
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900/30 px-3 py-2 text-sm text-zinc-200 outline-none"
                    />
                    <textarea
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      rows={5}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900/30 px-3 py-2 text-xs text-zinc-350 outline-none resize-none"
                    />
                    <select
                      value={editStatus}
                      onChange={(e) => setEditStatus(e.target.value as ProjectStatus)}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900/30 px-2.5 py-2 text-xs text-zinc-300 outline-none"
                    >
                      <option value="Planned">Planned</option>
                      <option value="Active">Active</option>
                      <option value="Completed">Completed</option>
                      <option value="On Hold">On Hold</option>
                    </select>
                    <input
                      type="date"
                      value={editDeadline}
                      onChange={(e) => setEditDeadline(e.target.value)}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900/30 px-3 py-2 text-xs text-zinc-300 outline-none"
                    />
                    <input
                      type="text"
                      value={editTags}
                      onChange={(e) => setEditTags(e.target.value)}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900/30 px-3 py-2 text-xs text-zinc-300 outline-none"
                    />
                    <button onClick={handleSaveEdit} className="bg-blue-600 text-white font-semibold text-xs px-4 py-2 rounded-lg cursor-pointer">
                      Save Project
                    </button>
                  </div>
                ) : (
                  <div className="space-y-5">
                    <div>
                      <h3 className="text-lg font-bold text-zinc-100 tracking-tight leading-snug">{selectedProject.title}</h3>
                      {selectedProject.content && <p className="mt-2 text-xs leading-relaxed text-zinc-300 whitespace-pre-wrap">{selectedProject.content}</p>}
                    </div>

                    {/* Linked Tasks list */}
                    <div className="border-t border-zinc-850 pt-4 space-y-3">
                      <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider block">Linked Tasks ({projectTasks.length})</span>
                      <div className="flex gap-2">
                        <select
                          onChange={(e) => {
                            if (e.target.value) {
                              linkTask(selectedProject.id, e.target.value);
                              e.target.value = "";
                            }
                          }}
                          className="flex-1 rounded-lg border border-zinc-805 bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-400 outline-none"
                        >
                          <option value="">Link a task...</option>
                          {allTasks.filter(t => !selectedProject.linkedTaskIds.includes(t.id) && !t.archived).map(t => (
                            <option key={t.id} value={t.id}>{t.title}</option>
                          ))}
                        </select>
                      </div>

                      {/* Linked tasks render */}
                      <div className="space-y-1.5">
                        {projectTasks.map(t => (
                          <div key={t.id} className="flex items-center justify-between bg-zinc-900/40 border border-zinc-900 rounded-lg p-2 text-xs">
                            <span className={`truncate font-medium ${t.status === "Completed" ? "text-zinc-550 line-through" : "text-zinc-300"}`}>
                              {t.title}
                            </span>
                            <button onClick={() => unlinkTask(selectedProject.id, t.id)} className="text-zinc-550 hover:text-red-400 transition-all cursor-pointer">✕</button>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Linked Goals list */}
                    <div className="border-t border-zinc-850 pt-4 space-y-3">
                      <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider block">Linked Goals ({projectGoals.length})</span>
                      <div className="flex gap-2">
                        <select
                          onChange={(e) => {
                            if (e.target.value) {
                              linkGoal(selectedProject.id, e.target.value);
                              e.target.value = "";
                            }
                          }}
                          className="flex-1 rounded-lg border border-zinc-805 bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-400 outline-none"
                        >
                          <option value="">Link a goal...</option>
                          {allGoals.filter(g => !selectedProject.linkedGoalIds.includes(g.id) && !g.archived).map(g => (
                            <option key={g.id} value={g.id}>{g.title}</option>
                          ))}
                        </select>
                      </div>

                      {/* Linked goals render */}
                      <div className="space-y-1.5">
                        {projectGoals.map(g => (
                          <div key={g.id} className="flex items-center justify-between bg-zinc-900/40 border border-zinc-900 rounded-lg p-2 text-xs">
                            <span className="truncate font-medium text-zinc-300">{g.title}</span>
                            <button onClick={() => unlinkGoal(selectedProject.id, g.id)} className="text-zinc-550 hover:text-red-400 transition-all cursor-pointer">✕</button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Metadata */}
              <div className="border-t border-zinc-850 pt-4 text-[10px] font-mono text-zinc-500 space-y-1 select-none">
                <div className="flex justify-between">
                  <span>Project Created</span>
                  <span className="text-zinc-400">{new Date(selectedProject.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Deadline</span>
                  <span className="text-zinc-400">{selectedProject.deadline || "No timeline date"}</span>
                </div>
                {projectTasks.length > 0 && (
                  <div className="flex justify-between">
                    <span>Task Completion</span>
                    <span className="text-blue-400 font-bold">{projectProgress}%</span>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="flex h-full flex-col items-center justify-center border border-zinc-800 bg-zinc-900/10 p-8 text-center rounded-2xl select-none">
              <Clock className="h-8 w-8 text-zinc-650 mb-3" />
              <h4 className="text-sm font-semibold text-zinc-350">Project Details</h4>
              <p className="mt-1.5 text-xs text-zinc-550 max-w-xs leading-relaxed">Select a project worksheet to track status timelines, and link active checklists.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
