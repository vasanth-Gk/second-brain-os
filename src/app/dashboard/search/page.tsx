"use client";
import React, { useState, useMemo } from "react";
import { searchAllWorkspaces, getWorkspaceIcon } from "../../../utils/search";
import { Search, Compass, ExternalLink, Calendar, Tag } from "lucide-react";
import Link from "next/link";
import EmptyState from "../../components/ui/EmptyState";
import { WorkspaceType } from "../../../types/shared";

export default function GlobalSearchPage() {
  const [query, setQuery] = useState("");

  const searchResults = useMemo(() => {
    return searchAllWorkspaces(query);
  }, [query]);

  // Group workspaces that have results
  const matchingWorkspaces = useMemo(() => {
    const keys = Object.keys(searchResults.results) as WorkspaceType[];
    return keys.filter(k => searchResults.results[k].length > 0);
  }, [searchResults]);

  return (
    <div className="p-6 h-[calc(100vh-56px)] flex flex-col overflow-hidden">
      {/* Title Header */}
      <div className="pb-4 shrink-0 flex items-center justify-between select-none">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600/10 text-blue-500 border border-blue-500/10">
            <Search className="h-4.5 w-4.5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-zinc-50 tracking-tight">Search</h1>
            <p className="text-xs text-zinc-550">Global queries. Crawls inbox notes, active goals, reminders, and journal entries.</p>
          </div>
        </div>
      </div>

      {/* Large Input Field */}
      <div className="shrink-0 max-w-2xl mx-auto w-full py-4 relative select-none">
        <Search className="absolute top-7 left-4 h-5 w-5 text-zinc-500" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search anything across all workspaces..."
          className="w-full rounded-xl border border-zinc-800 bg-zinc-900/25 py-3.5 pr-4 pl-12 text-sm text-zinc-200 outline-none placeholder-zinc-550 focus:border-zinc-750"
          autoFocus
        />
      </div>

      {/* Results Viewport */}
      <div className="flex-1 overflow-y-auto min-h-0 py-4 max-w-4xl mx-auto w-full">
        {query.trim() ? (
          searchResults.totalCount > 0 ? (
            <div className="space-y-6 pb-12">
              <span className="text-[10px] font-mono text-zinc-500 font-semibold uppercase tracking-wider block select-none">
                Found {searchResults.totalCount} matches across {matchingWorkspaces.length} workspaces
              </span>

              {matchingWorkspaces.map(workspace => (
                <div key={workspace} className="space-y-3">
                  {/* Category Header */}
                  <div className="flex items-center gap-2 border-b border-zinc-900 pb-2 select-none">
                    <span className="text-sm">{getWorkspaceIcon(workspace)}</span>
                    <span className="text-xs font-semibold text-zinc-350">{workspace}</span>
                  </div>

                  {/* Matching item list */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {searchResults.results[workspace].map(item => (
                      <Link
                        key={item.id}
                        href={`/dashboard/${workspace.toLowerCase()}`}
                        className="group relative rounded-xl border border-zinc-850 bg-zinc-900/10 p-4 hover:border-zinc-700/80 transition-all flex flex-col justify-between"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <h4 className="text-xs font-semibold text-zinc-200 group-hover:text-blue-400 truncate pr-4">
                              {item.title}
                            </h4>
                            <ExternalLink className="h-3 w-3 text-zinc-650 group-hover:text-blue-400 shrink-0 transition-colors" />
                          </div>
                          {item.content && (
                            <p className="text-[11px] text-zinc-450 line-clamp-2 leading-relaxed">
                              {item.content}
                            </p>
                          )}
                        </div>

                        {/* tags and date */}
                        {item.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-3.5 select-none">
                            {item.tags.map(t => (
                              <span key={t} className="inline-flex items-center gap-0.5 text-[9px] font-medium bg-zinc-950/60 text-zinc-500 px-1.5 py-0.5 rounded border border-zinc-900">
                                <Tag className="h-2 w-2" />
                                {t}
                              </span>
                            ))}
                          </div>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState icon={Compass} title="No Matches Found" description="Try modifying query keywords or check settings spelling." />
          )
        ) : (
          /* Empty/Initial state */
          <div className="flex flex-col items-center justify-center h-64 text-center select-none">
            <Compass className="h-8 w-8 text-zinc-650 mb-3" />
            <h4 className="text-sm font-semibold text-zinc-350">Unified Search Index</h4>
            <p className="mt-1.5 text-xs text-zinc-550 max-w-xs leading-relaxed">
              Start typing above to query notes, journal logs, active goals, resource bookmarks, and settings.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
