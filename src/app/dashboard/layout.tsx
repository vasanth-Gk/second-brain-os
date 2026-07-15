"use client";
import React, { useState } from "react";
import Navbar from ".././components/layout/Navbar";
import Sidebar from ".././components/layout/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-zinc-950 text-zinc-100 font-sans antialiased">
      {/* Sidebar - left */}
      <Sidebar isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />

      {/* Backdrop overlay for mobile menu drawer */}
      {isMobileMenuOpen && (
        <div
          onClick={() => setIsMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs md:hidden"
        />
      )}

      {/* Main viewport area - right */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top Navbar */}
        <Navbar onToggleMobileMenu={() => setIsMobileMenuOpen(true)} />

        {/* Scrollable page body */}
        <main className="flex-1 overflow-y-auto bg-zinc-950/60 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent animate-fade-in">
          {children}
        </main>
      </div>
    </div>
  );
}