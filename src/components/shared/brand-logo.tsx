import { Radar } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";

export function BrandLogo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-2", className)}>
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-cyan-300 shadow-[0_0_35px_rgba(22,163,183,0.35)] backdrop-blur">
        <Radar className="h-5 w-5" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-cyan-200/70">SaaS Intelligence</span>
        <span className="text-lg font-semibold tracking-tight text-white">Radar Aviator</span>
      </span>
    </Link>
  );
}

