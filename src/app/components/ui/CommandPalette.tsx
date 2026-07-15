"use client";
import React, { useState, useEffect, useRef, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Search, Sparkles, Folder, Target, CheckSquare, Bell, Lightbulb, Library, Book, Settings, ArrowRight } from "lucide-react";
import { useToast } from "../../../hooks/useToast";
import { loadItems, saveItems } from "../../../utils/storage";

interface CommandItem {
  id: string;
  title: string;
  subtitle: string;
  icon: any;
  action: () => void;
}

export default function CommandPalette() {
  const router = useRouter();
  const { addToast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeStep, setActiveStep] = useState<"list" | "add_task" | "add_goal" | "add_idea">("list");
  const [quickTitle, setQuickTitle] = useState("");
  
  const paletteRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Global key listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
        setActiveStep("list");
        setQuery("");
        setQuickTitle("");
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Autofocus input when open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [isOpen, activeStep]);

  // Click outside to close
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (paletteRef.current && !paletteRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const navigateTo = (path: string) => {
    router.push(path);
    setIsOpen(false);
  };

  const handleQuickAdd = (type: "task" | "goal" | "idea") => {
    if (!quickTitle.trim()) return;

    try {
      const id = crypto.randomUUID();
      const createdAt = new Date().toISOString();
      const updatedAt = new Date().toISOString();

      if (type === "task") {
        const tasks = loadItems("second_brain_tasks");
        const newTask = {
          id,
          title: quickTitle.trim(),
          description: "Quick added task.",
          priority: "Medium",
          status: "Todo",
          dueDate: "",
          createdAt,
          updatedAt,
          tags: ["quick-add"],
          favorite: false,
          archived: false
        };
        saveItems("second_brain_tasks", [newTask, ...tasks]);
        addToast(`Task "${quickTitle}" created!`, "success");
      } else if (type === "goal") {
        const goals = loadItems("second_brain_goals");
        const newGoal = {
          id,
          title: quickTitle.trim(),
          content: "Quick added goal.",
          tags: ["quick-add"],
          createdAt,
          updatedAt,
          favorite: false,
          archived: false,
          status: "In Progress",
          targetDate: "",
          milestones: []
        };
        saveItems("second_brain_goals", [newGoal, ...goals]);
        addToast(`Goal "${quickTitle}" created!`, "success");
      } else if (type === "idea") {
        const ideas = loadItems("second_brain_ideas");
        const newIdea = {
          id,
          title: quickTitle.trim(),
          content: "Quick added idea.",
          tags: ["quick-add"],
          createdAt,
          updatedAt,
          favorite: false,
          archived: false,
          category: "Quick",
          priority: "Medium",
          pinned: false,
          votes: 0
        };
        saveItems("second_brain_ideas", [newIdea, ...ideas]);
        addToast(`Idea "${quickTitle}" created!`, "success");
      }

      setIsOpen(false);
      // Optional reload to refresh states if on current page
      setTimeout(() => window.location.reload(), 300);
    } catch (e) {
      addToast("Failed to run quick add.", "error");
    }
  };

  const commands: CommandItem[] = [
    { id: "nav_inbox", title: "Go to Brain Inbox", subtitle: "Navigation", icon: Library, action: () => navigateTo("/dashboard/inbox") },
    { id: "nav_tasks", title: "Go to Tasks", subtitle: "Navigation", icon: CheckSquare, action: () => navigateTo("/dashboard/tasks") },
    { id: "nav_goals", title: "Go to Goals", subtitle: "Navigation", icon: Target, action: () => navigateTo("/dashboard/goals") },
    { id: "nav_projects", title: "Go to Projects", subtitle: "Navigation", icon: Folder, action: () => navigateTo("/dashboard/projects") },
    { id: "nav_ideas", title: "Go to Ideas", subtitle: "Navigation", icon: Lightbulb, action: () => navigateTo("/dashboard/ideas") },
    { id: "nav_settings", title: "Go to Settings", subtitle: "Navigation", icon: Settings, action: () => navigateTo("/dashboard/settings") },
    { id: "add_task_trigger", title: "Quick Add Task...", subtitle: "Universal Add", icon: CheckSquare, action: () => { setActiveStep("add_task"); setQuickTitle(""); } },
    { id: "add_goal_trigger", title: "Quick Add Goal...", subtitle: "Universal Add", icon: Target, action: () => { setActiveStep("add_goal"); setQuickTitle(""); } },
    { id: "add_idea_trigger", title: "Quick Add Idea...", subtitle: "Universal Add", icon: Lightbulb, action: () => { setActiveStep("add_idea"); setQuickTitle(""); } }
  ];

  const filteredCommands = useMemo(() => {
    if (!query) return commands;
    const q = query.toLowerCase();
    return commands.filter(c => c.title.toLowerCase().includes(q) || c.subtitle.toLowerCase().includes(q));
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm animate-fade-in">
      <div
        ref={paletteRef}
        className="w-full max-w-lg rounded-2xl border border-zinc-800 bg-zinc-900 shadow-2xl overflow-hidden flex flex-col max-h-[420px]"
      >
        {activeStep === "list" ? (
          <>
            {/* Search Input */}
            <div className="flex items-center border-b border-zinc-850 px-4 py-3">
              <Search className="h-4 w-4 text-zinc-500 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search action..."
                className="flex-1 bg-transparent px-3 text-xs text-zinc-200 outline-none placeholder-zinc-550"
              />
              <span className="text-[9px] text-zinc-550 font-mono border border-zinc-800 px-1.5 py-0.5 rounded">ESC</span>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto p-2 space-y-0.5">
              {filteredCommands.map((cmd) => {
                const Icon = cmd.icon;
                return (
                  <button
                    key={cmd.id}
                    onClick={cmd.action}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left hover:bg-zinc-850 group transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="h-4 w-4 text-zinc-500 group-hover:text-blue-400" />
                      <div>
                        <span className="text-xs font-medium text-zinc-300 group-hover:text-zinc-100">{cmd.title}</span>
                        <span className="text-[9px] text-zinc-500 block">{cmd.subtitle}</span>
                      </div>
                    </div>
                    <ArrowRight className="h-3 w-3 text-zinc-650 group-hover:text-blue-400 transition-all opacity-0 group-hover:opacity-100" />
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          /* Quick Add Step */
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleQuickAdd(activeStep === "add_task" ? "task" : activeStep === "add_goal" ? "goal" : "idea");
            }}
            className="p-5 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-zinc-850 pb-2 select-none">
              <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                {activeStep === "add_task" ? "Quick Add Task" : activeStep === "add_goal" ? "Quick Add Goal" : "Quick Add Idea"}
              </span>
              <button
                type="button"
                onClick={() => setActiveStep("list")}
                className="text-[10px] text-zinc-500 hover:text-zinc-350 cursor-pointer"
              >
                ← Back
              </button>
            </div>
            <input
              ref={inputRef}
              type="text"
              value={quickTitle}
              onChange={(e) => setQuickTitle(e.target.value)}
              placeholder="Enter title and press Enter..."
              className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2.5 text-xs text-zinc-200 outline-none focus:border-zinc-700"
              autoFocus
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-lg border border-zinc-800 px-3 py-1.5 text-xs text-zinc-450 hover:bg-zinc-850 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-600/90 text-white font-semibold text-xs px-3.5 py-1.5 rounded-lg cursor-pointer"
              >
                Create
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
