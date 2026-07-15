"use client";
import React, { useState, useEffect } from "react";
import { Settings, Save, Download, Upload, Shield, Sun, Moon, Info, Trash2 } from "lucide-react";
import { useToast } from "../../../hooks/useToast";
import Dialog from "../../components/ui/Dialog";

const STORAGE_KEYS = [
  "second_brain_inbox_items",
  "second_brain_tasks",
  "second_brain_goals",
  "second_brain_learning",
  "second_brain_projects",
  "second_brain_ideas",
  "second_brain_resources",
  "second_brain_journal",
  "second_brain_reminders"
];

export default function SettingsPage() {
  const { addToast } = useToast();
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [userName, setUserName] = useState("Vasanth");
  const [defaultPriority, setDefaultPriority] = useState("Medium");
  const [isResetOpen, setIsResetOpen] = useState(false);

  // Load preferences
  useEffect(() => {
    try {
      const storedTheme = localStorage.getItem("sb_pref_theme") || "dark";
      setTheme(storedTheme as any);
      setUserName(localStorage.getItem("sb_pref_username") || "Vasanth");
      setDefaultPriority(localStorage.getItem("sb_pref_priority") || "Medium");

      // Apply initial theme class to HTML element
      if (storedTheme === "light") {
        document.documentElement.classList.add("light");
      } else {
        document.documentElement.classList.remove("light");
      }
    } catch(e) {}
  }, []);

  const handleSavePreferences = () => {
    try {
      localStorage.setItem("sb_pref_theme", theme);
      localStorage.setItem("sb_pref_username", userName);
      localStorage.setItem("sb_pref_priority", defaultPriority);

      if (theme === "light") {
        document.documentElement.classList.add("light");
      } else {
        document.documentElement.classList.remove("light");
      }

      addToast("Preferences saved successfully!", "success");
    } catch (e) {
      addToast("Failed to save preferences.", "error");
    }
  };

  const handleExport = () => {
    try {
      const exportData: Record<string, any> = {};
      STORAGE_KEYS.forEach(key => {
        const item = localStorage.getItem(key);
        exportData[key] = item ? JSON.parse(item) : [];
      });

      const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `second-brain-backup-${new Date().toISOString().split("T")[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      addToast("Backup file downloaded successfully!", "success");
    } catch (e) {
      addToast("Failed to export database.", "error");
    }
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target?.result as string);
        STORAGE_KEYS.forEach(key => {
          if (imported[key] && Array.isArray(imported[key])) {
            localStorage.setItem(key, JSON.stringify(imported[key]));
          }
        });
        addToast("Database restored! Reloading workspace...", "success");
        setTimeout(() => window.location.reload(), 1500);
      } catch (e) {
        addToast("Invalid JSON backup structure.", "error");
      }
    };
    reader.readAsText(file);
  };

  const handleResetDatabase = () => {
    try {
      STORAGE_KEYS.forEach(key => localStorage.removeItem(key));
      addToast("All database keys deleted! Resetting page...", "success");
      setIsResetOpen(false);
      setTimeout(() => window.location.reload(), 1500);
    } catch (e) {
      addToast("Failed to delete database.", "error");
    }
  };

  return (
    <div className="p-6 h-[calc(100vh-56px)] flex flex-col overflow-hidden select-none">
      {/* Title Header */}
      <div className="pb-4 shrink-0 flex items-center justify-between select-none border-b border-zinc-900/60">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600/10 text-blue-500 border border-blue-500/10">
            <Settings className="h-4.5 w-4.5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-zinc-50 tracking-tight">Settings</h1>
            <p className="text-xs text-zinc-550">Workspace configurations. Control backup logs, theme choices, and application details.</p>
          </div>
        </div>
      </div>

      {/* Settings Options Scroll */}
      <div className="flex-1 overflow-y-auto pr-1 py-6 max-w-4xl space-y-8">
        
        {/* User Preferences */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-zinc-250 flex items-center gap-2">
            <span>👤 User Preferences</span>
          </h3>
          <div className="bg-zinc-900/15 border border-zinc-800 rounded-2xl p-5 space-y-4">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <span className="text-xs font-semibold text-zinc-400">User Display Name</span>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full rounded-lg border border-zinc-805 bg-zinc-950 px-3 py-2 text-xs text-zinc-350 outline-none"
                />
              </div>
              <div className="space-y-2">
                <span className="text-xs font-semibold text-zinc-400">Default Priority Level</span>
                <select
                  value={defaultPriority}
                  onChange={(e) => setDefaultPriority(e.target.value)}
                  className="w-full rounded-lg border border-zinc-805 bg-zinc-950 px-2.5 py-2 text-xs text-zinc-350 outline-none cursor-pointer"
                >
                  <option value="Low">Low Priority</option>
                  <option value="Medium">Medium Priority</option>
                  <option value="High">High Priority</option>
                </select>
              </div>
            </div>
            <button
              onClick={handleSavePreferences}
              className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-600/90 text-white font-semibold text-xs px-4 py-2 rounded-lg cursor-pointer transition-all"
            >
              <Save className="h-3.5 w-3.5" />
              <span>Save Preferences</span>
            </button>
          </div>
        </div>

        {/* Layout & Theme */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-zinc-250">🎨 Theme Configurations</h3>
          <div className="bg-zinc-900/15 border border-zinc-800 rounded-2xl p-5 flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-zinc-300 block">Workspace Theme</span>
              <span className="text-[11px] text-zinc-500 mt-1 block">Toggle between high-contrast dark or clean light layouts.</span>
            </div>
            <div className="flex border border-zinc-805 rounded-xl bg-zinc-950 p-1 gap-1">
              <button
                onClick={() => setTheme("dark")}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                  theme === "dark" ? "bg-zinc-800 text-zinc-100" : "text-zinc-550 hover:text-zinc-400"
                }`}
              >
                <Moon className="h-3.5 w-3.5" />
                <span>Dark</span>
              </button>
              <button
                onClick={() => setTheme("light")}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                  theme === "light" ? "bg-zinc-800 text-zinc-100" : "text-zinc-550 hover:text-zinc-400"
                }`}
              >
                <Sun className="h-3.5 w-3.5" />
                <span>Light</span>
              </button>
            </div>
          </div>
        </div>

        {/* Database backup */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-zinc-250">💾 Database Management</h3>
          <div className="bg-zinc-900/15 border border-zinc-800 rounded-2xl p-5 space-y-5">
            <div className="flex items-center justify-between border-b border-zinc-850 pb-4">
              <div>
                <span className="text-xs font-semibold text-zinc-300 block">Backup & Export JSON</span>
                <span className="text-[11px] text-zinc-550 mt-1 block">Download all captured inbox notes, tasks lists, projects worksheets, and learning boards.</span>
              </div>
              <button
                onClick={handleExport}
                className="flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 hover:text-zinc-200 text-zinc-350 text-xs px-3.5 py-2 rounded-lg cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Export Backup</span>
              </button>
            </div>

            <div className="flex items-center justify-between border-b border-zinc-850 pb-4">
              <div>
                <span className="text-xs font-semibold text-zinc-300 block">Restore Database Backup</span>
                <span className="text-[11px] text-zinc-550 mt-1 block">Restore records from a previously generated JSON backup file. This replaces the active keys.</span>
              </div>
              <div className="relative">
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImport}
                  className="absolute inset-0 opacity-0 w-full cursor-pointer h-full"
                />
                <button className="flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 text-zinc-350 text-xs px-3.5 py-2 rounded-lg pointer-events-none">
                  <Upload className="h-3.5 w-3.5" />
                  <span>Restore Import</span>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <div>
                <span className="text-xs font-semibold text-rose-400 block">Erase All Workspace Data</span>
                <span className="text-[11px] text-zinc-550 mt-1 block">Permanently deletes all data directories in Local Storage. This action is irreversible.</span>
              </div>
              <button
                onClick={() => setIsResetOpen(true)}
                className="flex items-center gap-1.5 bg-rose-600/10 border border-rose-500/20 hover:bg-rose-600 text-rose-400 hover:text-white text-xs px-3.5 py-2 rounded-lg cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Delete All Database</span>
              </button>
            </div>
          </div>
        </div>

        {/* Application details */}
        <div className="space-y-4 pb-12">
          <h3 className="text-sm font-semibold text-zinc-250">ℹ️ Application Information</h3>
          <div className="bg-zinc-900/15 border border-zinc-850 rounded-2xl p-5 space-y-2.5 text-xs text-zinc-400">
            <div className="flex justify-between">
              <span>App Name</span>
              <span className="text-zinc-300 font-semibold">Second Brain OS</span>
            </div>
            <div className="flex justify-between">
              <span>Version</span>
              <span className="text-zinc-500 font-mono">v1.1.2-prod</span>
            </div>
            <div className="flex justify-between">
              <span>Core framework</span>
              <span className="text-zinc-500 font-mono">Next.js App Router (Turbopack)</span>
            </div>
            <div className="flex justify-between">
              <span>Data Engine</span>
              <span className="text-zinc-500 font-mono">Local Storage Persistence</span>
            </div>
          </div>
        </div>

      </div>

      {/* Confirmation Reset Dialog */}
      <Dialog
        isOpen={isResetOpen}
        onClose={() => setIsResetOpen(false)}
        title="Erase Workspace Data?"
        message="Are you absolutely sure you want to erase all data keys in local storage? This includes all inbox items, tasks, learning cards, goals, projects, reminders, and journals. This action cannot be undone."
        confirmLabel="Permanently Erase"
        variant="danger"
        onConfirm={handleResetDatabase}
      />
    </div>
  );
}
