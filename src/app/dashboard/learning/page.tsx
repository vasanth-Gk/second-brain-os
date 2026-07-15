"use client";
import React, { useMemo, useState } from "react";
import { useLearning } from "../../../hooks/useLearning";
import { BookOpen, Search, Plus, Calendar, Trash2, ArrowUpDown, Clock } from "lucide-react";
import EmptyState from "../../components/ui/EmptyState";
import { LearningStatus } from "../../../types/learning";

export default function LearningPage() {
  const {
    learningItems,
    filteredLearningItems,
    selectedLearningItem,
    searchQuery,
    setSearchQuery,
    filter,
    setFilter,
    sort,
    setSort,
    selectedId,
    setSelectedId,
    isLoading,
    createLearningItem,
    updateLearningItem,
    deleteLearningItem,
    toggleFavorite,
    toggleArchive
  } = useLearning();

  // Create Form State
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [newSubject, setNewSubject] = useState("");
  const [newTopic, setNewTopic] = useState("");
  const [newRevision, setNewRevision] = useState("");
  const [newTags, setNewTags] = useState("");
  const [createError, setCreateError] = useState("");

  // Edit Panel State
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");
  const [editSubject, setEditSubject] = useState("");
  const [editTopic, setEditTopic] = useState("");
  const [editRevision, setEditRevision] = useState("");
  const [editStatus, setEditStatus] = useState<LearningStatus>("Learning");
  const [editTags, setEditTags] = useState("");

  const counts = useMemo(() => ({
    all: learningItems.filter(i => !i.archived).length,
    learning: learningItems.filter(i => i.status === "Learning" && !i.archived).length,
    reviewing: learningItems.filter(i => i.status === "Reviewing" && !i.archived).length,
    mastered: learningItems.filter(i => i.status === "Mastered" && !i.archived).length,
    favorites: learningItems.filter(i => i.favorite && !i.archived).length,
    archived: learningItems.filter(i => i.archived).length
  }), [learningItems]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      setCreateError("Title is required");
      return;
    }
    const tagsArr = newTags.split(",").map(t => t.trim()).filter(Boolean);
    createLearningItem(newTitle, newContent, newSubject, newTopic, newRevision, tagsArr);
    setNewTitle("");
    setNewContent("");
    setNewSubject("");
    setNewTopic("");
    setNewRevision("");
    setNewTags("");
    setCreateError("");
  };

  const handleStartEdit = () => {
    if (!selectedLearningItem) return;
    setEditTitle(selectedLearningItem.title);
    setEditContent(selectedLearningItem.content);
    setEditSubject(selectedLearningItem.subject);
    setEditTopic(selectedLearningItem.topic);
    setEditRevision(selectedLearningItem.revisionDate);
    setEditStatus(selectedLearningItem.status);
    setEditTags(selectedLearningItem.tags.join(", "));
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    if (!selectedLearningItem || !editTitle.trim()) return;
    updateLearningItem(selectedLearningItem.id, {
      title: editTitle.trim(),
      content: editContent.trim(),
      subject: editSubject.trim(),
      topic: editTopic.trim(),
      revisionDate: editRevision,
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
            <BookOpen className="h-4.5 w-4.5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-zinc-50 tracking-tight">Learning</h1>
            <p className="text-xs text-zinc-550">Knowledge shelf. Keep track of bookmarks, courses, and revision checks.</p>
          </div>
        </div>
      </div>

      {/* Main Grid */}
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
              placeholder="Search subjects..."
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900/30 py-2.5 pr-3 pl-9 text-sm text-zinc-200 placeholder-zinc-550 outline-none focus:border-zinc-700"
            />
          </div>

          {/* Filters */}
          <div className="space-y-1">
            <span className="px-3 text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">Categories</span>
            <div className="mt-2 space-y-0.5">
              {[
                { id: "all", label: "All Topics", count: counts.all },
                { id: "learning", label: "Learning", count: counts.learning },
                { id: "reviewing", label: "Reviewing", count: counts.reviewing },
                { id: "mastered", label: "Mastered", count: counts.mastered },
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
                <option value="revision">Revision Date</option>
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
              placeholder="Track new learning card..."
              value={newTitle}
              onChange={(e) => { setNewTitle(e.target.value); if(e.target.value) setCreateError(""); }}
              className={`w-full bg-transparent text-sm font-semibold text-zinc-100 border-b py-1 outline-none ${createError ? "border-red-500/50" : "border-zinc-800/60"}`}
            />
            {createError && <span className="text-xs text-red-400">{createError}</span>}
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Subject (e.g. History)"
                value={newSubject}
                onChange={(e) => setNewSubject(e.target.value)}
                className="bg-transparent text-xs text-zinc-300 border-b border-zinc-800 py-1 outline-none"
              />
              <input
                type="text"
                placeholder="Topic (e.g. Rome)"
                value={newTopic}
                onChange={(e) => setNewTopic(e.target.value)}
                className="bg-transparent text-xs text-zinc-300 border-b border-zinc-800 py-1 outline-none"
              />
            </div>
            <textarea
              placeholder="Write down summaries, notes, or links..."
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
                  value={newRevision}
                  onChange={(e) => setNewRevision(e.target.value)}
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
                Add Card
              </button>
            </div>
          </form>

          {/* Scroll List */}
          <div className="flex-1 overflow-y-auto pr-1">
            {isLoading ? (
              <div className="text-xs text-zinc-500">Loading topics...</div>
            ) : filteredLearningItems.length > 0 ? (
              <div className="space-y-3">
                {filteredLearningItems.map(item => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedId(item.id)}
                    className={`group relative rounded-xl border p-4 cursor-pointer transition-all ${
                      selectedId === item.id ? "border-blue-500/50 bg-blue-600/[0.02]" : "border-zinc-800 bg-zinc-900/10 hover:border-zinc-700/80"
                    }`}
                  >
                    {selectedId === item.id && <div className="absolute top-0 bottom-0 left-0 w-1 bg-blue-500 rounded-l-xl" />}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-semibold text-blue-400 uppercase">{item.subject} › {item.topic}</span>
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${
                          item.status === "Mastered" ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" : item.status === "Reviewing" ? "text-amber-400 bg-amber-500/10 border-amber-500/20" : "text-blue-400 bg-blue-500/10 border-blue-500/20"
                        }`}>{item.status}</span>
                      </div>
                      <h4 className="text-sm font-semibold text-zinc-200">{item.title}</h4>
                      {item.content && <p className="text-xs text-zinc-400 line-clamp-1">{item.content}</p>}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState icon={BookOpen} title="Shelf is Empty" description="Setup reading logs and topic checks to structure knowledge cards." />
            )}
          </div>
        </div>

        {/* Right Column: Preview & Edit Panel */}
        <div className="lg:col-span-4 h-full min-h-0">
          {selectedLearningItem ? (
            <div className="flex h-full flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/20 p-5 space-y-6">
              <div className="flex items-center justify-between border-b border-zinc-855 pb-3">
                {isEditing ? (
                  <button onClick={() => setIsEditing(false)} className="text-xs font-semibold text-zinc-450 hover:text-zinc-250 cursor-pointer">Cancel</button>
                ) : (
                  <button onClick={handleStartEdit} className="text-xs font-semibold text-zinc-350 hover:text-zinc-150 cursor-pointer">Edit Card</button>
                )}
                <div className="flex items-center gap-2">
                  <button onClick={() => toggleFavorite(selectedLearningItem.id)} className={`p-1.5 rounded-lg border border-zinc-800 text-zinc-450 hover:text-amber-400 cursor-pointer ${selectedLearningItem.favorite ? "text-amber-400 bg-amber-500/10 border-amber-500/20" : ""}`}>
                    ★
                  </button>
                  <button onClick={() => toggleArchive(selectedLearningItem.id)} className={`p-1.5 rounded-lg border border-zinc-800 text-zinc-450 hover:text-zinc-250 cursor-pointer ${selectedLearningItem.archived ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" : ""}`}>
                    📁
                  </button>
                  <button onClick={() => deleteLearningItem(selectedLearningItem.id)} className="p-1.5 rounded-lg border border-zinc-800 hover:border-red-500/30 hover:text-red-400 text-zinc-450 cursor-pointer">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Scroll Area */}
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
                        value={editSubject}
                        onChange={(e) => setEditSubject(e.target.value)}
                        className="rounded-lg border border-zinc-800 bg-zinc-900/30 px-3 py-1.5 text-xs text-zinc-250 outline-none"
                      />
                      <input
                        type="text"
                        value={editTopic}
                        onChange={(e) => setEditTopic(e.target.value)}
                        className="rounded-lg border border-zinc-800 bg-zinc-900/30 px-3 py-1.5 text-xs text-zinc-250 outline-none"
                      />
                    </div>
                    <textarea
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      rows={6}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900/30 px-3 py-2 text-xs text-zinc-350 outline-none resize-none"
                    />
                    <select
                      value={editStatus}
                      onChange={(e) => setEditStatus(e.target.value as LearningStatus)}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900/30 px-2.5 py-2 text-xs text-zinc-300 outline-none"
                    >
                      <option value="Learning">Learning</option>
                      <option value="Reviewing">Reviewing</option>
                      <option value="Mastered">Mastered</option>
                    </select>
                    <input
                      type="date"
                      value={editRevision}
                      onChange={(e) => setEditRevision(e.target.value)}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900/30 px-3 py-2 text-xs text-zinc-300 outline-none"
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
                    <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider block">Subject Context</span>
                    <div className="bg-zinc-950/40 border border-zinc-850 p-3.5 rounded-xl space-y-1">
                      <span className="text-xs text-zinc-400 font-bold block">{selectedLearningItem.subject}</span>
                      <span className="text-[10px] text-zinc-500 block">Topic: {selectedLearningItem.topic}</span>
                    </div>
                    <h3 className="text-lg font-bold text-zinc-100 tracking-tight leading-snug">{selectedLearningItem.title}</h3>
                    {selectedLearningItem.content && <p className="text-sm leading-relaxed text-zinc-300 whitespace-pre-wrap">{selectedLearningItem.content}</p>}
                  </div>
                )}
              </div>

              {/* Metadata */}
              <div className="border-t border-zinc-850 pt-4 text-[10px] font-mono text-zinc-500 space-y-1 select-none">
                <div className="flex justify-between">
                  <span>Created</span>
                  <span className="text-zinc-400">{new Date(selectedLearningItem.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Revision Review</span>
                  <span className="text-zinc-400">{selectedLearningItem.revisionDate || "No date set"}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex h-full flex-col items-center justify-center border border-zinc-800 bg-zinc-900/10 p-8 text-center rounded-2xl select-none">
              <Clock className="h-8 w-8 text-zinc-650 mb-3" />
              <h4 className="text-sm font-semibold text-zinc-350">Knowledge Card</h4>
              <p className="mt-1.5 text-xs text-zinc-550 max-w-xs leading-relaxed">Select a subject card to review revision dates, outlines, or bookmark tags.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
