"use client";
import React, { useMemo, useState } from "react";
import { useIdeas } from "../../../hooks/useIdeas";
import { Lightbulb, Search, Plus, Trash2, ArrowUpDown, Clock, Pin, ThumbsUp } from "lucide-react";
import EmptyState from "../../components/ui/EmptyState";
import { IdeaPriority } from "../../../types/ideas";

export default function IdeasPage() {
  const {
    ideas,
    filteredIdeas,
    selectedIdea,
    searchQuery,
    setSearchQuery,
    filter,
    setFilter,
    sort,
    setSort,
    selectedId,
    setSelectedId,
    isLoading,
    createIdea,
    updateIdea,
    deleteIdea,
    toggleFavorite,
    toggleArchive,
    togglePin,
    incrementVote,
    decrementVote
  } = useIdeas();

  // Create Form State
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [newPriority, setNewPriority] = useState<IdeaPriority>("Medium");
  const [newTags, setNewTags] = useState("");
  const [createError, setCreateError] = useState("");

  // Edit Panel State
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");
  const [editCategory, setEditCategory] = useState("");
  const [editPriority, setEditPriority] = useState<IdeaPriority>("Medium");
  const [editTags, setEditTags] = useState("");

  const counts = useMemo(() => ({
    all: ideas.filter(i => !i.archived).length,
    pinned: ideas.filter(i => i.pinned && !i.archived).length,
    favorites: ideas.filter(i => i.favorite && !i.archived).length,
    archived: ideas.filter(i => i.archived).length
  }), [ideas]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      setCreateError("Idea title is required");
      return;
    }
    createIdea(newTitle, newContent, newCategory, newPriority, newTags.split(",").map(t => t.trim()).filter(Boolean));
    setNewTitle("");
    setNewContent("");
    setNewCategory("");
    setNewPriority("Medium");
    setNewTags("");
    setCreateError("");
  };

  const handleStartEdit = () => {
    if (!selectedIdea) return;
    setEditTitle(selectedIdea.title);
    setEditContent(selectedIdea.content);
    setEditCategory(selectedIdea.category);
    setEditPriority(selectedIdea.priority);
    setEditTags(selectedIdea.tags.join(", "));
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    if (!selectedIdea || !editTitle.trim()) return;
    updateIdea(selectedIdea.id, {
      title: editTitle.trim(),
      content: editContent.trim(),
      category: editCategory.trim(),
      priority: editPriority,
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
            <Lightbulb className="h-4.5 w-4.5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-zinc-50 tracking-tight">Ideas</h1>
            <p className="text-xs text-zinc-550">Idea ledger. Log creative sparks, brainstorm drafts, and backburner concepts.</p>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Panel */}
        <div className="lg:col-span-3 flex flex-col h-full bg-zinc-950/40 rounded-2xl border border-zinc-900/60 p-4 space-y-6 overflow-y-auto">
          <div className="relative">
            <Search className="absolute top-3 left-3 h-4 w-4 text-zinc-550" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search ideas..."
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900/30 py-2.5 pr-3 pl-9 text-sm text-zinc-200 outline-none"
            />
          </div>

          <div className="space-y-1">
            <span className="px-3 text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">Categories</span>
            <div className="mt-2 space-y-0.5">
              {[
                { id: "all", label: "All Sparks", count: counts.all },
                { id: "pinned", label: "Pinned", count: counts.pinned },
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
                <option value="votes">Upvote Counts</option>
                <option value="alphabetical">Alphabetical</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>
          </div>
        </div>

        {/* Center Panel */}
        <div className="lg:col-span-5 flex flex-col h-full gap-4 min-h-0">
          <form onSubmit={handleCreate} className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-5 space-y-4 shrink-0">
            <input
              type="text"
              placeholder="Capture a spark..."
              value={newTitle}
              onChange={(e) => { setNewTitle(e.target.value); if(e.target.value) setCreateError(""); }}
              className={`w-full bg-transparent text-sm font-semibold text-zinc-100 border-b py-1 outline-none ${createError ? "border-red-500/50" : "border-zinc-800/60"}`}
            />
            {createError && <span className="text-xs text-red-400">{createError}</span>}
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Category (e.g. App spark)"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="bg-transparent text-xs text-zinc-350 border-b border-zinc-800 py-1 outline-none"
              />
              <div className="flex items-center gap-1.5 bg-zinc-950/40 border border-zinc-850 px-2 py-0.5 rounded-lg text-xs justify-center">
                {["Low", "Medium", "High"].map(opt => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setNewPriority(opt as IdeaPriority)}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-semibold transition-all ${
                      newPriority === opt ? "bg-zinc-800 text-zinc-200" : "text-zinc-500 hover:text-zinc-400"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
            <textarea
              placeholder="Draft descriptions, logic thoughts, or sketches..."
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
                Track Idea
              </button>
            </div>
          </form>

          {/* List Scroll */}
          <div className="flex-1 overflow-y-auto pr-1">
            {isLoading ? (
              <div className="text-xs text-zinc-500">Loading ideas...</div>
            ) : filteredIdeas.length > 0 ? (
              <div className="space-y-3">
                {filteredIdeas.map(idea => (
                  <div
                    key={idea.id}
                    onClick={() => setSelectedId(idea.id)}
                    className={`group relative rounded-xl border p-4 cursor-pointer transition-all ${
                      selectedId === idea.id ? "border-blue-500/50 bg-blue-600/[0.02]" : "border-zinc-800 bg-zinc-900/10 hover:border-zinc-700/80"
                    }`}
                  >
                    {selectedId === idea.id && <div className="absolute top-0 bottom-0 left-0 w-1 bg-blue-500 rounded-l-xl" />}
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-2 min-w-0">
                        <div className="flex items-center gap-2 select-none">
                          <span className="text-[10px] font-semibold text-zinc-450 bg-zinc-850 px-2 py-0.5 rounded-md">{idea.category}</span>
                          <span className={`text-[9px] font-bold border rounded px-1.5 py-0.5 ${
                            idea.priority === "High" ? "text-rose-400 bg-rose-500/10 border-rose-500/20" : idea.priority === "Medium" ? "text-blue-400 bg-blue-500/10 border-blue-500/20" : "text-zinc-400 bg-zinc-800/80 border-zinc-700/50"
                          }`}>{idea.priority}</span>
                        </div>
                        <h4 className="text-sm font-semibold text-zinc-200 truncate">{idea.title}</h4>
                        {idea.content && <p className="text-xs text-zinc-400 line-clamp-1">{idea.content}</p>}
                      </div>
                      
                      {/* Voting Badge */}
                      <div className="flex flex-col items-center shrink-0 gap-1 bg-zinc-950/40 border border-zinc-850 p-1.5 rounded-lg select-none">
                        <button
                          onClick={(e) => { e.stopPropagation(); incrementVote(idea.id); }}
                          className="text-zinc-550 hover:text-blue-400 transition-colors cursor-pointer"
                        >
                          ▲
                        </button>
                        <span className="text-xs font-mono font-bold text-zinc-300">{idea.votes}</span>
                        <button
                          onClick={(e) => { e.stopPropagation(); decrementVote(idea.id); }}
                          className="text-zinc-555 hover:text-rose-450 transition-colors cursor-pointer"
                        >
                          ▼
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState icon={Lightbulb} title="No Sparks Drafted" description="Setup creative drafts or business concepts for future priority voting." />
            )}
          </div>
        </div>

        {/* Right Column: Preview */}
        <div className="lg:col-span-4 h-full min-h-0">
          {selectedIdea ? (
            <div className="flex h-full flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/20 p-5 space-y-6">
              <div className="flex items-center justify-between border-b border-zinc-855 pb-3">
                {isEditing ? (
                  <button onClick={() => setIsEditing(false)} className="text-xs font-semibold text-zinc-450 hover:text-zinc-250 cursor-pointer">Cancel</button>
                ) : (
                  <button onClick={handleStartEdit} className="text-xs font-semibold text-zinc-350 hover:text-zinc-150 cursor-pointer">Edit Idea</button>
                )}
                <div className="flex items-center gap-2">
                  <button onClick={() => togglePin(selectedIdea.id)} className={`p-1.5 rounded-lg border border-zinc-800 text-zinc-450 hover:text-blue-400 cursor-pointer ${selectedIdea.pinned ? "text-blue-400 bg-blue-500/10 border-blue-500/20" : ""}`}>
                    <Pin className="h-3.5 w-3.5" />
                  </button>
                  <button onClick={() => toggleFavorite(selectedIdea.id)} className={`p-1.5 rounded-lg border border-zinc-800 text-zinc-450 hover:text-amber-400 cursor-pointer ${selectedIdea.favorite ? "text-amber-400 bg-amber-500/10 border-amber-500/20" : ""}`}>
                    ★
                  </button>
                  <button onClick={() => toggleArchive(selectedIdea.id)} className={`p-1.5 rounded-lg border border-zinc-800 text-zinc-450 hover:text-zinc-250 cursor-pointer ${selectedIdea.archived ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" : ""}`}>
                    📁
                  </button>
                  <button onClick={() => deleteIdea(selectedIdea.id)} className="p-1.5 rounded-lg border border-zinc-800 hover:border-red-500/30 hover:text-red-400 text-zinc-450 cursor-pointer">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Scroll Pane */}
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
                        type="text"
                        value={editCategory}
                        onChange={(e) => setEditCategory(e.target.value)}
                        className="rounded-lg border border-zinc-800 bg-zinc-900/30 px-3 py-1.5 text-xs text-zinc-250 outline-none"
                      />
                      <select
                        value={editPriority}
                        onChange={(e) => setEditPriority(e.target.value as IdeaPriority)}
                        className="rounded-lg border border-zinc-800 bg-zinc-900/30 px-2.5 py-1.5 text-xs text-zinc-300 outline-none"
                      >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                      </select>
                    </div>
                    <textarea
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      rows={6}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900/30 px-3 py-2 text-xs text-zinc-350 outline-none resize-none"
                    />
                    <input
                      type="text"
                      value={editTags}
                      onChange={(e) => setEditTags(e.target.value)}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900/30 px-3 py-2 text-xs text-zinc-300 outline-none"
                    />
                    <button onClick={handleSaveEdit} className="bg-blue-600 text-white font-semibold text-xs px-4 py-2 rounded-lg cursor-pointer">
                      Save Changes
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4 select-none">
                    <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider block">Idea Context</span>
                    <div className="bg-zinc-950/40 border border-zinc-850 p-3 rounded-xl flex items-center justify-between">
                      <span className="text-xs text-zinc-400 font-bold">{selectedIdea.category}</span>
                      <span className="text-xs font-semibold text-zinc-400 flex items-center gap-1">
                        <ThumbsUp className="h-3 w-3 text-blue-400" />
                        Votes: {selectedIdea.votes}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-zinc-100 tracking-tight leading-snug">{selectedIdea.title}</h3>
                    {selectedIdea.content && <p className="text-sm leading-relaxed text-zinc-305 whitespace-pre-wrap">{selectedIdea.content}</p>}
                  </div>
                )}
              </div>

              {/* Metadata */}
              <div className="border-t border-zinc-850 pt-4 text-[10px] font-mono text-zinc-500 space-y-1 select-none">
                <div className="flex justify-between">
                  <span>Logged Date</span>
                  <span className="text-zinc-400">{new Date(selectedIdea.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Last Updated</span>
                  <span className="text-zinc-400">{new Date(selectedIdea.updatedAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex h-full flex-col items-center justify-center border border-zinc-800 bg-zinc-900/10 p-8 text-center rounded-2xl select-none">
              <Clock className="h-8 w-8 text-zinc-650 mb-3" />
              <h4 className="text-sm font-semibold text-zinc-350">Idea Details</h4>
              <p className="mt-1.5 text-xs text-zinc-550 max-w-xs leading-relaxed">Select an idea card to upvote concepts, pins, or edit descriptions.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
