"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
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
  ArrowRight,
  Terminal,
  Cpu,
  Layers,
  Sparkles,
  ArrowDown
} from "lucide-react";

export default function Home() {
  const features = [
    {
      title: "Brain Inbox",
      description: "Capture links, quotes, thoughts, or quick text snippets instantly.",
      icon: Inbox,
      color: "text-blue-400 bg-blue-500/5 border-blue-500/10"
    },
    {
      title: "Tasks",
      description: "Manage projects, daily todos, and priority checklists.",
      icon: CheckSquare,
      color: "text-amber-400 bg-amber-500/5 border-amber-500/10"
    },
    {
      title: "Goals",
      description: "Track key objectives, project milestones, and progress metrics.",
      icon: Target,
      color: "text-emerald-400 bg-emerald-500/5 border-emerald-500/10"
    },
    {
      title: "Learning",
      description: "Curate reading shelves, video courses, and topic logs.",
      icon: BookOpen,
      color: "text-indigo-400 bg-indigo-500/5 border-indigo-500/10"
    },
    {
      title: "Projects",
      description: "Organize large-scale initiatives, roadmaps, and linked tasks.",
      icon: Folder,
      color: "text-purple-400 bg-purple-500/5 border-purple-500/10"
    },
    {
      title: "Ideas",
      description: "Nurture creative sparks and brainstorm concepts with upvotes.",
      icon: Lightbulb,
      color: "text-yellow-400 bg-yellow-500/5 border-yellow-500/10"
    },
    {
      title: "Resources",
      description: "Store reference bookmarks, YouTube outlines, and files.",
      icon: Bookmark,
      color: "text-cyan-400 bg-cyan-500/5 border-cyan-500/10"
    },
    {
      title: "Journal",
      description: "Log daily moods, personal reflections, and routine trends.",
      icon: Book,
      color: "text-rose-400 bg-rose-500/5 border-rose-500/10"
    },
    {
      title: "Reminders",
      description: "Configure alarms, calendar alerts, and recurrences.",
      icon: Bell,
      color: "text-orange-400 bg-orange-500/5 border-orange-500/10"
    },
    {
      title: "Global Search",
      description: "Crawl all workspaces instantly to retrieve linked assets.",
      icon: Search,
      color: "text-zinc-400 bg-zinc-500/5 border-zinc-500/10"
    },
    {
      title: "AI Assistant",
      description: "Summarize drafts and brainstorm concept notes with Copilot.",
      icon: Bot,
      color: "text-pink-400 bg-pink-500/5 border-pink-500/10"
    }
  ];

  const technologies = [
    {
      title: "Next.js 16",
      subtitle: "App Router (Static Prerender)",
      icon: Terminal
    },
    {
      title: "TypeScript",
      subtitle: "Compile-Safe Architecture",
      icon: Cpu
    },
    {
      title: "Tailwind CSS",
      subtitle: "Utility-First Responsive Styling",
      icon: Layers
    },
    {
      title: "Modular Layouts",
      subtitle: "Reusable UI components",
      icon: Sparkles
    }
  ];

  return (
    <div className="min-h-screen bg-black text-zinc-100 flex flex-col font-sans selection:bg-blue-500/20 selection:text-blue-300">
      
      {/* Glow Backdrops */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] pointer-events-none overflow-hidden select-none z-0">
        <div className="absolute -top-40 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl opacity-60" />
        <div className="absolute -top-40 right-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-3xl opacity-60" />
      </div>

      {/* Header Nav */}
      <header className="sticky top-0 z-40 w-full border-b border-zinc-900/60 bg-black/60 backdrop-blur-md select-none">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="relative h-6 w-6 rounded-md overflow-hidden border border-zinc-850">
              <Image
                src="/logo.png"
                alt="Second Brain OS Logo"
                fill
                className="object-cover"
                priority
              />
            </div>
            <span className="text-sm font-bold tracking-tight bg-gradient-to-r from-zinc-100 to-zinc-400 bg-clip-text text-transparent">
              Second Brain OS
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-zinc-450">
            <a href="#features" className="hover:text-zinc-200 transition-colors">Features</a>
            <a href="#technology" className="hover:text-zinc-200 transition-colors">Stack</a>
            <a href="#cta" className="hover:text-zinc-200 transition-colors">Get Started</a>
          </nav>

          <Link
            href="/dashboard"
            className="flex items-center gap-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 text-xs font-bold px-3.5 py-1.5 rounded-lg transition-all active:scale-95"
          >
            <span>Launch App</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </header>

      {/* Main Sections */}
      <main className="flex-1">
        
        {/* Hero Section */}
        <section className="relative max-w-5xl mx-auto px-6 pt-20 pb-16 text-center space-y-8 z-10 select-none">
          {/* Release Badge */}
          <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/20 bg-blue-500/5 px-3 py-1 text-[10px] font-semibold text-blue-450">
            <span>Second Brain v1.1 Active</span>
          </div>

          {/* Headline */}
          <div className="space-y-4 max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.1] bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-transparent">
              Remember Everything. <br />
              <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
                Build Anything.
              </span>
            </h1>
            <p className="text-sm sm:text-base text-zinc-450 leading-relaxed max-w-xl mx-auto">
              A premium, minimal personal knowledge management system designed to log raw sparks, manage priorities, and link milestones under a unified dashboard.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap justify-center items-center gap-4">
            <Link
              href="/dashboard"
              className="bg-blue-600 hover:bg-blue-550 text-white font-semibold text-xs px-5 py-3 rounded-lg flex items-center gap-2 cursor-pointer transition-all active:scale-95 hover:shadow-lg hover:shadow-blue-500/10"
            >
              <span>Launch Dashboard</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#features"
              className="bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 text-zinc-300 font-semibold text-xs px-5 py-3 rounded-lg flex items-center gap-2 cursor-pointer transition-all"
            >
              <span>Learn More</span>
              <ArrowDown className="h-4 w-4 text-zinc-500" />
            </a>
          </div>

          {/* Mockup Preview Panel */}
          <div className="pt-10 max-w-4xl mx-auto">
            <div className="relative rounded-2xl border border-zinc-850 bg-zinc-950/40 p-1.5 shadow-2xl overflow-hidden aspect-[16/10]">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/5 to-purple-500/5 pointer-events-none" />
              <div className="h-full w-full rounded-xl border border-zinc-900 bg-zinc-950 overflow-hidden flex flex-col p-4 space-y-4">
                {/* Header Mock */}
                <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-zinc-805" />
                    <span className="h-3 w-16 bg-zinc-805 rounded" />
                  </div>
                  <span className="h-4 w-32 bg-zinc-900 rounded" />
                </div>
                {/* Content Mock Grid */}
                <div className="flex-1 grid grid-cols-3 gap-4">
                  <div className="col-span-1 rounded-lg border border-zinc-900 bg-zinc-950/40 p-3 space-y-3">
                    <span className="h-3.5 w-16 bg-zinc-900 rounded block" />
                    <div className="space-y-2">
                      <span className="h-2 w-full bg-zinc-900 rounded block" />
                      <span className="h-2 w-5/6 bg-zinc-900 rounded block" />
                      <span className="h-2 w-4/6 bg-zinc-900 rounded block" />
                    </div>
                  </div>
                  <div className="col-span-2 rounded-lg border border-zinc-900 bg-zinc-950/40 p-3 space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="h-4 w-28 bg-zinc-900 rounded block" />
                      <span className="h-3 w-8 bg-zinc-900 rounded block" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {[1, 2, 3, 4].map(n => (
                        <div key={n} className="border border-zinc-900/50 p-2.5 rounded-lg space-y-2">
                          <span className="h-3 w-12 bg-zinc-900 rounded block" />
                          <span className="h-2 w-full bg-zinc-900/40 rounded block" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="max-w-6xl mx-auto px-6 py-24 border-t border-zinc-900 space-y-12">
          <div className="text-center space-y-3">
            <span className="text-xs font-semibold text-blue-500 uppercase tracking-widest">Workspaces Deck</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">Universal Tools for Creators</h2>
            <p className="text-xs text-zinc-500 max-w-md mx-auto">Second Brain OS splits your workflow into 11 modules to track all references, alerts, and concepts.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={idx}
                  className="group rounded-2xl border border-zinc-850 bg-zinc-900/10 p-5 hover:border-zinc-700/60 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className={`h-8 w-8 rounded-lg border flex items-center justify-center ${feat.color}`}>
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <div className="space-y-1.5">
                      <h4 className="text-sm font-semibold text-zinc-150 group-hover:text-white transition-colors">{feat.title}</h4>
                      <p className="text-[11px] text-zinc-450 leading-relaxed">{feat.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Stack Section */}
        <section id="technology" className="max-w-5xl mx-auto px-6 py-24 border-t border-zinc-900 space-y-12">
          <div className="text-center space-y-3">
            <span className="text-xs font-semibold text-blue-550 uppercase tracking-widest select-none">Engineering Architecture</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white select-none">Next.js & TypeScript Stack</h2>
            <p className="text-xs text-zinc-550 max-w-md mx-auto select-none">Fast load speeds. Modular layouts compiled cleanly into high performance pages.</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {technologies.map((tech, idx) => {
              const Icon = tech.icon;
              return (
                <div key={idx} className="bg-zinc-900/20 border border-zinc-850 p-4 rounded-xl space-y-3 select-none">
                  <div className="h-7 w-7 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-blue-400">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-zinc-200">{tech.title}</h5>
                    <p className="text-[10px] text-zinc-550 mt-1">{tech.subtitle}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Call to Action Section */}
        <section id="cta" className="max-w-4xl mx-auto px-6 py-24 border-t border-zinc-900 text-center select-none">
          <div className="relative rounded-3xl border border-zinc-800 bg-zinc-900/[0.05] p-10 overflow-hidden space-y-6">
            {/* background aura */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl opacity-60 pointer-events-none" />
            
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Start Building Your <br />
              <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">Second Brain Today</span>
            </h2>
            <p className="text-xs text-zinc-400 max-w-sm mx-auto leading-relaxed">
              Unlock modular task sheets, mood check journals, reference bookmark decks, and visual milestone trackers.
            </p>
            <div className="pt-2">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500/90 text-white font-semibold text-xs px-5 py-3 rounded-lg cursor-pointer transition-all active:scale-95 hover:shadow-lg hover:shadow-blue-500/10"
              >
                <span>Open Dashboard</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-900 py-8 bg-zinc-950/20 select-none">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-zinc-550 font-medium">
          <div className="flex items-center gap-2">
            <div className="relative h-4.5 w-4.5 rounded-sm overflow-hidden border border-zinc-800/80">
              <Image
                src="/logo.png"
                alt="Second Brain OS Logo"
                fill
                className="object-cover"
              />
            </div>
            <span>Second Brain OS</span>
          </div>
          <div>© 2026 G. Vasanth Kumar. All rights reserved.</div>
          <div className="text-zinc-600">Built with Next.js & Tailwind CSS</div>
        </div>
      </footer>

    </div>
  );
}