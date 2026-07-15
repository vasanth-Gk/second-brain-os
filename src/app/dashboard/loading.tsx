"use client";
import React from "react";

export default function DashboardLoading() {
  return (
    <div className="p-6 h-[calc(100vh-56px)] flex flex-col overflow-hidden animate-pulse select-none">
      
      {/* Title Header Skeleton */}
      <div className="pb-4 shrink-0 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 bg-zinc-900 rounded-lg border border-zinc-850" />
          <div className="space-y-1.5">
            <div className="h-4.5 w-32 bg-zinc-900 rounded" />
            <div className="h-3 w-64 bg-zinc-900/50 rounded" />
          </div>
        </div>
      </div>

      {/* Grid Layout Skeleton matching Three-Column Workspaces */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column Skeleton: Search & Filters */}
        <div className="lg:col-span-3 flex flex-col h-full bg-zinc-950/40 rounded-2xl border border-zinc-900/60 p-4 space-y-6">
          <div className="h-9 bg-zinc-900/60 rounded-lg w-full" />
          <div className="space-y-2 pt-2">
            <div className="h-2 w-16 bg-zinc-900/40 rounded mx-3 mb-3" />
            {[1, 2, 3, 4, 5].map((n) => (
              <div key={n} className="flex justify-between items-center px-3 py-2 rounded-lg bg-zinc-900/30">
                <div className="h-3.5 w-20 bg-zinc-900/60 rounded" />
                <div className="h-3.5 w-6 bg-zinc-900/60 rounded" />
              </div>
            ))}
          </div>
        </div>

        {/* Center Column Skeleton: Creation Form & List items */}
        <div className="lg:col-span-5 flex flex-col h-full gap-4 min-h-0">
          {/* Creation Form Block */}
          <div className="rounded-2xl border border-zinc-900 bg-zinc-900/20 p-5 space-y-4 shrink-0">
            <div className="h-4.5 bg-zinc-900/50 rounded w-1/2" />
            <div className="h-3.5 bg-zinc-900/40 rounded w-full" />
            <div className="flex justify-between items-center pt-2">
              <div className="h-7 w-24 bg-zinc-900/50 rounded-lg" />
              <div className="h-7 w-16 bg-zinc-905/50 rounded-lg" />
            </div>
          </div>

          {/* List Section */}
          <div className="flex-1 space-y-3 overflow-hidden">
            {[1, 2, 3].map((n) => (
              <div key={n} className="rounded-xl border border-zinc-900 bg-zinc-900/10 p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <div className="h-4 w-1/3 bg-zinc-900/50 rounded" />
                  <div className="h-3 w-10 bg-zinc-905/50 rounded" />
                </div>
                <div className="h-3 w-5/6 bg-zinc-900/40 rounded" />
                <div className="h-2.5 w-16 bg-zinc-900/30 rounded" />
              </div>
            ))}
          </div>
        </div>

        {/* Right Column Skeleton: Preview editor panel */}
        <div className="lg:col-span-4 h-full min-h-0">
          <div className="flex h-full flex-col justify-between rounded-2xl border border-zinc-900 bg-zinc-900/10 p-5 space-y-6">
            <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
              <div className="h-4 w-12 bg-zinc-900/50 rounded" />
              <div className="flex gap-2">
                <div className="h-6.5 w-6.5 bg-zinc-900/50 rounded" />
                <div className="h-6.5 w-6.5 bg-zinc-900/50 rounded" />
                <div className="h-6.5 w-6.5 bg-zinc-900/50 rounded" />
              </div>
            </div>
            <div className="flex-1 space-y-4 pt-2">
              <div className="h-5 w-3/4 bg-zinc-900/50 rounded" />
              <div className="space-y-2">
                <div className="h-3 w-full bg-zinc-900/40 rounded" />
                <div className="h-3 w-full bg-zinc-900/40 rounded" />
                <div className="h-3 w-4/5 bg-zinc-900/40 rounded" />
              </div>
            </div>
            <div className="border-t border-zinc-900 pt-4 space-y-2">
              <div className="flex justify-between">
                <div className="h-3 w-12 bg-zinc-900/40 rounded" />
                <div className="h-3 w-24 bg-zinc-905/45 rounded" />
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
