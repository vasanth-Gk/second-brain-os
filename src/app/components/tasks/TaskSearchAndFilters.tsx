"use client";
import { Search, ListTodo, Circle, Play, CheckCircle2, Archive, Star, ArrowUpDown, TrendingUp, CheckSquare, AlertCircle } from "lucide-react";
import { Task, TaskFilter, TaskSort } from "../../../types/task";
import { useMemo } from "react";

interface TaskSearchAndFiltersProps {
  tasks: Task[];
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  filter: TaskFilter;
  setFilter: (filter: TaskFilter) => void;
  sort: TaskSort;
  setSort: (sort: TaskSort) => void;
  itemsCount: {
    all: number;
    todo: number;
    inProgress: number;
    completed: number;
    archived: number;
    favorites: number;
  };
}

export default function TaskSearchAndFilters({
  tasks,
  searchQuery,
  setSearchQuery,
  filter,
  setFilter,
  sort,
  setSort,
  itemsCount
}: TaskSearchAndFiltersProps) {
  const filterItems = [
    { id: "all" as TaskFilter, label: "All Active", icon: ListTodo, count: itemsCount.all },
    { id: "todo" as TaskFilter, label: "Todo", icon: Circle, count: itemsCount.todo },
    { id: "in_progress" as TaskFilter, label: "In Progress", icon: Play, count: itemsCount.inProgress },
    { id: "completed" as TaskFilter, label: "Completed", icon: CheckCircle2, count: itemsCount.completed },
    { id: "favorites" as TaskFilter, label: "Favorites", icon: Star, count: itemsCount.favorites },
    { id: "archived" as TaskFilter, label: "Archived", icon: Archive, count: itemsCount.archived }
  ];

  // Dynamic Statistics
  const stats = useMemo(() => {
    const active = tasks.filter(t => !t.archived);
    const total = active.length;
    const completed = active.filter(t => t.status === "Completed").length;
    const open = active.filter(t => t.status === "Todo" || t.status === "In Progress").length;
    const highPriority = active.filter(t => t.priority === "High" && t.status !== "Completed").length;
    const rate = total ? Math.round((completed / total) * 100) : 0;

    return { rate, open, highPriority };
  }, [tasks]);

  return (
    <div className="space-y-6 select-none">
      {/* Search */}
      <div className="relative">
        <Search className="absolute top-3 left-3 h-4 w-4 text-zinc-500" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search tasks..."
          className="w-full rounded-lg border border-zinc-800 bg-zinc-900/30 py-2.5 pr-3 pl-9 text-sm text-zinc-200 placeholder-zinc-550 outline-none transition-all duration-150 focus:border-zinc-700 focus:bg-zinc-900/60"
        />
      </div>

      {/* Categories */}
      <div className="space-y-1">
        <span className="px-3 text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
          Category Filters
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
                  <Icon className={`h-4 w-4 shrink-0 ${isSelected ? "text-blue-450" : "text-zinc-500"}`} />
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
          Sort Rules
        </span>
        <div className="mt-2 relative">
          <ArrowUpDown className="absolute top-3 left-3 h-3.5 w-3.5 text-zinc-500" />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as TaskSort)}
            className="w-full appearance-none rounded-lg border border-zinc-800 bg-zinc-900/30 py-2.5 pr-3 pl-9 text-xs text-zinc-350 outline-none transition-all duration-150 focus:border-zinc-700 focus:bg-zinc-900/60"
          >
            <option value="newest">Newest First</option>
            <option value="dueDate">Due Date (Asc)</option>
            <option value="priority">Priority (High first)</option>
            <option value="alphabetical">Alphabetical</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-zinc-900/80 pt-2" />

      {/* Quick Statistics */}
      <div className="space-y-2">
        <span className="px-3 text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
          Workspace Metrics
        </span>
        <div className="grid grid-cols-1 gap-2 mt-2">
          {/* Progress metric */}
          <div className="rounded-xl border border-zinc-900 bg-zinc-900/10 p-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-blue-400" />
              <span className="text-xs font-medium text-zinc-400">Completion</span>
            </div>
            <span className="text-xs font-bold text-zinc-200 font-mono">{stats.rate}%</span>
          </div>

          {/* Open task metrics */}
          <div className="rounded-xl border border-zinc-900 bg-zinc-900/10 p-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckSquare className="h-4 w-4 text-emerald-450" />
              <span className="text-xs font-medium text-zinc-400">Active Todos</span>
            </div>
            <span className="text-xs font-bold text-zinc-250 font-mono">{stats.open}</span>
          </div>

          {/* Urgent metrics */}
          <div className="rounded-xl border border-zinc-900 bg-zinc-900/10 p-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-rose-450" />
              <span className="text-xs font-medium text-zinc-400">Urgent Highs</span>
            </div>
            <span className="text-xs font-bold text-zinc-200 font-mono">{stats.highPriority}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
