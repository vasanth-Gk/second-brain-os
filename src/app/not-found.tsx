"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Compass, ArrowRight, Home, LayoutDashboard, Brain } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-black text-zinc-100 flex flex-col font-sans selection:bg-blue-500/20 selection:text-blue-300">
      
      {/* Glow Backdrop */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg h-96 pointer-events-none overflow-hidden select-none z-0">
        <div className="absolute inset-0 bg-blue-600/10 rounded-full blur-3xl opacity-50" />
      </div>

      {/* Header Nav Mock */}
      <header className="sticky top-0 z-40 w-full border-b border-zinc-900/60 bg-black/60 backdrop-blur-md select-none">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="relative h-6 w-6 rounded-md overflow-hidden border border-zinc-855">
              <Image
                src="/logo.png"
                alt="Second Brain OS Logo"
                fill
                className="object-cover"
                priority
              />
            </div>
            <span className="text-sm font-bold tracking-tight text-zinc-200">
              Second Brain OS
            </span>
          </Link>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 relative z-10 select-none text-center space-y-8">
        
        {/* Modern Illustration */}
        <div className="relative flex items-center justify-center">
          <div className="absolute h-24 w-24 rounded-full bg-blue-500/5 border border-blue-500/10 animate-ping opacity-20" />
          <div className="h-20 w-20 rounded-2xl border border-zinc-800 bg-zinc-900/40 flex items-center justify-center text-blue-400 shadow-xl shadow-blue-500/[0.02]">
            <Compass className="h-9 w-9 animate-pulse" />
          </div>
        </div>

        {/* Messaging */}
        <div className="space-y-3 max-w-md mx-auto">
          <div className="text-sm font-mono font-bold text-blue-500 uppercase tracking-widest">Error 404</div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-transparent">
            Oops! This page doesn't exist.
          </h1>
          <p className="text-xs text-zinc-500 leading-relaxed max-w-xs mx-auto">
            The link you followed might be broken, or the page may have been moved. Let's get you back on track.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center items-center gap-3">
          <Link
            href="/dashboard"
            className="bg-blue-600 hover:bg-blue-500/90 text-white font-semibold text-xs px-5 py-2.5 rounded-lg flex items-center gap-2 cursor-pointer transition-all active:scale-95 hover:shadow-lg hover:shadow-blue-500/10 outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50"
          >
            <LayoutDashboard className="h-4 w-4" />
            <span>Go to Dashboard</span>
          </Link>
          <Link
            href="/"
            className="bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 text-zinc-300 font-semibold text-xs px-5 py-2.5 rounded-lg flex items-center gap-2 cursor-pointer transition-all outline-none focus-visible:ring-2 focus-visible:ring-zinc-700/50"
          >
            <Home className="h-4 w-4 text-zinc-500" />
            <span>Go Home</span>
          </Link>
        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-900 py-6 bg-zinc-950/20 select-none">
        <div className="max-w-7xl mx-auto px-6 text-center text-[10px] text-zinc-650 font-medium">
          © 2026 G. Vasanth Kumar. Built with Next.js & Tailwind CSS
        </div>
      </footer>

    </div>
  );
}
