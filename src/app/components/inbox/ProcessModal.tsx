"use client";
import React from "react";
import Modal from "../ui/Modal";
import {
  CheckSquare,
  Target,
  BookOpen,
  Folder,
  Lightbulb,
  Bookmark,
  Book,
  Bell
} from "lucide-react";
import { WorkspaceType } from "../../../types/shared";

interface ProcessModalProps {
  isOpen: boolean;
  onClose: () => void;
  itemTitle: string;
  onProcess: (target: WorkspaceType) => void;
}

export default function ProcessModal({
  isOpen,
  onClose,
  itemTitle,
  onProcess
}: ProcessModalProps) {
  const destinations: { id: WorkspaceType; label: string; icon: any; color: string }[] = [
    { id: "Tasks", label: "Tasks Workspace", icon: CheckSquare, color: "text-emerald-400 bg-emerald-500/5 border-emerald-500/10 hover:border-emerald-500/30" },
    { id: "Goals", label: "Goals Workspace", icon: Target, color: "text-rose-400 bg-rose-500/5 border-rose-500/10 hover:border-rose-500/30" },
    { id: "Learning", label: "Learning Shelf", icon: BookOpen, color: "text-amber-400 bg-amber-500/5 border-amber-500/10 hover:border-amber-500/30" },
    { id: "Projects", label: "Projects Space", icon: Folder, color: "text-blue-400 bg-blue-500/5 border-blue-500/10 hover:border-blue-500/30" },
    { id: "Ideas", label: "Ideas Ledger", icon: Lightbulb, color: "text-violet-400 bg-violet-500/5 border-violet-500/10 hover:border-violet-500/30" },
    { id: "Resources", label: "Resources Shelf", icon: Bookmark, color: "text-cyan-400 bg-cyan-500/5 border-cyan-500/10 hover:border-cyan-500/30" },
    { id: "Journal", label: "Journal Logs", icon: Book, color: "text-pink-400 bg-pink-500/5 border-pink-500/10 hover:border-pink-500/30" },
    { id: "Reminders", label: "Reminders & Alerts", icon: Bell, color: "text-indigo-400 bg-indigo-500/5 border-indigo-500/10 hover:border-indigo-500/30" }
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Process Brain Item" size="md">
      <div className="space-y-4">
        {/* Description header */}
        <div className="bg-zinc-950/40 border border-zinc-850/80 rounded-xl p-3.5 select-none">
          <span className="text-[10px] font-semibold text-zinc-550 uppercase tracking-wider block">
            Processing Item
          </span>
          <p className="mt-1 text-sm font-semibold text-zinc-250 truncate">
            {itemTitle}
          </p>
          <p className="mt-1 text-[11px] text-zinc-500 leading-normal">
            This will transfer all item attributes (title, description note content, and tags) to the destination workspace database and remove it from your Inbox.
          </p>
        </div>

        {/* Workspace select grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          {destinations.map((dest) => {
            const Icon = dest.icon;
            return (
              <button
                key={dest.id}
                onClick={() => {
                  onProcess(dest.id);
                  onClose();
                }}
                className={`flex items-center gap-3.5 rounded-xl border p-4 text-left transition-all duration-200 cursor-pointer active:scale-[0.98] ${dest.color}`}
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-zinc-950/50">
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-semibold text-zinc-200 block">
                    {dest.id}
                  </span>
                  <span className="text-[10px] text-zinc-500 block truncate">
                    {dest.label}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </Modal>
  );
}
