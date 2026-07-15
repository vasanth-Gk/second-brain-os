"use client";
import React, { useState } from "react";
import { Plus, Tag, Loader2 } from "lucide-react";

interface InboxCreateFormProps {
  onCreate: (title: string, content: string, tags: string[]) => void;
}

export default function InboxCreateForm({ onCreate }: InboxCreateFormProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!title.trim()) {
      setError("Title is required");
      return;
    }

    setIsSubmitting(true);

    // Simulate clean, fast loading state (500ms) representing writing to disk/indexing
    setTimeout(() => {
      const parsedTags = tagInput
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);

      onCreate(title, content, parsedTags);
      setTitle("");
      setContent("");
      setTagInput("");
      setIsSubmitting(false);
    }, 500);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-5 space-y-4"
    >
      <div className="flex flex-col gap-1">
        <label htmlFor="inbox-title" className="sr-only">
          Title
        </label>
        <input
          id="inbox-title"
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (e.target.value.trim()) setError("");
          }}
          disabled={isSubmitting}
          placeholder="Capture a quick thought or title..."
          className={`w-full bg-transparent text-base font-semibold text-zinc-100 placeholder-zinc-500 outline-none border-b py-1 transition-all ${
            error ? "border-red-500/50 focus:border-red-500" : "border-zinc-800/60 focus:border-zinc-700"
          }`}
        />
        {error && <span className="text-xs text-red-400 font-medium">{error}</span>}
      </div>

      <div className="flex flex-col">
        <label htmlFor="inbox-content" className="sr-only">
          Content
        </label>
        <textarea
          id="inbox-content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          disabled={isSubmitting}
          placeholder="Add details, notes, links, or outlines..."
          rows={3}
          className="w-full bg-transparent text-sm text-zinc-350 placeholder-zinc-550 outline-none resize-none"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-zinc-800/40">
        {/* Tag Input */}
        <div className="flex items-center gap-2 text-zinc-500 w-full sm:w-auto max-w-xs">
          <Tag className="h-3.5 w-3.5 shrink-0" />
          <label htmlFor="inbox-tags" className="sr-only">
            Tags
          </label>
          <input
            id="inbox-tags"
            type="text"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            disabled={isSubmitting}
            placeholder="tags (comma separated)..."
            className="bg-transparent text-xs text-zinc-400 placeholder-zinc-600 outline-none w-full"
          />
        </div>

        {/* Action Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto flex items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-600/90 active:scale-95 transition-all disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              <span>Indexing...</span>
            </>
          ) : (
            <>
              <Plus className="h-3.5 w-3.5" />
              <span>Capture to Inbox</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
