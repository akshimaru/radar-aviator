"use client";

import { Bell, Search } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";

export function DashboardTopbar() {
  return (
    <div className="flex items-center gap-3 border-b border-white/10 bg-slate-950/70 px-4 py-3 backdrop-blur lg:px-8">
      <div className="relative hidden w-full max-w-sm md:block">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <Input
          placeholder="Buscar análises"
          className="border-white/10 bg-white/5 pl-9 text-slate-200 placeholder:text-slate-500"
        />
      </div>
      <button className="ml-auto rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:bg-white/10 hover:text-white">
        <Bell className="h-4 w-4" />
      </button>
      <Avatar className="h-9 w-9 border border-white/20">
        <AvatarFallback className="bg-cyan-500/20 text-cyan-100">LM</AvatarFallback>
      </Avatar>
    </div>
  );
}

