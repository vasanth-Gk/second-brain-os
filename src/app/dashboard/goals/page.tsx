"use client";
import React, { useMemo, useState } from "react";
import { useGoals } from "../../../hooks/useGoals";
import { Target, Search, Plus, Calendar, CheckSquare, Trash2, ArrowUpDown, Clock } from "lucide-react";
import EmptyState from "../../components/ui/EmptyState";
import { GoalStatus } from "../../../types/goals";

export default function GoalsPage() {
  const {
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
  } = useGoals();

  // Create Form State
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [newDate, setNewDate] = useState("");
  const [newTags, setNewTags] = useState("");
  const [createError, setCreateError] = useState("");

  // Milestone input state
  const [milestoneInput, setMilestoneInput] = useState("");

  // Edit Panel State
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");
  const [editDate, setEditDate] = useState("");
  const [editStatus, setEditStatus] = useState<GoalStatus>("In Progress");
  const [editTags, setEditTags] = useState("");

  const counts = useMemo(() => ({
    all: goals.filter(g => !g.archived).length,
    inProgress: goals.filter(g => g.status === "In Progress" && !g.archived).length,
    achieved: goals.filter(g => g.status === "Achieved" && !g.archived).length,
    favorites: goals.filter(g => g.favorite && !g.archived).length,
    archived: goals.filter(g => g.archived).length
  }), [goals]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      setCreateError("Goal title is required");
      return;
    }
    const tagsArr = newTags.split(",").map(t => t.trim()).filter(Boolean);
    createGoal(newTitle, newContent, newDate, tagsArr);
    setNewTitle("");
    setNewContent("");
    setNewDate("");
    setNewTags("");
    setCreateError("");
  };

  const handleStartEdit = () => {
    if (!selectedGoal) return;
    setEditTitle(selectedGoal.title);
    setEditContent(selectedGoal.content);
    setEditDate(selectedGoal.targetDate);
    setEditStatus(selectedGoal.status);
    setEditTags(selectedGoal.tags.join(", "));
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    if (!selectedGoal || !editTitle.trim()) return;
    updateGoal(selectedGoal.id, {
      title: editTitle.trim(),
      content: editContent.trim(),
      targetDate: editDate,
      status: editStatus,
      tags: editTags.split(",").map(t => t.trim()).filter(Boolean)
    });
    setIsEditing(false);
  };

  return (
    <div className="p-6 h-[calc(100vh-56px)] flex flex-col overflow-hidden">
      {/* Title Header */}
      <div className="pb-4 shrink-0 flex items-center justify-between select-none">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600/10 text-blue-500 border border-blue-500/10">
            <Target className="h-4.5 w-4.5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-zinc-50 tracking-tight">Goals</h1>
            <p className="text-xs text-zinc-550">Target dashboard. Outlines key objectives, indicator progress, and milestones.</p>
          </div>
        </div>
      </div>

      {/* Main Workspace Layout */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Search & Filters */}
        <div className="lg:col-span-3 flex flex-col h-full bg-zinc-950/40 rounded-2xl border border-zinc-900/60 p-4 space-y-6 overflow-y-auto">
          {/* Search */}
          <div className="relative">
            <Search className="absolute top-3 left-3 h-4 w-4 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search goals..."
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900/30 py-2.5 pr-3 pl-9 text-sm text-zinc-200 placeholder-zinc-550 outline-none focus:border-zinc-700"
            />
          </div>

          {/* Filters */}
          <div className="space-y-1">
            <span className="px-3 text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">Categories</span>
            <div className="mt-2 space-y-0.5">
              {[
                { id: "all", label: "All Goals", count: counts.all },
                { id: "in_progress", label: "In Progress", count: counts.inProgress },
                { id: "achieved", label: "Achieved", count: counts.achieved },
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

          {/* Sorting */}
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
                <option value="dueDate">Target Date (Asc)</option>
                <option value="alphabetical">Alphabetical</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>
          </div>
        </div>

        {/* Center Column: Add Form & List */}
        <div className="lg:col-span-5 flex flex-col h-full gap-4 min-h-0">
          <form onSubmit={handleCreate} className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-5 space-y-4 shrink-0">
            <input
              type="text"
              placeholder="Track a new goal..."
              value={newTitle}
              onChange={(e) => { setNewTitle(e.target.value); if(e.target.value) setCreateError(""); }}
              className={`w-full bg-transparent text-sm font-semibold text-zinc-105 border-b py-1 outline-none ${createError ? "border-red-500/50" : "border-zinc-800/60"}`}
            />
            {createError && <span className="text-xs text-red-400">{createError}</span>}
            <textarea
              placeholder="Details or reason for this objective..."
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
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="bg-transparent text-zinc-400 outline-none cursor-pointer"
                />
              </div>
              <input
                type="text"
                placeholder="tags (comma)..."
                value={newTags}
                onChange={(e) => setNewTags(e.target.value)}
                className="bg-transparent text-xs text-zinc-400 outline-none w-28"
              />
              <button type="submit" className="bg-blue-600 hover:bg-blue-600/90 text-white font-semibold text-xs px-3.5 py-1.5 rounded-lg cursor-pointer">
                Track Goal
              </button>
            </div>
          </form>

          {/* List scroll area */}
          <div className="flex-1 overflow-y-auto pr-1">
            {isLoading ? (
              <div className="text-xs text-zinc-500">Loading goals...</div>
            ) : filteredGoals.length > 0 ? (
              <div className="space-y-3">
                {filteredGoals.map(goal => {
                  const totalMilestones = goal.milestones.length;
                  const completed = goal.milestones.filter(m => m.completed).length;
                  const progress = totalMilestones ? Math.round((completed / totalMilestones) * 100) : 0;

                  return (
                    <div
                      key={goal.id}
                      onClick={() => setSelectedId(goal.id)}
                      className={`group relative rounded-xl border p-4 cursor-pointer transition-all ${
                        selectedId === goal.id ? "border-blue-500/50 bg-blue-600/[0.02]" : "border-zinc-800 bg-zinc-900/10 hover:border-zinc-700/80"
                      }`}
                    >
                      {selectedId === goal.id && <div className="absolute top-0 bottom-0 left-0 w-1 bg-blue-500 rounded-l-xl" />}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-semibold text-zinc-200">{goal.title}</h4>
                          <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${
                            goal.status === "Achieved" ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" : "text-blue-400 bg-blue-500/10 border-blue-500/20"
                          }`}>{goal.status}</span>
                        </div>
                        {goal.content && <p className="text-xs text-zinc-400 line-clamp-1">{goal.content}</p>}
                        
                        {/* Progress Bar */}
                        {totalMilestones > 0 && (
                          <div className="space-y-1">
                            <div className="flex justify-between text-[9px] font-mono text-zinc-500">
                              <span>Milestones: {completed}/{totalMilestones}</span>
                              <span>{progress}%</span>
                            </div>
                            <div className="w-full h-1 bg-zinc-850 rounded-full overflow-hidden">
                              <div className="h-full bg-blue-500 transition-all duration-300" style={{ width: `${progress}%` }} />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <EmptyState icon={Target} title="No Goals Logged" description="Setup targeted indicators to measure progress cycles." />
            )}
          </div>
        </div>

        {/* Right Column: Preview & Edit Panel */}
        <div className="lg:col-span-4 h-full min-h-0">
          {selectedGoal ? (
            <div className="flex h-full flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/20 p-5 space-y-6">
              <div className="flex items-center justify-between border-b border-zinc-850 pb-3">
                {isEditing ? (
                  <button onClick={() => setIsEditing(false)} className="text-xs font-semibold text-zinc-450 hover:text-zinc-250 cursor-pointer">Cancel</button>
                ) : (
                  <button onClick={handleStartEdit} className="text-xs font-semibold text-zinc-355 hover:text-zinc-150 cursor-pointer">Edit Goal</button>
                )}
                <div className="flex items-center gap-2">
                  <button onClick={() => toggleFavorite(selectedGoal.id)} className={`p-1.5 rounded-lg border border-zinc-800 text-zinc-450 hover:text-amber-400 cursor-pointer ${selectedGoal.favorite ? "text-amber-400 bg-amber-500/10 border-amber-500/20" : ""}`}>
                    ★
                  </button>
                  <button onClick={() => toggleArchive(selectedGoal.id)} className={`p-1.5 rounded-lg border border-zinc-800 text-zinc-450 hover:text-zinc-250 cursor-pointer ${selectedGoal.archived ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" : ""}`}>
                    📁
                  </button>
                  <button onClick={() => deleteGoal(selectedGoal.id)} className="p-1.5 rounded-lg border border-zinc-800 hover:border-red-500/30 hover:text-red-400 text-zinc-450 cursor-pointer">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Scrollable details */}
              <div className="flex-1 overflow-y-auto space-y-4">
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
                      rows={4}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900/30 px-3 py-2 text-xs text-zinc-300 outline-none resize-none"
                    />
                    <select
                      value={editStatus}
                      onChange={(e) => setEditStatus(e.target.value as GoalStatus)}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900/30 px-2.5 py-2 text-xs text-zinc-300 outline-none"
                    >
                      <option value="Not Started">Not Started</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Achieved">Achieved</option>
                      <option value="On Hold">On Hold</option>
                    </select>
                    <input
                      type="date"
                      value={editDate}
                      onChange={(e) => setEditDate(e.target.value)}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900/30 px-3 py-2 text-xs text-zinc-300 outline-none"
                    />
                    <input
                      type="text"
                      value={editTags}
                      onChange={(e) => setEditTags(e.target.value)}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900/30 px-3 py-2 text-xs text-zinc-300 outline-none"
                      placeholder="tags separated..."
                    />
                    <button onClick={handleSaveEdit} className="bg-blue-600 text-white font-semibold text-xs px-4 py-2 rounded-lg cursor-pointer">
                      Save Changes
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <h3 className="text-lg font-bold text-zinc-50 leading-snug">{selectedGoal.title}</h3>
                    {selectedGoal.content && <p className="text-sm leading-relaxed text-zinc-300">{selectedGoal.content}</p>}
                    
                    {/* Milestones list section */}
                    <div className="border-t border-zinc-850 pt-4 space-y-3">
                      <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider block">Milestones</span>
                      
                      {/* Add milestone mini form */}
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Add milestone step..."
                          value={milestoneInput}
                          onChange={(e) => setMilestoneInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" && milestoneInput.trim()) {
                              addMilestone(selectedGoal.id, milestoneInput);
                              setMilestoneInput("");
                            }
                          }}
                          className="flex-1 rounded-lg border border-zinc-800 bg-zinc-900/40 px-3 py-1.5 text-xs text-zinc-300 outline-none focus:border-zinc-700"
                        />
                        <button
                          onClick={() => {
                            if (milestoneInput.trim()) {
                              addMilestone(selectedGoal.id, milestoneInput);
                              setMilestoneInput("");
                            }
                          }}
                          className="bg-zinc-800 border border-zinc-700 hover:bg-zinc-750 text-zinc-200 text-xs px-3 rounded-lg cursor-pointer"
                        >
                          Add
                        </button>
                      </div>

                      {/* Milestones rendering */}
                      <div className="space-y-1.5 mt-2">
                        {selectedGoal.milestones.map(milestone => (
                          <div key={milestone.id} className="flex items-center justify-between gap-3 bg-zinc-900/35 border border-zinc-900 rounded-lg p-2 text-xs">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <input
                                type="checkbox"
                                checked={milestone.completed}
                                onChange={() => toggleMilestone(selectedGoal.id, milestone.id)}
                                className="rounded text-blue-600 focus:ring-0 border-zinc-800 bg-zinc-950 h-3.5 w-3.5 cursor-pointer"
                              />
                              <span className={`truncate font-medium ${milestone.completed ? "text-zinc-550 line-through" : "text-zinc-300"}`}>
                                {milestone.title}
                              </span>
                            </div>
                            <button
                              onClick={() => deleteMilestone(selectedGoal.id, milestone.id)}
                              className="text-zinc-550 hover:text-rose-400 transition-colors cursor-pointer shrink-0"
                            >
                              ✕
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Metadata */}
              <div className="border-t border-zinc-850 pt-4 text-[10px] font-mono text-zinc-500 space-y-1">
                <div className="flex justify-between">
                  <span>Captured</span>
                  <span className="text-zinc-400">{new Date(selectedGoal.createdAt).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Target Date</span>
                  <span className="text-zinc-400">{selectedGoal.targetDate || "No deadline"}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex h-full flex-col items-center justify-center border border-zinc-800 bg-zinc-900/10 p-8 text-center rounded-2xl select-none">
              <Clock className="h-8 w-8 text-zinc-650 mb-3" />
              <h4 className="text-sm font-semibold text-zinc-350">Goal Details</h4>
              <p className="mt-1.5 text-xs text-zinc-550 max-w-xs leading-relaxed">Select a goal objective to track milestones, target indicators, and date metrics.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
