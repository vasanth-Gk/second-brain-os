"use client";
import { useEffect, useState } from "react";
import Card from ".././components/dashboard/Card";
import {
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
  Settings
} from "lucide-react";

const workspaceModules = [
  {
    title: "Inbox",
    description: "Instantly capture links, quotes, thoughts, or quick text snippets into your workspace inbox.",
    icon: Inbox,
    href: "/dashboard/inbox"
  },
  {
    title: "Tasks",
    description: "Manage your projects, daily todos, schedules, and priorities using a clean action list.",
    icon: CheckSquare,
    href: "/dashboard/tasks"
  },
  {
    title: "Goals",
    description: "Track multi-tiered goals, project milestones, indicators, and long-term achievements.",
    icon: Target,
    href: "/dashboard/goals"
  },
  {
    title: "Learning",
    description: "Curate articles, research papers, video courses, and books in your structured reading shelf.",
    icon: BookOpen,
    href: "/dashboard/learning"
  },
  {
    title: "Projects",
    description: "Organize large-scale initiatives, roadmaps, milestones, and multi-disciplinary workspaces.",
    icon: Folder,
    href: "/dashboard/projects"
  },
  {
    title: "Ideas",
    description: "Nurture creative sparks, write brainstorm drafts, and backburner concepts for future development.",
    icon: Lightbulb,
    href: "/dashboard/ideas"
  },
  {
    title: "Resources",
    description: "Store external links, PDFs, GitHub repositories, YouTube videos, websites, and reference documents.",
    icon: Bookmark,
    href: "/dashboard/resources"
  },
  {
    title: "Journal",
    description: "Document your daily habits, moods, personal logs, reflections, and track routine trends.",
    icon: Book,
    href: "/dashboard/journal"
  },
  {
    title: "Reminders",
    description: "Set contextual, time-sensitive alarms, follow-up alerts, and recurring schedule check-ins.",
    icon: Bell,
    href: "/dashboard/reminders"
  },
  {
    title: "Search",
    description: "Run semantic queries across your second brain to instantly locate linked ideas and assets.",
    icon: Search,
    href: "/dashboard/search"
  },
  {
    title: "AI Assistant",
    description: "Chat with your personal AI sidekick to summarize notes, outline projects, or spark new ideas.",
    icon: Bot,
    href: "/dashboard/ai-assistant"
  },
  {
    title: "Settings",
    description: "Control indexing pathways, cloud backup configurations, API tokens, and client profile themes.",
    icon: Settings,
    href: "/dashboard/settings"
  }
];

export default function DashboardPage() {
  const [currentDate, setCurrentDate] = useState("Tuesday, July 14, 2026");
  const [stats, setStats] = useState({
    inbox: 0,
    pendingTasks: 0,
    goalsAchieved: 0,
    activeProjects: 0
  });
  const [recentActivities, setRecentActivities] = useState<any[]>([]);

  useEffect(() => {
    const options: Intl.DateTimeFormatOptions = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    };
    setCurrentDate(new Date().toLocaleDateString("en-US", options));

    // Load Live Statistics & Activity Timeline
    try {
      const inbox = JSON.parse(localStorage.getItem("second_brain_inbox_items") || "[]");
      const tasks = JSON.parse(localStorage.getItem("second_brain_tasks") || "[]");
      const goals = JSON.parse(localStorage.getItem("second_brain_goals") || "[]");
      const projects = JSON.parse(localStorage.getItem("second_brain_projects") || "[]");
      const learning = JSON.parse(localStorage.getItem("second_brain_learning") || "[]");
      const ideas = JSON.parse(localStorage.getItem("second_brain_ideas") || "[]");
      const resources = JSON.parse(localStorage.getItem("second_brain_resources") || "[]");
      const journal = JSON.parse(localStorage.getItem("second_brain_journal") || "[]");
      const reminders = JSON.parse(localStorage.getItem("second_brain_reminders") || "[]");

      setStats({
        inbox: inbox.filter((i: any) => !i.archived).length,
        pendingTasks: tasks.filter((t: any) => t.status !== "Completed" && !t.archived).length,
        goalsAchieved: goals.filter((g: any) => g.status === "Achieved" && !g.archived).length,
        activeProjects: projects.filter((p: any) => p.status === "Active" && !p.archived).length
      });

      // Assemble all activities
      const activities: any[] = [];
      const add = (arr: any[], type: string, iconStr: string) => {
        arr.forEach(item => {
          activities.push({
            id: item.id,
            title: item.title || "Untitled",
            type,
            iconStr,
            createdAt: item.createdAt || new Date().toISOString()
          });
        });
      };

      add(inbox, "Inbox Capture", "📥");
      add(tasks, "Task checklist", "✅");
      add(goals, "Goal benchmark", "🎯");
      add(projects, "Project scope", "📂");
      add(learning, "Subject check", "📚");
      add(ideas, "Idea spark", "💡");
      add(resources, "Reference URL", "📖");
      add(journal, "Journal entry", "📝");
      add(reminders, "Alert alarm", "⏰");

      // Sort by newest
      activities.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      setRecentActivities(activities.slice(0, 5));

    } catch (e) {
      console.error("Failed to load dashboard metrics", e);
    }
  }, []);

  return (
    <section className="p-8 max-w-7xl mx-auto space-y-8 select-none">
      {/* Welcome Header */}
      <div className="flex flex-col gap-1">
        <span className="text-xs font-semibold text-blue-505 uppercase tracking-widest">
          Workspace Overview
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-zinc-50">
          Welcome to your Second Brain
        </h1>
        <p className="text-sm text-zinc-400">
          Today is <span className="text-zinc-200 font-medium">{currentDate}</span>. Select a workspace from below or search using the command bar.
        </p>
      </div>

      {/* Dynamic Statistics cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Inbox Captures", val: stats.inbox, color: "text-blue-400" },
          { label: "Pending Tasks", val: stats.pendingTasks, color: "text-amber-400" },
          { label: "Active Projects", val: stats.activeProjects, color: "text-purple-400" },
          { label: "Goals Achieved", val: stats.goalsAchieved, color: "text-emerald-400" }
        ].map((item, idx) => (
          <div key={idx} className="bg-zinc-900/10 border border-zinc-800 rounded-xl p-4 space-y-1.5">
            <span className="text-[10px] text-zinc-500 font-semibold uppercase tracking-wider">{item.label}</span>
            <div className={`text-xl font-bold font-mono ${item.color}`}>{item.val}</div>
          </div>
        ))}
      </div>

      {/* Workspace Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {workspaceModules.map((module) => (
          <Card
            key={module.title}
            title={module.title}
            description={module.description}
            icon={module.icon}
            href={module.href}
          />
        ))}
      </div>

      {/* Recent Activity Timeline */}
      <div className="border-t border-zinc-850 pt-8 space-y-4">
        <h3 className="text-sm font-semibold text-zinc-300 uppercase tracking-wider">Recent Activity Timeline</h3>
        {recentActivities.length > 0 ? (
          <div className="relative border-l border-zinc-800 ml-3.5 pl-5 space-y-5 py-1">
            {recentActivities.map((act) => (
              <div key={act.id} className="relative">
                <span className="absolute -left-[29px] top-0.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-zinc-950 border border-zinc-850 text-[10px]">
                  {act.iconStr}
                </span>
                <div className="space-y-0.5">
                  <span className="text-xs font-semibold text-zinc-200 block leading-tight">{act.title}</span>
                  <span className="text-[10px] text-zinc-500 font-mono flex items-center gap-2">
                    <span>{act.type}</span>
                    <span>•</span>
                    <span>{new Date(act.createdAt).toLocaleString()}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-zinc-550 italic">No workspace captures compiled yet. Start writing ideas or to-dos.</p>
        )}
      </div>
    </section>
  );
}