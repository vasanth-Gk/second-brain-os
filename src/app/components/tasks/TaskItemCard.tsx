"use client";
import React, { useState, useEffect } from "react";
import { Circle, Play, CheckCircle2, Star, Calendar, AlertTriangle } from "lucide-react";
import { Task } from "../../../types/task";

interface TaskItemCardProps {
  task: Task;
  isSelected: boolean;
  onSelect: () => void;
  onToggleComplete: (e: React.MouseEvent) => void;
  onToggleFavorite: (e: React.MouseEvent) => void;
}

export default function TaskItemCard({
  task,
  isSelected,
  onSelect,
  onToggleComplete,
  onToggleFavorite
}: TaskItemCardProps) {
  const [formattedDate, setFormattedDate] = useState("");
  const [isOverdue, setIsOverdue] = useState(false);

  useEffect(() => {
    if (task.dueDate) {
      const due = new Date(task.dueDate);
      setFormattedDate(
        due.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric"
        })
      );
      
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      setIsOverdue(due.getTime() < today.getTime() && task.status !== "Completed");
    } else {
      setFormattedDate("");
      setIsOverdue(false);
    }
  }, [task.dueDate, task.status]);

  const priorityColors = {
    High: "text-rose-400 bg-rose-500/10 border-rose-500/20",
    Medium: "text-blue-400 bg-blue-500/10 border-blue-500/20",
    Low: "text-zinc-400 bg-zinc-800/80 border-zinc-700/50"
  };

  const statusIcons = {
    Todo: <Circle className="h-4 w-4 text-zinc-500 hover:text-blue-400 transition-colors" />,
    "In Progress": <Play className="h-4 w-4 text-amber-500 fill-amber-500/20" />,
    Completed: <CheckCircle2 className="h-4 w-4 text-emerald-500 fill-emerald-500/10" />
  };

  return (
    <div
      onClick={onSelect}
      className={`group relative flex flex-col justify-between rounded-xl border p-4 transition-all duration-200 cursor-pointer ${
        isSelected
          ? "border-blue-500/50 bg-blue-600/[0.02] shadow-[0_0_15px_rgba(59,130,246,0.05)]"
          : "border-zinc-800 bg-zinc-900/10 hover:border-zinc-700/80 hover:bg-zinc-900/30"
      }`}
    >
      {/* Active Sidebar highlight */}
      {isSelected && (
        <div className="absolute top-0 bottom-0 left-0 w-1 rounded-l-xl bg-blue-500" />
      )}

      <div className="space-y-3">
        {/* Header toolbar */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            {/* Status toggle trigger */}
            <button
              onClick={onToggleComplete}
              className="mt-0.5 shrink-0 hover:scale-105 active:scale-95 transition-all cursor-pointer"
              title={task.status === "Completed" ? "Mark as Incomplete" : "Mark as Completed"}
            >
              {statusIcons[task.status]}
            </button>

            {/* Title */}
            <h4
              className={`text-sm font-semibold tracking-tight leading-snug break-words transition-all ${
                task.status === "Completed"
                  ? "text-zinc-550 line-through decoration-zinc-700"
                  : isSelected
                  ? "text-zinc-50"
                  : "text-zinc-200 group-hover:text-zinc-50"
              }`}
            >
              {task.title || "Untitled task"}
            </h4>
          </div>

          {/* Quick Actions (Favorite) */}
          <button
            onClick={onToggleFavorite}
            className={`shrink-0 p-1 rounded hover:bg-zinc-800 transition-all cursor-pointer ${
              task.favorite
                ? "text-amber-400"
                : "text-zinc-550 hover:text-zinc-350 opacity-0 group-hover:opacity-100"
            } ${isSelected ? "opacity-100" : ""}`}
            title={task.favorite ? "Unfavorite" : "Favorite"}
          >
            <Star className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Snippet Description */}
        {task.description && (
          <p
            className={`text-xs leading-relaxed line-clamp-2 pl-7 ${
              task.status === "Completed" ? "text-zinc-600" : "text-zinc-400"
            }`}
          >
            {task.description}
          </p>
        )}
      </div>

      {/* Footer */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5 pl-7 pt-2 border-t border-zinc-850">
        
        {/* Date and Overdue notice */}
        <div className="flex items-center gap-1.5 text-[10px] font-mono font-medium">
          {formattedDate && (
            <div className={`flex items-center gap-1 ${isOverdue ? "text-rose-450" : "text-zinc-500"}`}>
              <Calendar className="h-3 w-3 shrink-0" />
              <span>{formattedDate}</span>
              {isOverdue && (
                <span className="flex items-center gap-0.5 text-rose-500 font-bold bg-rose-500/10 px-1 rounded uppercase text-[8px]">
                  <AlertTriangle className="h-2 w-2" /> Overdue
                </span>
              )}
            </div>
          )}
        </div>

        {/* Priority Badge & Tags */}
        <div className="flex items-center gap-2 max-w-[70%]">
          {/* Priority */}
          <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${priorityColors[task.priority]}`}>
            {task.priority}
          </span>
          
          {/* Tags */}
          {task.tags.length > 0 && (
            <div className="flex gap-1 overflow-hidden select-none">
              {task.tags.slice(0, 1).map(tag => (
                <span
                  key={tag}
                  className="text-[9px] font-semibold text-zinc-450 bg-zinc-800/40 border border-zinc-800 px-1 py-0.5 rounded"
                >
                  #{tag}
                </span>
              ))}
              {task.tags.length > 1 && (
                <span className="text-[9px] text-zinc-550 font-bold bg-zinc-900 px-1 rounded">
                  +{task.tags.length - 1}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
