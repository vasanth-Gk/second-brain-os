"use client";
import React, { useMemo } from "react";
import { useTasks } from "../../../hooks/useTasks";
import TaskSearchAndFilters from "../../components/tasks/TaskSearchAndFilters";
import TaskCreateForm from "../../components/tasks/TaskCreateForm";
import TaskItemCard from "../../components/tasks/TaskItemCard";
import TaskPreviewPanel from "../../components/tasks/TaskPreviewPanel";
import { ListTodo, Search } from "lucide-react";

export default function TasksPage() {
  const {
    tasks,
    filteredTasks,
    selectedTask,
    searchQuery,
    setSearchQuery,
    filter,
    setFilter,
    sort,
    setSort,
    selectedId,
    setSelectedId,
    isLoading,
    createTask,
    updateTask,
    deleteTask,
    duplicateTask,
    toggleComplete,
    toggleFavorite,
    toggleArchive
  } = useTasks();

  // Compute counts dynamically
  const itemsCount = useMemo(() => {
    return {
      all: tasks.filter(t => !t.archived).length,
      todo: tasks.filter(t => t.status === "Todo" && !t.archived).length,
      inProgress: tasks.filter(t => t.status === "In Progress" && !t.archived).length,
      completed: tasks.filter(t => t.status === "Completed" && !t.archived).length,
      archived: tasks.filter(t => t.archived).length,
      favorites: tasks.filter(t => t.favorite && !t.archived).length
    };
  }, [tasks]);

  return (
    <div className="p-6 h-[calc(100vh-56px)] flex flex-col overflow-hidden">
      {/* Title Header */}
      <div className="pb-4 shrink-0 flex items-center justify-between select-none">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600/10 text-blue-500 border border-blue-500/10">
            <ListTodo className="h-4.5 w-4.5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-zinc-50 tracking-tight">Tasks</h1>
            <p className="text-xs text-zinc-550">Action planner. Organize your active schedule, check-logs, and projects.</p>
          </div>
        </div>
      </div>

      {/* Workspace Grid Layout */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column - Filters and Search */}
        <div className="lg:col-span-3 flex flex-col h-full bg-zinc-950/40 rounded-2xl border border-zinc-900/60 p-4 overflow-y-auto">
          <TaskSearchAndFilters
            tasks={tasks}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            filter={filter}
            setFilter={setFilter}
            sort={sort}
            setSort={setSort}
            itemsCount={itemsCount}
          />
        </div>

        {/* Center Column - Creation Form and Items List */}
        <div className="lg:col-span-5 flex flex-col h-full gap-4 min-h-0">
          
          {/* Create Form */}
          <div className="shrink-0">
            <TaskCreateForm onCreate={createTask} />
          </div>

          {/* List Section */}
          <div className="flex-1 overflow-y-auto pr-1">
            {isLoading ? (
              /* Loading Skeletons */
              <div className="space-y-3 animate-pulse">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="rounded-xl border border-zinc-900 bg-zinc-900/20 p-4 space-y-3">
                    <div className="flex justify-between items-center">
                      <div className="h-4 w-1/3 bg-zinc-800 rounded" />
                      <div className="h-3 w-8 bg-zinc-800 rounded" />
                    </div>
                    <div className="h-3 w-3/4 bg-zinc-800 rounded" />
                    <div className="h-2 w-12 bg-zinc-800 rounded" />
                  </div>
                ))}
              </div>
            ) : filteredTasks.length > 0 ? (
              /* Items list */
              <div className="space-y-3 pb-6">
                {filteredTasks.map((taskItem) => (
                  <TaskItemCard
                    key={taskItem.id}
                    task={taskItem}
                    isSelected={taskItem.id === selectedId}
                    onSelect={() => setSelectedId(taskItem.id)}
                    onToggleComplete={(e) => {
                      e.stopPropagation();
                      toggleComplete(taskItem.id);
                    }}
                    onToggleFavorite={(e) => {
                      e.stopPropagation();
                      toggleFavorite(taskItem.id);
                    }}
                  />
                ))}
              </div>
            ) : (
              /* Empty State */
              <div className="flex flex-col items-center justify-center border border-dashed border-zinc-800 bg-zinc-900/5 rounded-2xl py-12 px-6 text-center select-none">
                {searchQuery.trim() ? (
                  <>
                    <Search className="h-7 w-7 text-zinc-600 mb-2" />
                    <h4 className="text-xs font-semibold text-zinc-400">No matching tasks</h4>
                    <p className="mt-1 text-[11px] text-zinc-550 max-w-xs leading-relaxed">
                      No tasks matched your query "{searchQuery}". Try modifying your active sorting or search keywords.
                    </p>
                  </>
                ) : (
                  <>
                    <ListTodo className="h-7 w-7 text-zinc-600 mb-2" />
                    <h4 className="text-xs font-semibold text-zinc-400">
                      {filter === "all"
                        ? "Checklist is empty"
                        : filter === "todo"
                        ? "No tasks in Todo"
                        : filter === "in_progress"
                        ? "No tasks In Progress"
                        : filter === "completed"
                        ? "No tasks completed"
                        : filter === "favorites"
                        ? "No favorite tasks"
                        : "Archive is empty"}
                    </h4>
                    <p className="mt-1 text-[11px] text-zinc-550 max-w-xs leading-relaxed">
                      {filter === "all"
                        ? "Start organizing your day by creating a task card using the checklist form above."
                        : filter === "todo"
                        ? "All scheduled tasks have been started or completed. Good work!"
                        : filter === "in_progress"
                        ? "No active work items running. Toggle items status to begin progress cycles."
                        : filter === "completed"
                        ? "Task items you finish checking off will compile here."
                        : filter === "favorites"
                        ? "Star important task priorities to isolate key objectives."
                        : "Task items you archive sit here. Restore them to active state when required."}
                    </p>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Selected Preview Panel */}
        <div className="lg:col-span-4 h-full min-h-0">
          <TaskPreviewPanel
            task={selectedTask}
            onUpdate={updateTask}
            onDelete={deleteTask}
            onDuplicate={duplicateTask}
            onToggleFavorite={toggleFavorite}
            onToggleArchive={toggleArchive}
          />
        </div>

      </div>
    </div>
  );
}
