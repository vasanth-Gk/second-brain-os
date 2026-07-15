"use client";
import React, { useMemo, useState } from "react";
import { useReminders } from "../../../hooks/useReminders";
import { Bell, Search, Plus, Calendar, Clock as ClockIcon, Trash2, ArrowUpDown, Clock } from "lucide-react";
import EmptyState from "../../components/ui/EmptyState";
import { ReminderPriority, ReminderRecurrence } from "../../../types/reminders";

export default function RemindersPage() {
  const {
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
  } = useReminders();

  // Create Form State
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [newDate, setNewDate] = useState("");
  const [newTime, setNewTime] = useState("");
  const [newPriority, setNewPriority] = useState<ReminderPriority>("Medium");
  const [newRecur, setNewRecur] = useState<ReminderRecurrence>("None");
  const [newTags, setNewTags] = useState("");
  const [createError, setCreateError] = useState("");

  // Edit Panel State
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");
  const [editDate, setEditDate] = useState("");
  const [editTime, setEditTime] = useState("");
  const [editPriority, setEditPriority] = useState<ReminderPriority>("Medium");
  const [editRecur, setEditRecur] = useState<ReminderRecurrence>("None");
  const [editTags, setEditTags] = useState("");

  const counts = useMemo(() => ({
    all: reminders.filter(r => !r.archived).length,
    pending: reminders.filter(r => !r.completed && !r.archived).length,
    completed: reminders.filter(r => r.completed && !r.archived).length,
    favorites: reminders.filter(r => r.favorite && !r.archived).length,
    archived: reminders.filter(r => r.archived).length
  }), [reminders]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      setCreateError("Reminder title is required");
      return;
    }
    createReminder(newTitle, newContent, newDate, newTime, newPriority, newRecur, newTags.split(",").map(t => t.trim()).filter(Boolean));
    setNewTitle("");
    setNewContent("");
    setNewDate("");
    setNewTime("");
    setNewPriority("Medium");
    setNewRecur("None");
    setNewTags("");
    setCreateError("");
  };

  const handleStartEdit = () => {
    if (!selectedReminder) return;
    setEditTitle(selectedReminder.title);
    setEditContent(selectedReminder.content);
    setEditDate(selectedReminder.dueDate);
    setEditTime(selectedReminder.dueTime);
    setEditPriority(selectedReminder.priority);
    setEditRecur(selectedReminder.recurrence);
    setEditTags(selectedReminder.tags.join(", "));
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    if (!selectedReminder || !editTitle.trim()) return;
    updateReminder(selectedReminder.id, {
      title: editTitle.trim(),
      content: editContent.trim(),
      dueDate: editDate,
      dueTime: editTime,
      priority: editPriority,
      recurrence: editRecur,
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
            <Bell className="h-4.5 w-4.5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-zinc-50 tracking-tight">Reminders</h1>
            <p className="text-xs text-zinc-550">Contextual alerts. Setup time schedules, priorities, and recurring alerts.</p>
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
              placeholder="Search alerts..."
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900/30 py-2.5 pr-3 pl-9 text-sm text-zinc-200 outline-none"
            />
          </div>

          <div className="space-y-1">
            <span className="px-3 text-[10px] font-semibold tracking-wider text-zinc-555 uppercase">Filters</span>
            <div className="mt-2 space-y-0.5">
              {[
                { id: "all", label: "All Reminders", count: counts.all },
                { id: "pending", label: "Pending", count: counts.pending },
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
                <option value="dateTime">Date & Time</option>
                <option value="priority">Priority</option>
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>
          </div>
        </div>

        {/* Center: Form & List */}
        <div className="lg:col-span-5 flex flex-col h-full gap-4 min-h-0">
          <form onSubmit={handleCreate} className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-5 space-y-4 shrink-0">
            <input
              type="text"
              placeholder="What do you want to be reminded of?"
              value={newTitle}
              onChange={(e) => { setNewTitle(e.target.value); if(e.target.value) setCreateError(""); }}
              className={`w-full bg-transparent text-sm font-semibold text-zinc-100 border-b py-1 outline-none ${createError ? "border-red-500/50" : "border-zinc-800/60"}`}
            />
            {createError && <span className="text-xs text-red-400">{createError}</span>}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2 bg-zinc-950/40 border border-zinc-850 px-2 py-1 rounded-lg text-xs">
                <Calendar className="h-3.5 w-3.5 text-zinc-550 shrink-0" />
                <input
                  type="date"
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="bg-transparent text-zinc-400 outline-none cursor-pointer w-full"
                />
              </div>
              <div className="flex items-center gap-2 bg-zinc-950/40 border border-zinc-850 px-2 py-1 rounded-lg text-xs">
                <ClockIcon className="h-3.5 w-3.5 text-zinc-550 shrink-0" />
                <input
                  type="time"
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="bg-transparent text-zinc-400 outline-none cursor-pointer w-full"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <select
                value={newPriority}
                onChange={(e) => setNewPriority(e.target.value as ReminderPriority)}
                className="rounded-lg border border-zinc-805 bg-zinc-900/30 px-2.5 py-1 text-xs text-zinc-350 outline-none cursor-pointer"
              >
                <option value="Low">Low Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="High">High Priority</option>
              </select>
              <select
                value={newRecur}
                onChange={(e) => setNewRecur(e.target.value as ReminderRecurrence)}
                className="rounded-lg border border-zinc-805 bg-zinc-900/30 px-2.5 py-1 text-xs text-zinc-350 outline-none cursor-pointer"
              >
                <option value="None">No Recurrence</option>
                <option value="Daily">Daily</option>
                <option value="Weekly">Weekly</option>
                <option value="Monthly">Monthly</option>
              </select>
            </div>

            <textarea
              placeholder="Notes or alert descriptions..."
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              rows={2}
              className="w-full bg-transparent text-xs text-zinc-350 outline-none resize-none"
            />
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-zinc-800/40">
              <input
                type="text"
                placeholder="tags (comma)..."
                value={newTags}
                onChange={(e) => setNewTags(e.target.value)}
                className="bg-transparent text-xs text-zinc-400 outline-none w-32"
              />
              <button type="submit" className="bg-blue-600 hover:bg-blue-600/90 text-white font-semibold text-xs px-3.5 py-1.5 rounded-lg cursor-pointer">
                Set Alert
              </button>
            </div>
          </form>

          {/* List Scroll */}
          <div className="flex-1 overflow-y-auto pr-1">
            {isLoading ? (
              <div className="text-xs text-zinc-550">Loading alerts...</div>
            ) : filteredReminders.length > 0 ? (
              <div className="space-y-3">
                {filteredReminders.map(rem => (
                  <div
                    key={rem.id}
                    onClick={() => setSelectedId(rem.id)}
                    className={`group relative rounded-xl border p-4 cursor-pointer transition-all ${
                      selectedId === rem.id ? "border-blue-500/50 bg-blue-600/[0.02]" : "border-zinc-800 bg-zinc-900/10 hover:border-zinc-700/80"
                    }`}
                  >
                    {selectedId === rem.id && <div className="absolute top-0 bottom-0 left-0 w-1 bg-blue-500 rounded-l-xl" />}
                    <div className="flex items-start gap-3 min-w-0">
                      <input
                        type="checkbox"
                        checked={rem.completed}
                        onChange={(e) => { e.stopPropagation(); toggleComplete(rem.id); }}
                        className="rounded border-zinc-800 bg-zinc-950 text-blue-600 focus:ring-0 h-4 w-4 mt-0.5 shrink-0 cursor-pointer"
                      />
                      <div className="space-y-1.5 min-w-0 flex-1">
                        <h4 className={`text-sm font-semibold leading-snug break-words transition-all ${
                          rem.completed ? "text-zinc-550 line-through" : "text-zinc-200"
                        }`}>{rem.title}</h4>
                        <div className="flex items-center gap-2 select-none">
                          <span className="text-[9px] font-mono text-zinc-500">{rem.dueDate} at {rem.dueTime}</span>
                          <span className={`text-[8px] font-bold border rounded px-1.5 py-0.5 ${
                            rem.priority === "High" ? "text-rose-400 bg-rose-500/10 border-rose-500/20" : rem.priority === "Medium" ? "text-blue-400 bg-blue-500/10 border-blue-500/20" : "text-zinc-400 bg-zinc-800/80 border-zinc-700/50"
                          }`}>{rem.priority}</span>
                          {rem.recurrence !== "None" && (
                            <span className="text-[8px] font-bold bg-zinc-950 text-zinc-400 border border-zinc-850 px-1 rounded">↻ {rem.recurrence}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState icon={Bell} title="No Alerts Running" description="Configure time alerts or time-sensitive alarms with recurrence frequencies." />
            )}
          </div>
        </div>

        {/* Right Column: Preview */}
        <div className="lg:col-span-4 h-full min-h-0">
          {selectedReminder ? (
            <div className="flex h-full flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/20 p-5 space-y-6">
              <div className="flex items-center justify-between border-b border-zinc-850 pb-3">
                {isEditing ? (
                  <button onClick={() => setIsEditing(false)} className="text-xs font-semibold text-zinc-450 hover:text-zinc-250 cursor-pointer">Cancel</button>
                ) : (
                  <button onClick={handleStartEdit} className="text-xs font-semibold text-zinc-350 hover:text-zinc-150 cursor-pointer">Edit Alert</button>
                )}
                <div className="flex items-center gap-2">
                  <button onClick={() => toggleFavorite(selectedReminder.id)} className={`p-1.5 rounded-lg border border-zinc-800 text-zinc-450 hover:text-amber-400 cursor-pointer ${selectedReminder.favorite ? "text-amber-400 bg-amber-500/10 border-amber-500/20" : ""}`}>
                    ★
                  </button>
                  <button onClick={() => toggleArchive(selectedReminder.id)} className={`p-1.5 rounded-lg border border-zinc-800 text-zinc-450 hover:text-zinc-250 cursor-pointer ${selectedReminder.archived ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" : ""}`}>
                    📁
                  </button>
                  <button onClick={() => deleteReminder(selectedReminder.id)} className="p-1.5 rounded-lg border border-zinc-800 hover:border-red-500/30 hover:text-red-400 text-zinc-450 cursor-pointer">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Scroll panel */}
              <div className="flex-1 overflow-y-auto space-y-4">
                {isEditing ? (
                  <div className="space-y-4">
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900/30 px-3 py-2 text-sm text-zinc-200 outline-none"
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="date"
                        value={editDate}
                        onChange={(e) => setEditDate(e.target.value)}
                        className="rounded-lg border border-zinc-800 bg-zinc-900/30 px-3 py-1.5 text-xs text-zinc-300 outline-none"
                      />
                      <input
                        type="time"
                        value={editTime}
                        onChange={(e) => setEditTime(e.target.value)}
                        className="rounded-lg border border-zinc-800 bg-zinc-900/30 px-3 py-1.5 text-xs text-zinc-300 outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <select
                        value={editPriority}
                        onChange={(e) => setEditPriority(e.target.value as ReminderPriority)}
                        className="rounded-lg border border-zinc-808 bg-zinc-900/30 px-2.5 py-1.5 text-xs text-zinc-300 outline-none"
                      >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                      </select>
                      <select
                        value={editRecur}
                        onChange={(e) => setEditRecur(e.target.value as ReminderRecurrence)}
                        className="rounded-lg border border-zinc-800 bg-zinc-900/30 px-2.5 py-1.5 text-xs text-zinc-300 outline-none"
                      >
                        <option value="None">None</option>
                        <option value="Daily">Daily</option>
                        <option value="Weekly">Weekly</option>
                        <option value="Monthly">Monthly</option>
                      </select>
                    </div>
                    <textarea
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      rows={5}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900/30 px-3 py-2 text-xs text-zinc-350 outline-none resize-none"
                    />
                    <input
                      type="text"
                      value={editTags}
                      onChange={(e) => setEditTags(e.target.value)}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900/30 px-3 py-2 text-xs text-zinc-350 outline-none"
                    />
                    <button onClick={handleSaveEdit} className="bg-blue-600 text-white font-semibold text-xs px-4 py-2 rounded-lg cursor-pointer">
                      Save Reminder
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider block">Time Alert</span>
                    <div className="bg-zinc-950/40 border border-zinc-850 p-3.5 rounded-xl space-y-1.5 select-none">
                      <span className="text-xs text-zinc-300 font-bold block">{selectedReminder.dueDate} at {selectedReminder.dueTime}</span>
                      <span className="text-[10px] text-zinc-550 block">Recurrence: {selectedReminder.recurrence}</span>
                    </div>

                    <h3 className={`text-lg font-bold tracking-tight leading-snug ${
                      selectedReminder.completed ? "text-zinc-555 line-through" : "text-zinc-100"
                    }`}>{selectedReminder.title}</h3>
                    
                    {selectedReminder.content && (
                      <p className="text-sm leading-relaxed text-zinc-300 whitespace-pre-wrap">{selectedReminder.content}</p>
                    )}
                  </div>
                )}
              </div>

              {/* Metadata */}
              <div className="border-t border-zinc-850 pt-4 text-[10px] font-mono text-zinc-500 space-y-1 select-none">
                <div className="flex justify-between">
                  <span>Setup Date</span>
                  <span className="text-zinc-400">{new Date(selectedReminder.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Task Status</span>
                  <span className={selectedReminder.completed ? "text-emerald-450" : "text-amber-500"}>
                    {selectedReminder.completed ? "Completed" : "Pending"}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex h-full flex-col items-center justify-center border border-zinc-800 bg-zinc-900/10 p-8 text-center rounded-2xl select-none">
              <Clock className="h-8 w-8 text-zinc-650 mb-3" />
              <h4 className="text-sm font-semibold text-zinc-350">Alert Details</h4>
              <p className="mt-1.5 text-xs text-zinc-555 max-w-xs leading-relaxed">Select a reminder card to adjust alert times, priorities, or completed checkboxes.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
