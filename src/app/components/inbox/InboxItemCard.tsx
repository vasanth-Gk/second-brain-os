"use client";
import React, { useState, useEffect } from "react";
import { Pin, Star, Archive } from "lucide-react";
import { BrainItem } from "../../../types/inbox";

interface InboxItemCardProps {
  item: BrainItem;
  isSelected: boolean;
  onSelect: () => void;
  onTogglePin: (e: React.MouseEvent) => void;
  onToggleFavorite: (e: React.MouseEvent) => void;
}

export default function InboxItemCard({
  item,
  isSelected,
  onSelect,
  onTogglePin,
  onToggleFavorite
}: InboxItemCardProps) {
  const [formattedDate, setFormattedDate] = useState("");

  useEffect(() => {
    const date = new Date(item.createdAt);
    setFormattedDate(
      date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
      })
    );
  }, [item.createdAt]);

  return (
    <div
      onClick={onSelect}
      className={`group relative flex flex-col justify-between rounded-xl border p-4 transition-all duration-200 cursor-pointer ${
        isSelected
          ? "border-blue-500/50 bg-blue-600/[0.02] shadow-[0_0_15px_rgba(59,130,246,0.05)]"
          : "border-zinc-800 bg-zinc-900/10 hover:border-zinc-700/80 hover:bg-zinc-900/30"
      }`}
    >
      {/* Selection Left Bar Indicator */}
      {isSelected && (
        <div className="absolute top-0 bottom-0 left-0 w-1 rounded-l-xl bg-blue-500" />
      )}

      <div className="space-y-2">
        {/* Header (Title and Status badges) */}
        <div className="flex items-start justify-between gap-3">
          <h4
            className={`text-sm font-semibold tracking-tight transition-colors line-clamp-1 ${
              isSelected ? "text-zinc-50" : "text-zinc-200 group-hover:text-zinc-50"
            }`}
          >
            {item.title || "Untitled capture"}
          </h4>

          {/* Quick Actions (Always visible if active, otherwise visible on card hover) */}
          <div
            className={`flex items-center gap-1.5 shrink-0 transition-opacity duration-150 ${
              isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
            }`}
          >
            <button
              onClick={onTogglePin}
              className={`p-1 rounded hover:bg-zinc-800 transition-colors ${
                item.pinned ? "text-blue-400" : "text-zinc-500 hover:text-zinc-350"
              }`}
              title={item.pinned ? "Unpin Item" : "Pin Item"}
            >
              <Pin className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={onToggleFavorite}
              className={`p-1 rounded hover:bg-zinc-800 transition-colors ${
                item.favorite ? "text-amber-400" : "text-zinc-500 hover:text-zinc-350"
              }`}
              title={item.favorite ? "Unfavorite" : "Favorite"}
            >
              <Star className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Content Snippet */}
        {item.content && (
          <p className="text-xs leading-relaxed text-zinc-400 line-clamp-2">
            {item.content}
          </p>
        )}
      </div>

      {/* Footer (Date & Tags) */}
      <div className="mt-4 flex items-center justify-between gap-3 pt-2 border-t border-zinc-850">
        <span className="text-[10px] font-mono text-zinc-500 font-medium">
          {formattedDate}
        </span>

        {/* Tags badges */}
        {item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 max-w-[65%] overflow-hidden justify-end">
            {item.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="text-[9px] font-medium text-zinc-400 bg-zinc-800/60 border border-zinc-800 px-1.5 py-0.5 rounded-md"
              >
                #{tag}
              </span>
            ))}
            {item.tags.length > 2 && (
              <span className="text-[9px] font-medium text-zinc-500 bg-zinc-800/30 px-1 py-0.5 rounded">
                +{item.tags.length - 2}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
