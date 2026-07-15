"use client";
import React, { useState } from "react";
import { Plus, Tag, Calendar, AlertCircle, Loader2 } from "lucide-react";
import { TaskPriority, TaskStatus } from "../../../types/task";

interface TaskCreateFormProps {
  onCreate: (
    title: string,
    description: string,
    priority: TaskPriority,
    status: TaskStatus,
    dueDate: string,
    tags: string[]
  ) => void;
}

export default function TaskCreateForm({ onCreate }: TaskCreateFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<TaskPriority>("Medium");
  const [dueDate, setDueDate] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!title.trim()) {
      setError("Task title is required");
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const parsedTags = tagInput
        .split(",")
        .map(t => t.trim())
        .filter(Boolean);

      onCreate(title, description, priority, "Todo", dueDate, parsedTags);
      setTitle("");
      setDescription("");
      setPriority("Medium");
      setDueDate("");
      setTagInput("");
      setIsSubmitting(false);
    }, 500);
  };

  const priorityOptions: TaskPriority[] = ["Low", "Medium", "High"];

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-5 space-y-4"
    >
      {/* Title Field */}
      <div className="flex flex-col gap-1">
        <label htmlFor="task-title" className="sr-only">
          Task Title
        </label>
        <input
          id="task-title"
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (e.target.value.trim()) setError("");
          }}
          disabled={isSubmitting}
          placeholder="Create new task..."
          className={`w-full bg-transparent text-base font-semibold text-zinc-100 placeholder-zinc-500 outline-none border-b py-1 transition-all ${
            error ? "border-red-500/50 focus:border-red-500" : "border-zinc-800/60 focus:border-zinc-700"
          }`}
        />
        {error && <span className="text-xs text-red-400 font-medium flex items-center gap-1"><AlertCircle className="h-3 w-3" />{error}</span>}
      </div>

      {/* Description Field */}
      <div className="flex flex-col">
        <label htmlFor="task-desc" className="sr-only">
          Description
        </label>
        <textarea
          id="task-desc"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          disabled={isSubmitting}
          placeholder="Add description or checklist details..."
          rows={2}
          className="w-full bg-transparent text-sm text-zinc-350 placeholder-zinc-550 outline-none resize-none"
        />
      </div>

      {/* Sub-inputs toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-zinc-800/40">
        
        <div className="flex flex-wrap items-center gap-3">
          {/* Priority selector */}
          <div className="flex items-center gap-1.5 bg-zinc-950/40 border border-zinc-850 px-2.5 py-1 rounded-lg text-xs">
            <span className="text-zinc-500 font-medium mr-1 select-none">Priority:</span>
            {priorityOptions.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setPriority(opt)}
                disabled={isSubmitting}
                className={`px-1.5 py-0.5 rounded font-semibold transition-all cursor-pointer ${
                  priority === opt
                    ? opt === "High"
                      ? "text-rose-450 bg-rose-500/10 font-bold"
                      : opt === "Medium"
                      ? "text-blue-405 bg-blue-500/10 font-bold"
                      : "text-zinc-300 bg-zinc-800/80"
                    : "text-zinc-500 hover:text-zinc-400"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          {/* Due date selector */}
          <div className="relative flex items-center gap-1 bg-zinc-950/40 border border-zinc-850 px-2 py-1 rounded-lg text-xs text-zinc-450 hover:border-zinc-800">
            <Calendar className="h-3.5 w-3.5 text-zinc-500 shrink-0 select-none" />
            <label htmlFor="task-due" className="sr-only">
              Due Date
            </label>
            <input
              id="task-due"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              disabled={isSubmitting}
              className="bg-transparent outline-none text-zinc-400 font-medium cursor-pointer"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
          {/* Tags */}
          <div className="flex items-center gap-1.5 text-zinc-500 w-full sm:w-40 max-w-xs">
            <Tag className="h-3.5 w-3.5 shrink-0" />
            <label htmlFor="task-tags" className="sr-only">
              Tags
            </label>
            <input
              id="task-tags"
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              disabled={isSubmitting}
              placeholder="tags (comma)..."
              className="bg-transparent text-xs text-zinc-400 placeholder-zinc-600 outline-none w-full"
            />
          </div>

          {/* Add Task Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-600/90 active:scale-95 transition-all disabled:opacity-50 disabled:pointer-events-none cursor-pointer shrink-0"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>Creating...</span>
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" />
                <span>Add Task</span>
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
