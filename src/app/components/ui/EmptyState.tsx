"use client";
import React from "react";
import { LucideIcon } from "lucide-react";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export default function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center border border-dashed border-zinc-800 bg-zinc-900/5 rounded-2xl py-12 px-6 text-center select-none animate-fade-in">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-900 text-zinc-500 border border-zinc-800 mb-3">
        <Icon className="h-5 w-5" />
      </div>
      <h4 className="text-xs font-semibold text-zinc-400">{title}</h4>
      <p className="mt-1.5 text-[11px] text-zinc-500 max-w-xs leading-relaxed">
        {description}
      </p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
