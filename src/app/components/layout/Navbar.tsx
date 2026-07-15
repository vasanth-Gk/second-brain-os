"use client";
import { usePathname } from "next/navigation";
import { Menu, Search, Command, ChevronRight, Bell, Sparkles } from "lucide-react";

interface NavbarProps {
  onToggleMobileMenu?: () => void;
}

export default function Navbar({ onToggleMobileMenu }: NavbarProps) {
  const pathname = usePathname();
  
  const getBreadcrumbs = () => {
    const paths = pathname.split("/").filter(Boolean);
    if (paths.length === 0) return ["Second Brain OS"];
    return paths.map(path => {
      const formatted = path.charAt(0).toUpperCase() + path.slice(1);
      return formatted.replace("-", " ");
    });
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <header className="h-14 border-b border-zinc-800 bg-zinc-950 flex items-center justify-between px-6 select-none shrink-0">
      {/* Breadcrumbs & Mobile Trigger */}
      <div className="flex items-center gap-3 text-xs font-medium text-zinc-450">
        {onToggleMobileMenu && (
          <button
            onClick={onToggleMobileMenu}
            className="md:hidden p-1.5 rounded-lg border border-zinc-800 bg-zinc-900/30 text-zinc-400 hover:text-zinc-200 cursor-pointer"
            title="Open navigation menu"
          >
            <Menu className="h-4.5 w-4.5" />
          </button>
        )}
        
        <div className="hidden sm:flex items-center gap-1.5">
          <span className="text-zinc-500 hover:text-zinc-300 cursor-pointer transition-colors">Second Brain OS</span>
          {breadcrumbs.map((crumb, index) => (
            <div key={crumb} className="flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 text-zinc-650" />
              <span className={index === breadcrumbs.length - 1 ? "text-zinc-200 font-semibold" : "text-zinc-400 hover:text-zinc-300 cursor-pointer transition-colors"}>
                {crumb}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Command Bar Prompt */}
      <div className="flex items-center w-80 max-w-sm rounded-lg border border-zinc-800 bg-zinc-900/30 px-3 py-1.5 text-zinc-500 transition-all duration-150 hover:border-zinc-700/60 hover:bg-zinc-900/60 cursor-pointer">
        <Search className="h-3.5 w-3.5 mr-2 text-zinc-500" />
        <span className="text-xs text-zinc-500 flex-1">Search or ask AI...</span>
        <div className="flex items-center gap-0.5 rounded bg-zinc-800/80 px-1.5 py-0.5 text-[9px] text-zinc-450 font-mono border border-zinc-700/50">
          <Command className="h-2.5 w-2.5" />
          <span>K</span>
        </div>
      </div>

      {/* Right Settings and Promos */}
      <div className="flex items-center gap-3">
        <button className="relative flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200 transition-all border border-transparent hover:border-zinc-800">
          <Bell className="h-4 w-4" />
          <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-blue-500" />
        </button>
        <button className="flex items-center gap-1.5 rounded-lg bg-blue-600/10 border border-blue-500/20 px-3 py-1.5 text-xs font-semibold text-blue-400 hover:bg-blue-650 hover:text-white transition-all duration-205">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Upgrade Pro</span>
        </button>
      </div>
    </header>
  );
}