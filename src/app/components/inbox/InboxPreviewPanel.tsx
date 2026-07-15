"use client";
import React, { useState, useEffect } from "react";
import { Pin, Star, Archive, ArchiveRestore, Trash2, Edit3, X, Save, Clock, Tag, ArrowRightLeft } from "lucide-react";
import { BrainItem } from "../../../types/inbox";

interface InboxPreviewPanelProps {
  item: BrainItem | null;
  onUpdate: (id: string, updates: Partial<Omit<BrainItem, "id" | "createdAt">>) => void;
  onDelete: (id: string) => void;
  onTogglePin: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onToggleArchive: (id: string) => void;
  onProcess: () => void;
}

export default function InboxPreviewPanel({
  item,
  onUpdate,
  onDelete,
  onTogglePin,
  onToggleFavorite,
  onToggleArchive,
  onProcess
}: InboxPreviewPanelProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");
  const [editTags, setEditTags] = useState("");
  const [validationError, setValidationError] = useState("");

  // Sync state with selected item when it changes or when entering edit mode
  useEffect(() => {
    if (item) {
      setEditTitle(item.title);
      setEditContent(item.content);
      setEditTags(item.tags.join(", "));
      setIsEditing(false);
      setValidationError("");
    }
  }, [item]);

  if (!item) {
    return (
      <div className="flex h-full flex-col items-center justify-center border border-zinc-800 bg-zinc-900/10 p-8 text-center rounded-2xl select-none">
        <Clock className="h-8 w-8 text-zinc-600 mb-3" />
        <h4 className="text-sm font-semibold text-zinc-350">Item Details</h4>
        <p className="mt-1.5 text-xs text-zinc-550 max-w-xs leading-relaxed">
          Select an item from the center pane to view full content, assign categorization metadata, or edit properties.
        </p>
      </div>
    );
  }

  const handleSave = () => {
    if (!editTitle.trim()) {
      setValidationError("Title is required");
      return;
    }

    const parsedTags = editTags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);

    onUpdate(item.id, {
      title: editTitle.trim(),
      content: editContent.trim(),
      tags: parsedTags
    });

    setIsEditing(false);
    setValidationError("");
  };

  const handleCancel = () => {
    setEditTitle(item.title);
    setEditContent(item.content);
    setEditTags(item.tags.join(", "));
    setIsEditing(false);
    setValidationError("");
  };

  const formattedCreated = new Date(item.createdAt).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });

  const formattedUpdated = new Date(item.updatedAt).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/20 p-5 space-y-6">
      
      {/* Top Toolbar */}
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-zinc-850 select-none">
        <div className="flex items-center gap-2">
          {/* Edit / Close toggle */}
          {isEditing ? (
            <button
              onClick={handleCancel}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-zinc-800 bg-zinc-950 text-xs font-semibold text-zinc-400 hover:text-zinc-200 transition-all cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
              <span>Cancel</span>
            </button>
          ) : (
            <>
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-zinc-800 bg-zinc-950 text-xs font-semibold text-zinc-300 hover:border-zinc-700 hover:text-zinc-100 transition-all cursor-pointer"
              >
                <Edit3 className="h-3.5 w-3.5" />
                <span>Edit</span>
              </button>
              <button
                onClick={onProcess}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-blue-500/20 bg-blue-600/10 text-xs font-semibold text-blue-400 hover:bg-blue-600 hover:text-white transition-all cursor-pointer"
                title="Migrate to another workspace"
              >
                <ArrowRightLeft className="h-3.5 w-3.5" />
                <span>Process</span>
              </button>
            </>
          )}
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => onTogglePin(item.id)}
            className={`p-2 rounded-lg border transition-all cursor-pointer ${
              item.pinned
                ? "border-blue-500/20 bg-blue-600/10 text-blue-400"
                : "border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900 text-zinc-450 hover:text-zinc-200"
            }`}
            title={item.pinned ? "Unpin from top" : "Pin to top"}
          >
            <Pin className="h-4 w-4" />
          </button>
          <button
            onClick={() => onToggleFavorite(item.id)}
            className={`p-2 rounded-lg border transition-all cursor-pointer ${
              item.favorite
                ? "border-amber-500/20 bg-amber-600/10 text-amber-400"
                : "border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900 text-zinc-450 hover:text-zinc-200"
            }`}
            title={item.favorite ? "Remove from Favorites" : "Add to Favorites"}
          >
            <Star className="h-4 w-4" />
          </button>
          <button
            onClick={() => onToggleArchive(item.id)}
            className={`p-2 rounded-lg border transition-all cursor-pointer ${
              item.archived
                ? "border-emerald-500/20 bg-emerald-600/10 text-emerald-400"
                : "border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900 text-zinc-450 hover:text-zinc-200"
            }`}
            title={item.archived ? "Restore to Inbox" : "Archive Item"}
          >
            {item.archived ? <ArchiveRestore className="h-4 w-4" /> : <Archive className="h-4 w-4" />}
          </button>
          <div className="h-6 w-px bg-zinc-850 mx-1" />
          <button
            onClick={() => onDelete(item.id)}
            className="p-2 rounded-lg border border-zinc-800 hover:border-red-500/40 hover:bg-red-950/20 text-zinc-450 hover:text-red-400 transition-all cursor-pointer"
            title="Delete Permanently"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto pr-1 space-y-4">
        {isEditing ? (
          <div className="space-y-4">
            {/* Title field */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="edit-title" className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">
                Title
              </label>
              <input
                id="edit-title"
                type="text"
                value={editTitle}
                onChange={(e) => {
                  setEditTitle(e.target.value);
                  if (e.target.value.trim()) setValidationError("");
                }}
                className={`w-full rounded-lg border bg-zinc-900/30 px-3 py-2 text-sm text-zinc-200 outline-none transition-all ${
                  validationError ? "border-red-500/50 focus:border-red-500" : "border-zinc-800 focus:border-zinc-750"
                }`}
                placeholder="Item title..."
              />
              {validationError && (
                <span className="text-xs text-red-400 font-medium">{validationError}</span>
              )}
            </div>

            {/* Content field */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="edit-content" className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">
                Content Details
              </label>
              <textarea
                id="edit-content"
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                rows={8}
                className="w-full rounded-lg border border-zinc-800 bg-zinc-900/30 px-3 py-2 text-sm text-zinc-300 outline-none resize-none focus:border-zinc-750"
                placeholder="Details, drafts, outlines..."
              />
            </div>

            {/* Tags field */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="edit-tags" className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider flex items-center gap-1">
                <Tag className="h-3 w-3" /> Tags
              </label>
              <input
                id="edit-tags"
                type="text"
                value={editTags}
                onChange={(e) => setEditTags(e.target.value)}
                className="w-full rounded-lg border border-zinc-800 bg-zinc-900/30 px-3 py-2 text-sm text-zinc-300 outline-none focus:border-zinc-750"
                placeholder="Comma separated: work, coding, finance"
              />
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={handleSave}
                className="flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-600/90 transition-all cursor-pointer"
              >
                <Save className="h-3.5 w-3.5" />
                <span>Save Changes</span>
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
            {/* Display Mode */}
            <div className="space-y-1">
              <h2 className="text-xl font-bold tracking-tight text-zinc-50 leading-snug break-words">
                {item.title || "Untitled Capture"}
              </h2>
              {item.archived && (
                <span className="inline-flex items-center gap-1 rounded bg-emerald-950/40 border border-emerald-900/30 text-[9px] font-semibold text-emerald-450 px-1.5 py-0.5">
                  Archived
                </span>
              )}
            </div>

            {/* Display Tags */}
            {item.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-medium text-zinc-450 bg-zinc-900 border border-zinc-850 px-2 py-0.5 rounded-md"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Display Content Details */}
            {item.content ? (
              <div className="pt-2 text-sm leading-relaxed text-zinc-305 whitespace-pre-wrap break-words">
                {item.content}
              </div>
            ) : (
              <div className="pt-4 text-xs italic text-zinc-600 select-none">
                No note body captured. Click Edit above to add details.
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer Timestamps */}
      <div className="pt-4 border-t border-zinc-850 text-[10px] font-mono text-zinc-550 space-y-1 select-none">
        <div className="flex justify-between">
          <span>Captured</span>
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
