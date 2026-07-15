"use client";
import React, { useMemo, useState } from "react";
import { useResources } from "../../../hooks/useResources";
import { Bookmark, Search, Plus, Trash2, ArrowUpDown, Clock, ExternalLink, Link as LinkIcon, FileText, GitBranch, Video, BookOpen, FileCode } from "lucide-react";
import EmptyState from "../../components/ui/EmptyState";
import { ResourceType } from "../../../types/resources";

export default function ResourcesPage() {
  const {
    resources,
    filteredResources,
    selectedResource,
    searchQuery,
    setSearchQuery,
    filter,
    setFilter,
    sort,
    setSort,
    selectedId,
    setSelectedId,
    isLoading,
    createResource,
    updateResource,
    deleteResource,
    toggleFavorite,
    toggleArchive
  } = useResources();

  // Create Form State
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [newType, setNewType] = useState<ResourceType>("Website");
  const [newUrl, setNewUrl] = useState("");
  const [newTags, setNewTags] = useState("");
  const [createError, setCreateError] = useState("");

  // Edit Panel State
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");
  const [editType, setEditType] = useState<ResourceType>("Website");
  const [editUrl, setEditUrl] = useState("");
  const [editTags, setEditTags] = useState("");

  const counts = useMemo(() => ({
    all: resources.filter(r => !r.archived).length,
    pdfs: resources.filter(r => r.type === "PDF" && !r.archived).length,
    websites: resources.filter(r => r.type === "Website" && !r.archived).length,
    github: resources.filter(r => r.type === "GitHub" && !r.archived).length,
    youtube: resources.filter(r => r.type === "YouTube" && !r.archived).length,
    books: resources.filter(r => r.type === "Book" && !r.archived).length,
    articles: resources.filter(r => r.type === "Article" && !r.archived).length,
    favorites: resources.filter(r => r.favorite && !r.archived).length,
    archived: resources.filter(r => r.archived).length
  }), [resources]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      setCreateError("Resource title is required");
      return;
    }
    createResource(newTitle, newContent, newType, newUrl, newTags.split(",").map(t => t.trim()).filter(Boolean));
    setNewTitle("");
    setNewContent("");
    setNewUrl("");
    setNewTags("");
    setCreateError("");
  };

  const handleStartEdit = () => {
    if (!selectedResource) return;
    setEditTitle(selectedResource.title);
    setEditContent(selectedResource.content);
    setEditType(selectedResource.type);
    setEditUrl(selectedResource.url);
    setEditTags(selectedResource.tags.join(", "));
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    if (!selectedResource || !editTitle.trim()) return;
    updateResource(selectedResource.id, {
      title: editTitle.trim(),
      content: editContent.trim(),
      type: editType,
      url: editUrl.trim(),
      tags: editTags.split(",").map(t => t.trim()).filter(Boolean)
    });
    setIsEditing(false);
  };

  const typeIcons: Record<ResourceType, any> = {
    PDF: FileText,
    Website: LinkIcon,
    GitHub: GitBranch,
    YouTube: Video,
    Book: BookOpen,
    Article: FileCode,
    Reference: Bookmark,
    Other: Bookmark
  };

  const typeColors: Record<ResourceType, string> = {
    PDF: "text-red-400 bg-red-500/5",
    Website: "text-blue-400 bg-blue-500/5",
    GitHub: "text-purple-400 bg-purple-500/5",
    YouTube: "text-rose-455 bg-rose-500/5",
    Book: "text-amber-400 bg-amber-500/5",
    Article: "text-emerald-400 bg-emerald-500/5",
    Reference: "text-cyan-400 bg-cyan-500/5",
    Other: "text-zinc-400 bg-zinc-800"
  };

  return (
    <div className="p-6 h-[calc(100vh-56px)] flex flex-col overflow-hidden">
      {/* Title Header */}
      <div className="pb-4 shrink-0 flex items-center justify-between select-none">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600/10 text-blue-500 border border-blue-500/10">
            <Bookmark className="h-4.5 w-4.5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-zinc-50 tracking-tight">Resources</h1>
            <p className="text-xs text-zinc-550">Reference library. Store URLs, YouTube clips, GitHub repositories, and documents.</p>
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
              placeholder="Search library..."
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900/30 py-2.5 pr-3 pl-9 text-sm text-zinc-200 outline-none"
            />
          </div>

          <div className="space-y-1">
            <span className="px-3 text-[10px] font-semibold tracking-wider text-zinc-555 uppercase">Filters</span>
            <div className="mt-2 space-y-0.5">
              {[
                { id: "all", label: "All Resources", count: counts.all },
                { id: "pdfs", label: "PDF Documents", count: counts.pdfs },
                { id: "websites", label: "Websites", count: counts.websites },
                { id: "github", label: "GitHub Repos", count: counts.github },
                { id: "youtube", label: "YouTube Videos", count: counts.youtube },
                { id: "books", label: "Books", count: counts.books },
                { id: "articles", label: "Articles", count: counts.articles },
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
                <option value="alphabetical">Alphabetical</option>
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
              placeholder="Add reference title..."
              value={newTitle}
              onChange={(e) => { setNewTitle(e.target.value); if(e.target.value) setCreateError(""); }}
              className={`w-full bg-transparent text-sm font-semibold text-zinc-100 border-b py-1 outline-none ${createError ? "border-red-500/50" : "border-zinc-800/60"}`}
            />
            {createError && <span className="text-xs text-red-400">{createError}</span>}
            <div className="grid grid-cols-2 gap-4">
              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value as ResourceType)}
                className="rounded-lg border border-zinc-800 bg-zinc-900/30 px-2 py-1 text-xs text-zinc-300 outline-none cursor-pointer"
              >
                <option value="Website">Website Link</option>
                <option value="PDF">PDF File</option>
                <option value="GitHub">GitHub Repo</option>
                <option value="YouTube">YouTube Clip</option>
                <option value="Book">Book Reference</option>
                <option value="Article">Article Bookmark</option>
                <option value="Reference">Other Reference</option>
              </select>
              <input
                type="text"
                placeholder="URL (e.g. https://...)"
                value={newUrl}
                onChange={(e) => setNewUrl(e.target.value)}
                className="bg-transparent text-xs text-zinc-350 border-b border-zinc-800 py-1 outline-none"
              />
            </div>
            <textarea
              placeholder="Notes, outlines, summaries, or metadata tags..."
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
                Log Resource
              </button>
            </div>
          </form>

          {/* List Scroll */}
          <div className="flex-1 overflow-y-auto pr-1">
            {isLoading ? (
              <div className="text-xs text-zinc-550">Loading links...</div>
            ) : filteredResources.length > 0 ? (
              <div className="space-y-3">
                {filteredResources.map(res => {
                  const Icon = typeIcons[res.type] || Bookmark;
                  return (
                    <div
                      key={res.id}
                      onClick={() => setSelectedId(res.id)}
                      className={`group relative rounded-xl border p-4 cursor-pointer transition-all ${
                        selectedId === res.id ? "border-blue-500/50 bg-blue-600/[0.02]" : "border-zinc-800 bg-zinc-900/10 hover:border-zinc-700/80"
                      }`}
                    >
                      {selectedId === res.id && <div className="absolute top-0 bottom-0 left-0 w-1 bg-blue-500 rounded-l-xl" />}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className={`inline-flex items-center gap-1 text-[9px] font-bold px-2 py-0.5 rounded border border-zinc-850 ${typeColors[res.type]}`}>
                            <Icon className="h-2.5 w-2.5" />
                            {res.type}
                          </span>
                        </div>
                        <h4 className="text-sm font-semibold text-zinc-200 truncate">{res.title}</h4>
                        {res.url && <span className="text-[10px] text-zinc-500 font-mono block truncate">{res.url}</span>}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <EmptyState icon={Bookmark} title="No Resources Logged" description="Store reference bookmarks, YouTube outlines, or repository pathways." />
            )}
          </div>
        </div>

        {/* Right Column: Preview */}
        <div className="lg:col-span-4 h-full min-h-0">
          {selectedResource ? (
            <div className="flex h-full flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/20 p-5 space-y-6">
              <div className="flex items-center justify-between border-b border-zinc-855 pb-3">
                {isEditing ? (
                  <button onClick={() => setIsEditing(false)} className="text-xs font-semibold text-zinc-450 hover:text-zinc-250 cursor-pointer">Cancel</button>
                ) : (
                  <button onClick={handleStartEdit} className="text-xs font-semibold text-zinc-355 hover:text-zinc-150 cursor-pointer">Edit Resource</button>
                )}
                <div className="flex items-center gap-2">
                  <button onClick={() => toggleFavorite(selectedResource.id)} className={`p-1.5 rounded-lg border border-zinc-800 text-zinc-450 hover:text-amber-400 cursor-pointer ${selectedResource.favorite ? "text-amber-400 bg-amber-500/10 border-amber-500/20" : ""}`}>
                    ★
                  </button>
                  <button onClick={() => toggleArchive(selectedResource.id)} className={`p-1.5 rounded-lg border border-zinc-800 text-zinc-450 hover:text-zinc-250 cursor-pointer ${selectedResource.archived ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" : ""}`}>
                    📁
                  </button>
                  <button onClick={() => deleteResource(selectedResource.id)} className="p-1.5 rounded-lg border border-zinc-800 hover:border-red-500/30 hover:text-red-400 text-zinc-450 cursor-pointer">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Scroll area */}
              <div className="flex-1 overflow-y-auto space-y-4 select-none">
                {isEditing ? (
                  <div className="space-y-4">
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900/30 px-3 py-2 text-sm text-zinc-200 outline-none"
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <select
                        value={editType}
                        onChange={(e) => setEditType(e.target.value as ResourceType)}
                        className="rounded-lg border border-zinc-800 bg-zinc-900/30 px-2 py-1.5 text-xs text-zinc-300 outline-none"
                      >
                        <option value="Website">Website</option>
                        <option value="PDF">PDF</option>
                        <option value="GitHub">GitHub</option>
                        <option value="YouTube">YouTube</option>
                        <option value="Book">Book</option>
                        <option value="Article">Article</option>
                        <option value="Reference">Reference</option>
                      </select>
                      <input
                        type="text"
                        value={editUrl}
                        onChange={(e) => setEditUrl(e.target.value)}
                        className="rounded-lg border border-zinc-800 bg-zinc-900/30 px-3 py-1.5 text-xs text-zinc-300 outline-none"
                        placeholder="https://..."
                      />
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
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900/30 px-3 py-2 text-xs text-zinc-350 outline-none"
                    />
                    <button onClick={handleSaveEdit} className="bg-blue-600 text-white font-semibold text-xs px-4 py-2 rounded-lg cursor-pointer">
                      Save Resource
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider block">Source Details</span>
                    
                    {/* URL link element */}
                    {selectedResource.url && (
                      <a
                        href={selectedResource.url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between gap-3 bg-zinc-950/40 border border-zinc-850 hover:border-zinc-700/60 p-3.5 rounded-xl text-xs text-zinc-250 cursor-pointer"
                      >
                        <span className="truncate font-mono font-medium text-zinc-300">{selectedResource.url}</span>
                        <ExternalLink className="h-4 w-4 shrink-0 text-blue-400" />
                      </a>
                    )}

                    <h3 className="text-lg font-bold text-zinc-100 tracking-tight leading-snug">{selectedResource.title}</h3>
                    {selectedResource.content && <p className="text-sm leading-relaxed text-zinc-300 whitespace-pre-wrap">{selectedResource.content}</p>}
                  </div>
                )}
              </div>

              {/* Metadata */}
              <div className="border-t border-zinc-850 pt-4 text-[10px] font-mono text-zinc-500 space-y-1 select-none">
                <div className="flex justify-between">
                  <span>Logged Date</span>
                  <span className="text-zinc-400">{new Date(selectedResource.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Type classification</span>
                  <span className="text-zinc-400">{selectedResource.type}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex h-full flex-col items-center justify-center border border-zinc-800 bg-zinc-900/10 p-8 text-center rounded-2xl select-none">
              <Clock className="h-8 w-8 text-zinc-650 mb-3" />
              <h4 className="text-sm font-semibold text-zinc-350">Reference Details</h4>
              <p className="mt-1.5 text-xs text-zinc-550 max-w-xs leading-relaxed">Select a logged bookmark to view source links, tags, or add summaries.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
