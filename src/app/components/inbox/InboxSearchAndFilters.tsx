"use client";
import { Search, Inbox, Pin, Star, Archive, ArrowUpDown } from "lucide-react";
import { InboxFilter, InboxSort } from "../../../types/inbox";

interface InboxSearchAndFiltersProps {
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  filter: InboxFilter;
  setFilter: (filter: InboxFilter) => void;
  sort: InboxSort;
  setSort: (sort: InboxSort) => void;
  itemsCount: {
    all: number;
    pinned: number;
    favorites: number;
    archived: number;
  };
}

export default function InboxSearchAndFilters({
  searchQuery,
  setSearchQuery,
  filter,
  setFilter,
  sort,
  setSort,
  itemsCount
}: InboxSearchAndFiltersProps) {
  const filterItems = [
    { id: "all" as InboxFilter, label: "All Items", icon: Inbox, count: itemsCount.all },
    { id: "pinned" as InboxFilter, label: "Pinned", icon: Pin, count: itemsCount.pinned },
    { id: "favorites" as InboxFilter, label: "Favorites", icon: Star, count: itemsCount.favorites },
    { id: "archived" as InboxFilter, label: "Archived", icon: Archive, count: itemsCount.archived }
  ];

  return (
    <div className="space-y-6">
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute top-3 left-3 h-4 w-4 text-zinc-500" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search items..."
          className="w-full rounded-lg border border-zinc-800 bg-zinc-900/30 py-2.5 pr-3 pl-9 text-sm text-zinc-200 placeholder-zinc-550 outline-none transition-all duration-150 focus:border-zinc-700 focus:bg-zinc-900/60"
        />
      </div>

      {/* Filters List */}
      <div className="space-y-1">
        <span className="px-3 text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
          Filters
        </span>
        <div className="mt-2 space-y-0.5">
          {filterItems.map((item) => {
            const Icon = item.icon;
            const isSelected = filter === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setFilter(item.id)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition-all duration-150 ${
                  isSelected
                    ? "bg-zinc-900 text-zinc-100 font-medium border border-zinc-800"
                    : "text-zinc-400 hover:bg-zinc-900/40 hover:text-zinc-250 border border-transparent"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`h-4 w-4 ${isSelected ? "text-blue-450" : "text-zinc-500"}`} />
                  <span>{item.label}</span>
                </div>
                <span className="text-[10px] font-mono text-zinc-500 bg-zinc-950/50 border border-zinc-900 px-1.5 py-0.5 rounded">
                  {item.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sorting */}
      <div className="space-y-1">
        <span className="px-3 text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
          Sorting
        </span>
        <div className="mt-2 relative">
          <ArrowUpDown className="absolute top-3 left-3 h-3.5 w-3.5 text-zinc-500" />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as InboxSort)}
            className="w-full appearance-none rounded-lg border border-zinc-800 bg-zinc-900/30 py-2.5 pr-3 pl-9 text-xs text-zinc-300 outline-none transition-all duration-150 focus:border-zinc-700 focus:bg-zinc-900/60"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="alphabetical">Alphabetical</option>
            <option value="updated">Last Updated</option>
          </select>
        </div>
      </div>
    </div>
  );
}
