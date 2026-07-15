"use client";
import React, { useState, useEffect } from "react";
import { Star, Archive, ArchiveRestore, Trash2, Edit3, X, Save, Clock, Calendar, AlertCircle, Copy, CheckCircle2, Circle, Play } from "lucide-react";
import { Task, TaskPriority, TaskStatus } from "../../../types/task";

interface TaskPreviewPanelProps {
  task: Task | null;
  onUpdate: (id: string, updates: Partial<Omit<Task, "id" | "createdAt">>) => void;
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onToggleArchive: (id: string) => void;
}

export default function TaskPreviewPanel({
  task,
  onUpdate,
  onDelete,
  onDuplicate,
  onToggleFavorite,
  onToggleArchive
}: TaskPreviewPanelProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editPriority, setEditPriority] = useState<TaskPriority>("Medium");
  const [editStatus, setEditStatus] = useState<TaskStatus>("Todo");
  const [editDueDate, setEditDueDate] = useState("");
  const [editTags, setEditTags] = useState("");
  const [validationError, setValidationError] = useState("");

  // Sync state when selection changes
  useEffect(() => {
    if (task) {
      setEditTitle(task.title);
      setEditDescription(task.description);
      setEditPriority(task.priority);
      setEditStatus(task.status);
      setEditDueDate(task.dueDate || "");
      setEditTags(task.tags.join(", "));
      setIsEditing(false);
      setValidationError("");
    }
  }, [task]);

  if (!task) {
    return (
      <div className="flex h-full flex-col items-center justify-center border border-zinc-800 bg-zinc-900/10 p-8 text-center rounded-2xl select-none">
        <Clock className="h-8 w-8 text-zinc-655 mb-3" />
        <h4 className="text-sm font-semibold text-zinc-350">Task Details</h4>
        <p className="mt-1.5 text-xs text-zinc-550 max-w-xs leading-relaxed">
          Select an active item from the checklist to preview task notes, manage sub-flows, duplicate cards, or update deadlines.
        </p>
      </div>
    );
  }

  const handleSave = () => {
    if (!editTitle.trim()) {
      setValidationError("Task title is required");
      return;
    }

    const parsedTags = editTags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);

    onUpdate(task.id, {
      title: editTitle.trim(),
      description: editDescription.trim(),
      priority: editPriority,
      status: editStatus,
      dueDate: editDueDate,
      tags: parsedTags
    });

    setIsEditing(false);
    setValidationError("");
  };

  const handleCancel = () => {
    setEditTitle(task.title);
    setEditDescription(task.description);
    setEditPriority(task.priority);
    setEditStatus(task.status);
    setEditDueDate(task.dueDate || "");
    setEditTags(task.tags.join(", "));
    setIsEditing(false);
    setValidationError("");
  };

  const formattedCreated = new Date(task.createdAt).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });

  const formattedUpdated = new Date(task.updatedAt).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });

  const priorityWeights = { High: "text-rose-455", Medium: "text-blue-450", Low: "text-zinc-400" };
  const statusColors = {
    Todo: "text-zinc-400 bg-zinc-900 border-zinc-800",
    "In Progress": "text-amber-400 bg-amber-950/20 border-amber-900/30",
    Completed: "text-emerald-400 bg-emerald-950/20 border-emerald-900/30"
  };

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/20 p-5 space-y-6">
      
      {/* Action Toolbar */}
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-zinc-850 select-none">
        <div className="flex items-center gap-1.5">
          {isEditing ? (
            <button
              onClick={handleCancel}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-zinc-805 bg-zinc-950 text-xs font-semibold text-zinc-400 hover:text-zinc-200 transition-all cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
              <span>Cancel</span>
            </button>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-zinc-800 bg-zinc-950 text-xs font-semibold text-zinc-300 hover:border-zinc-700 hover:text-zinc-100 transition-all cursor-pointer"
            >
              <Edit3 className="h-3.5 w-3.5" />
              <span>Edit Task</span>
            </button>
          )}
        </div>

        {/* Toolbar Utility Icons */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => onToggleFavorite(task.id)}
            className={`p-2 rounded-lg border transition-all cursor-pointer ${
              task.favorite
                ? "border-amber-500/20 bg-amber-600/10 text-amber-400"
                : "border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900 text-zinc-450 hover:text-zinc-200"
            }`}
            title={task.favorite ? "Unfavorite" : "Favorite"}
          >
            <Star className="h-4 w-4" />
          </button>
          <button
            onClick={() => onToggleArchive(task.id)}
            className={`p-2 rounded-lg border transition-all cursor-pointer ${
              task.archived
                ? "border-emerald-500/20 bg-emerald-600/10 text-emerald-400"
                : "border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900 text-zinc-455 hover:text-zinc-200"
            }`}
            title={task.archived ? "Restore to Active" : "Archive Task"}
          >
            {task.archived ? <ArchiveRestore className="h-4 w-4" /> : <Archive className="h-4 w-4" />}
          </button>
          <button
            onClick={() => onDuplicate(task.id)}
            className="p-2 rounded-lg border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900 text-zinc-450 hover:text-zinc-200 transition-all cursor-pointer"
            title="Duplicate Task"
          >
            <Copy className="h-4 w-4" />
          </button>
          <div className="h-6 w-px bg-zinc-850 mx-1" />
          <button
            onClick={() => onDelete(task.id)}
            className="p-2 rounded-lg border border-zinc-800 hover:border-red-500/40 hover:bg-red-950/20 text-zinc-450 hover:text-red-400 transition-all cursor-pointer"
            title="Delete Task"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Main View / Form Area */}
      <div className="flex-1 overflow-y-auto pr-1 space-y-4">
        {isEditing ? (
          <div className="space-y-4">
            {/* Title field */}
            <div className="flex flex-col gap-1">
              <label htmlFor="edit-task-title" className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">
                Title
              </label>
              <input
                id="edit-task-title"
                type="text"
                value={editTitle}
                onChange={(e) => {
                  setEditTitle(e.target.value);
                  if (e.target.value.trim()) setValidationError("");
                }}
                className={`w-full rounded-lg border bg-zinc-900/30 px-3 py-2 text-sm text-zinc-200 outline-none transition-all ${
                  validationError ? "border-red-500/50 focus:border-red-500" : "border-zinc-800 focus:border-zinc-750"
                }`}
                placeholder="Task title..."
              />
              {validationError && (
                <span className="text-xs text-red-400 font-medium flex items-center gap-0.5"><AlertCircle className="h-3.5 w-3.5" />{validationError}</span>
              )}
            </div>

            {/* Description field */}
            <div className="flex flex-col gap-1">
              <label htmlFor="edit-task-desc" className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">
                Description
              </label>
              <textarea
                id="edit-task-desc"
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                rows={4}
                className="w-full rounded-lg border border-zinc-800 bg-zinc-900/30 px-3 py-2 text-sm text-zinc-300 outline-none resize-none focus:border-zinc-750"
                placeholder="Task outline..."
              />
            </div>

            {/* Selector group (Status, Priority, Due Date) */}
            <div className="grid grid-cols-2 gap-4">
              {/* Status */}
              <div className="flex flex-col gap-1">
                <label htmlFor="edit-task-status" className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">
                  Status
                </label>
                <select
                  id="edit-task-status"
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value as TaskStatus)}
                  className="rounded-lg border border-zinc-805 bg-zinc-900/30 px-2.5 py-2 text-xs text-zinc-300 outline-none focus:border-zinc-750"
                >
                  <option value="Todo">Todo</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              {/* Priority */}
              <div className="flex flex-col gap-1">
                <label htmlFor="edit-task-priority" className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">
                  Priority
                </label>
                <select
                  id="edit-task-priority"
                  value={editPriority}
                  onChange={(e) => setEditPriority(e.target.value as TaskPriority)}
                  className="rounded-lg border border-zinc-800 bg-zinc-900/30 px-2.5 py-2 text-xs text-zinc-300 outline-none focus:border-zinc-750"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>
            </div>

            {/* Date */}
            <div className="flex flex-col gap-1">
              <label htmlFor="edit-task-date" className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">
                Due Date
              </label>
              <input
                id="edit-task-date"
                type="date"
                value={editDueDate}
                onChange={(e) => setEditDueDate(e.target.value)}
                className="w-full rounded-lg border border-zinc-805 bg-zinc-900/30 px-3 py-2 text-xs text-zinc-300 outline-none focus:border-zinc-750"
              />
            </div>

            {/* Tags field */}
            <div className="flex flex-col gap-1">
              <label htmlFor="edit-task-tags" className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">
                Tags (comma separated)
              </label>
              <input
                id="edit-task-tags"
                type="text"
                value={editTags}
                onChange={(e) => setEditTags(e.target.value)}
                className="w-full rounded-lg border border-zinc-800 bg-zinc-900/30 px-3 py-2 text-sm text-zinc-300 outline-none focus:border-zinc-750"
                placeholder="work, tags..."
              />
            </div>

            {/* Save Buttons */}
            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={handleSave}
                className="flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-600/90 active:scale-95 transition-all cursor-pointer"
              >
                <Save className="h-3.5 w-3.5" />
                <span>Save Task</span>
              </button>
              <button
                onClick={handleCancel}
                className="rounded-lg border border-zinc-800 px-4 py-2 text-xs font-semibold text-zinc-400 hover:bg-zinc-900 transition-all cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Headers */}
            <div className="space-y-2">
              <h2 className={`text-xl font-bold tracking-tight leading-snug break-words ${task.status === "Completed" ? "text-zinc-500 line-through" : "text-zinc-5"}`}>
                {task.title || "Untitled Task"}
              </h2>
              
              <div className="flex flex-wrap items-center gap-2">
                {/* Status indicator */}
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-semibold border ${statusColors[task.status]}`}>
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  {task.status}
                </span>

                {/* Priority */}
                <span className="inline-flex items-center gap-1 rounded bg-zinc-900 border border-zinc-850 text-[10px] font-semibold text-zinc-350 px-2.5 py-1">
                  Priority: <span className={`font-bold ml-0.5 ${priorityWeights[task.priority]}`}>{task.priority}</span>
                </span>

                {/* Overdue alert in view */}
                {task.dueDate && (
                  <span className={`inline-flex items-center gap-1 rounded px-2.5 py-1 text-[10px] font-semibold border ${
                    new Date(task.dueDate).getTime() < new Date().setHours(0,0,0,0) && task.status !== "Completed"
                      ? "bg-rose-950/20 border-rose-900/30 text-rose-450"
                      : "bg-zinc-900 border-zinc-850 text-zinc-350"
                  }`}>
                    <Calendar className="h-3 w-3" />
                    Due: {new Date(task.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </span>
                )}
              </div>
            </div>

            {/* Tags */}
            {task.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 border-t border-zinc-850 pt-3">
                {task.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-medium text-zinc-400 bg-zinc-900 border border-zinc-850 px-2.5 py-0.5 rounded-md"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Description */}
            <div className="border-t border-zinc-850 pt-4">
              {task.description ? (
                <div className="text-sm leading-relaxed text-zinc-300 whitespace-pre-wrap break-words">
                  {task.description}
                </div>
              ) : (
                <div className="text-xs italic text-zinc-600 select-none">
                  No task details added. Click Edit Task to specify description points.
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Footer metadata */}
      <div className="pt-4 border-t border-zinc-850 text-[10px] font-mono text-zinc-550 space-y-1 select-none">
        <div className="flex justify-between">
          <span>Created on</span>
          <span className="text-zinc-400 font-medium">{formattedCreated}</span>
        </div>
        <div className="flex justify-between">
          <span>Last Updated</span>
          <span className="text-zinc-400 font-medium">{formattedUpdated}</span>
        </div>
      </div>

    </div>
  );
}
