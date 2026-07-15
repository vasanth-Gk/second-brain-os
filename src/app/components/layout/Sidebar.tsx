"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Brain,
  LayoutDashboard,
  Inbox,
  CheckSquare,
  Target,
  BookOpen,
  Folder,
  Lightbulb,
  Bookmark,
  Book,
  Bell,
  Search,
  Bot,
  Settings,
  X
} from "lucide-react";

const navGroups = [
  [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Inbox", href: "/dashboard/inbox", icon: Inbox },
  ],
  [
    { name: "Tasks", href: "/dashboard/tasks", icon: CheckSquare },
    { name: "Goals", href: "/dashboard/goals", icon: Target },
    { name: "Learning", href: "/dashboard/learning", icon: BookOpen },
    { name: "Projects", href: "/dashboard/projects", icon: Folder },
    { name: "Ideas", href: "/dashboard/ideas", icon: Lightbulb },
    { name: "Resources", href: "/dashboard/resources", icon: Bookmark },
    { name: "Journal", href: "/dashboard/journal", icon: Book },
    { name: "Reminders", href: "/dashboard/reminders", icon: Bell },
  ],
  [
    { name: "Search", href: "/dashboard/search", icon: Search },
    { name: "AI Assistant", href: "/dashboard/ai-assistant", icon: Bot },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
  ]
];

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className={`flex h-full w-64 flex-col border-r border-zinc-800 bg-zinc-950 p-4 justify-between select-none shrink-0 transition-transform duration-200 ease-out md:translate-x-0 ${
      isOpen ? "translate-x-0 fixed inset-y-0 left-0 z-50 animate-slide-in-left" : "-translate-x-full md:flex hidden"
    }`}>
      <div>
        {/* Brand Header */}
        <div className="flex items-center justify-between px-3 py-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600/10 text-blue-500">
              <Brain className="h-5 w-5" />
            </div>
            <span className="text-base font-semibold tracking-tight text-zinc-100">
              Second Brain OS
            </span>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="md:hidden p-1 text-zinc-500 hover:text-zinc-350 cursor-pointer"
              title="Close menu"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          )}
        </div>

        {/* Workspace Switcher */}
        <div className="mt-4 px-3 py-2 flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900/30 text-xs text-zinc-400">
          <span className="truncate font-medium text-zinc-300">Personal Space</span>
          <span className="text-[10px] bg-zinc-850 px-1.5 py-0.5 rounded text-zinc-500">Local</span>
        </div>

        {/* Navigation Groups */}
        <nav className="mt-6 space-y-3">
          {navGroups.map((group, groupIndex) => (
            <div key={groupIndex} className="space-y-1">
              {groupIndex > 0 && <div className="border-t border-zinc-850 my-2 mx-1" />}
              {group.map((item) => {
                const Icon = item.icon;
                const isActive =
                  item.href === "/dashboard"
                    ? pathname === "/dashboard"
                    : pathname === item.href || pathname.startsWith(item.href + "/");

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => onClose?.()}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150 ${
                      isActive
                        ? "bg-blue-600/10 text-blue-400 font-semibold"
                        : "text-zinc-400 hover:bg-zinc-900/60 hover:text-zinc-200"
                    }`}
                  >
                    <Icon className={`h-4.5 w-4.5 shrink-0 ${isActive ? "text-blue-400" : "text-zinc-500"}`} />
                    {item.name}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>
      </div>

      {/* User Section / Footer */}
      <div className="border-t border-zinc-800/60 pt-4 mt-auto">
        <div className="flex items-center justify-between px-3 text-xs text-zinc-500">
          <div className="flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>Cloud Synced</span>
          </div>
          <span className="font-mono text-[10px] text-zinc-650">v1.1.2</span>
        </div>
        <div className="mt-3 flex items-center gap-3 rounded-xl bg-zinc-900/40 p-2.5 border border-zinc-900">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-zinc-300 text-xs font-bold border border-zinc-700/50">
            VB
          </div>
          <div className="flex flex-col min-w-0">
            <span className="truncate text-xs font-semibold text-zinc-350">Vasanth B.</span>
            <span className="truncate text-[10px] text-zinc-550">vasanth@secondbrain.ai</span>
          </div>
        </div>
      </div>
    </aside>
  );
}