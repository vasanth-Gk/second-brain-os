"use client";
import React, { useMemo, useState } from "react";
import { useJournal } from "../../../hooks/useJournal";
import { Book, Search, Plus, Trash2, ArrowUpDown, Clock } from "lucide-react";
import EmptyState from "../../components/ui/EmptyState";
import { JournalMood, MOOD_EMOJIS } from "../../../types/journal";

export default function JournalPage() {
  const {
    entries,
    filteredEntries,
    selectedEntry,
    searchQuery,
    setSearchQuery,
    filter,
    setFilter,
    sort,
    setSort,
    selectedId,
    setSelectedId,
    isLoading,
    createEntry,
    updateEntry,
    deleteEntry,
    toggleFavorite,
    toggleArchive
  } = useJournal();

  // Create Form State
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [newMood, setNewMood] = useState<JournalMood>("Neutral");
  const [newGratitude, setNewGratitude] = useState("");
  const [newReflection, setNewReflection] = useState("");
  const [newTags, setNewTags] = useState("");
  const [createError, setCreateError] = useState("");

  // Edit Panel State
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");
  const [editMood, setEditMood] = useState<JournalMood>("Neutral");
  const [editGratitude, setEditGratitude] = useState("");
  const [editReflection, setEditReflection] = useState("");
  const [editTags, setEditTags] = useState("");

  const counts = useMemo(() => ({
    all: entries.filter(e => !e.archived).length,
    favorites: entries.filter(e => e.favorite && !e.archived).length,
    archived: entries.filter(e => e.archived).length
  }), [entries]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    // Default title is Date if empty
    const finalTitle = newTitle.trim() || `Journal Entry: ${new Date().toLocaleDateString()}`;
    createEntry(finalTitle, newContent, newMood, newGratitude, newReflection, newTags.split(",").map(t => t.trim()).filter(Boolean));
    setNewTitle("");
    setNewContent("");
    setNewMood("Neutral");
    setNewGratitude("");
    setNewReflection("");
    setNewTags("");
    setCreateError("");
  };

  const handleStartEdit = () => {
    if (!selectedEntry) return;
    setEditTitle(selectedEntry.title);
    setEditContent(selectedEntry.content);
    setEditMood(selectedEntry.mood);
    setEditGratitude(selectedEntry.gratitude);
    setEditReflection(selectedEntry.reflection);
    setEditTags(selectedEntry.tags.join(", "));
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    if (!selectedEntry || !editTitle.trim()) return;
    updateEntry(selectedEntry.id, {
      title: editTitle.trim(),
      content: editContent.trim(),
      mood: editMood,
      gratitude: editGratitude.trim(),
      reflection: editReflection.trim(),
      tags: editTags.split(",").map(t => t.trim()).filter(Boolean)
    });
    setIsEditing(false);
  };

  const moodOptions: JournalMood[] = ["Happy", "Calm", "Neutral", "Tired", "Stressed", "Anxious"];

  return (
    <div className="p-6 h-[calc(100vh-56px)] flex flex-col overflow-hidden">
      {/* Title Header */}
      <div className="pb-4 shrink-0 flex items-center justify-between select-none">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600/10 text-blue-500 border border-blue-500/10">
            <Book className="h-4.5 w-4.5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-zinc-50 tracking-tight">Journal</h1>
            <p className="text-xs text-zinc-550">Reflections diary. Track mood indicators, log gratitude points, and write summaries.</p>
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
              placeholder="Search entries..."
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900/30 py-2.5 pr-3 pl-9 text-sm text-zinc-200 outline-none"
            />
          </div>

          <div className="space-y-1">
            <span className="px-3 text-[10px] font-semibold tracking-wider text-zinc-555 uppercase">Filters</span>
            <div className="mt-2 space-y-0.5">
              {[
                { id: "all", label: "All Logs", count: counts.all },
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
            <span className="px-3 text-[10px] font-semibold tracking-wider text-zinc-555 uppercase">Sorting</span>
            <div className="mt-2 relative">
              <ArrowUpDown className="absolute top-3 left-3 h-3.5 w-3.5 text-zinc-500" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as any)}
                className="w-full appearance-none rounded-lg border border-zinc-800 bg-zinc-900/30 py-2.5 pr-3 pl-9 text-xs text-zinc-350 outline-none"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>
          </div>
        </div>

        {/* Center: List & Create */}
        <div className="lg:col-span-5 flex flex-col h-full gap-4 min-h-0">
          <form onSubmit={handleCreate} className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-5 space-y-4 shrink-0">
            <input
              type="text"
              placeholder="Title (defaults to date)..."
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="w-full bg-transparent text-sm font-semibold text-zinc-100 border-b border-zinc-800/60 py-1 outline-none"
            />
            
            {/* Mood options selector */}
            <div className="flex flex-wrap items-center gap-1 bg-zinc-950/40 border border-zinc-850 p-2 rounded-xl text-xs justify-between select-none">
              <span className="text-zinc-500 font-semibold pl-1">Mood today:</span>
              <div className="flex gap-1">
                {moodOptions.map(opt => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setNewMood(opt)}
                    className={`px-2 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                      newMood === opt ? "bg-zinc-800 text-zinc-100 border border-zinc-700/50" : "text-zinc-500 hover:text-zinc-400"
                    }`}
                    title={opt}
                  >
                    <span>{MOOD_EMOJIS[opt]}</span>
                  </button>
                ))}
              </div>
            </div>

            <input
              type="text"
              placeholder="Gratitude: I am grateful for..."
              value={newGratitude}
              onChange={(e) => setNewGratitude(e.target.value)}
              className="w-full bg-transparent text-xs text-zinc-300 border-b border-zinc-800 py-1 outline-none"
            />

            <input
              type="text"
              placeholder="Reflection: One lesson from today..."
              value={newReflection}
              onChange={(e) => setNewReflection(e.target.value)}
              className="w-full bg-transparent text-xs text-zinc-300 border-b border-zinc-800 py-1 outline-none"
            />

            <textarea
              placeholder="Write raw thoughts or detailed notes..."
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
                Write Journal
              </button>
            </div>
          </form>

          {/* List Scroll */}
          <div className="flex-1 overflow-y-auto pr-1">
            {isLoading ? (
              <div className="text-xs text-zinc-550">Loading entries...</div>
            ) : filteredEntries.length > 0 ? (
              <div className="space-y-3">
                {filteredEntries.map(entry => (
                  <div
                    key={entry.id}
                    onClick={() => setSelectedId(entry.id)}
                    className={`group relative rounded-xl border p-4 cursor-pointer transition-all ${
                      selectedId === entry.id ? "border-blue-500/50 bg-blue-600/[0.02]" : "border-zinc-800 bg-zinc-900/10 hover:border-zinc-700/80"
                    }`}
                  >
                    {selectedId === entry.id && <div className="absolute top-0 bottom-0 left-0 w-1 bg-blue-500 rounded-l-xl" />}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono text-zinc-500 font-semibold">{new Date(entry.createdAt).toLocaleDateString()}</span>
                        <span className="text-xs" title={entry.mood}>{MOOD_EMOJIS[entry.mood]}</span>
                      </div>
                      <h4 className="text-sm font-semibold text-zinc-200 truncate">{entry.title}</h4>
                      {entry.gratitude && <p className="text-xs text-zinc-400 line-clamp-1 italic">“{entry.gratitude}”</p>}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState icon={Book} title="No Journal Entry" description="Document routine trends, gratitude prompts, and daily lessons." />
            )}
          </div>
        </div>

        {/* Right Column: Preview */}
        <div className="lg:col-span-4 h-full min-h-0">
          {selectedEntry ? (
            <div className="flex h-full flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/20 p-5 space-y-6">
              <div className="flex items-center justify-between border-b border-zinc-855 pb-3">
                {isEditing ? (
                  <button onClick={() => setIsEditing(false)} className="text-xs font-semibold text-zinc-450 hover:text-zinc-250 cursor-pointer">Cancel</button>
                ) : (
                  <button onClick={handleStartEdit} className="text-xs font-semibold text-zinc-350 hover:text-zinc-150 cursor-pointer">Edit Log</button>
                )}
                <div className="flex items-center gap-2">
                  <button onClick={() => toggleFavorite(selectedEntry.id)} className={`p-1.5 rounded-lg border border-zinc-800 text-zinc-450 hover:text-amber-400 cursor-pointer ${selectedEntry.favorite ? "text-amber-400 bg-amber-500/10 border-amber-500/20" : ""}`}>
                    ★
                  </button>
                  <button onClick={() => toggleArchive(selectedEntry.id)} className={`p-1.5 rounded-lg border border-zinc-800 text-zinc-450 hover:text-zinc-250 cursor-pointer ${selectedEntry.archived ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" : ""}`}>
                    📁
                  </button>
                  <button onClick={() => deleteEntry(selectedEntry.id)} className="p-1.5 rounded-lg border border-zinc-800 hover:border-red-500/30 hover:text-red-400 text-zinc-450 cursor-pointer">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Scroll area */}
              <div className="flex-1 overflow-y-auto space-y-4">
                {isEditing ? (
                  <div className="space-y-4">
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900/30 px-3 py-2 text-sm text-zinc-200 outline-none"
                    />
                    
                    {/* Mood select inside edit */}
                    <div className="flex flex-wrap items-center gap-1 bg-zinc-950/40 border border-zinc-850 p-2 rounded-xl text-xs justify-between">
                      <span className="text-zinc-500 font-semibold pl-1">Mood:</span>
                      <div className="flex gap-1">
                        {moodOptions.map(opt => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setEditMood(opt)}
                            className={`px-2 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                              editMood === opt ? "bg-zinc-800 text-zinc-100 border border-zinc-700/50" : "text-zinc-500 hover:text-zinc-400"
                            }`}
                          >
                            <span>{MOOD_EMOJIS[opt]}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <input
                      type="text"
                      value={editGratitude}
                      onChange={(e) => setEditGratitude(e.target.value)}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900/30 px-3 py-2 text-xs text-zinc-300 outline-none"
                      placeholder="Gratitude points..."
                    />

                    <input
                      type="text"
                      value={editReflection}
                      onChange={(e) => setEditReflection(e.target.value)}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900/30 px-3 py-2 text-xs text-zinc-300 outline-none"
                      placeholder="Lessons or reflections..."
                    />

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
                      Save Entries
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between select-none">
                      <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider block">Mood Context</span>
                      <span className="text-sm font-semibold bg-zinc-950/40 border border-zinc-850 px-3 py-1 rounded-xl text-zinc-300 flex items-center gap-1.5">
                        <span>{MOOD_EMOJIS[selectedEntry.mood]}</span>
                        <span className="text-xs">{selectedEntry.mood}</span>
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-zinc-100 tracking-tight leading-snug">{selectedEntry.title}</h3>

                    {/* Gratitude & Reflections */}
                    {selectedEntry.gratitude && (
                      <div className="bg-zinc-950/40 border border-zinc-850 p-3.5 rounded-xl space-y-1">
                        <span className="text-[9px] font-semibold text-zinc-550 uppercase block select-none">Grateful For</span>
                        <span className="text-xs italic text-zinc-200">“{selectedEntry.gratitude}”</span>
                      </div>
                    )}

                    {selectedEntry.reflection && (
                      <div className="bg-zinc-950/40 border border-zinc-850 p-3.5 rounded-xl space-y-1">
                        <span className="text-[9px] font-semibold text-zinc-550 uppercase block select-none">Daily Lesson</span>
                        <span className="text-xs text-zinc-300">{selectedEntry.reflection}</span>
                      </div>
                    )}

                    {selectedEntry.content && (
                      <div className="border-t border-zinc-850 pt-4">
                        <span className="text-[9px] font-semibold text-zinc-550 uppercase block select-none mb-2">Logs Notes</span>
                        <p className="text-sm leading-relaxed text-zinc-300 whitespace-pre-wrap">{selectedEntry.content}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Metadata */}
              <div className="border-t border-zinc-850 pt-4 text-[10px] font-mono text-zinc-500 space-y-1 select-none">
                <div className="flex justify-between">
                  <span>Captured</span>
                  <span className="text-zinc-400">{new Date(selectedEntry.createdAt).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Last Updated</span>
                  <span className="text-zinc-400">{new Date(selectedEntry.updatedAt).toLocaleString()}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex h-full flex-col items-center justify-center border border-zinc-800 bg-zinc-900/10 p-8 text-center rounded-2xl select-none">
              <Clock className="h-8 w-8 text-zinc-650 mb-3" />
              <h4 className="text-sm font-semibold text-zinc-350">Journal Details</h4>
              <p className="mt-1.5 text-xs text-zinc-550 max-w-xs leading-relaxed">Select a daily log entry to review mood trackers, reflections, or notes.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
