import { LucideIcon } from "lucide-react";
import Link from "next/link";

interface CardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
}

export default function Card({ title, description, icon: Icon, href }: CardProps) {
  return (
    <div className="group relative flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-zinc-700/80 hover:bg-zinc-900/90 hover:shadow-[0_8px_30px_rgba(0,0,0,0.3)]">
      {/* Dynamic glow effect */}
      <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-b from-blue-500/[0.03] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      
      <div>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-800/60 text-zinc-400 transition-colors duration-300 group-hover:bg-blue-950/50 group-hover:text-blue-400">
          <Icon className="h-5 w-5" />
        </div>

        <div className="mt-5">
          <h3 className="text-base font-semibold text-zinc-100 transition-colors duration-300 group-hover:text-white">
            {title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            {description}
          </p>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-end">
        <Link
          href={href}
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-xs font-medium text-zinc-300 transition-all duration-200 hover:border-blue-500/40 hover:bg-zinc-900 hover:text-blue-400 active:scale-95"
        >
          Open Workspace
          <span className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
        </Link>
      </div>
    </div>
  );
}