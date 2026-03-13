"use client";

import { CreditCard, History, LayoutDashboard, Shield, UploadCloud } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { BrandLogo } from "@/components/shared/brand-logo";
import { cn } from "@/lib/utils";

const LINKS = [
  { label: "Resumo", href: "/dashboard", icon: LayoutDashboard },
  { label: "Nova análise", href: "/dashboard/upload", icon: UploadCloud },
  { label: "Histórico", href: "/dashboard/history", icon: History },
  { label: "Planos", href: "/pricing", icon: CreditCard },
  { label: "Admin", href: "/admin", icon: Shield },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-72 shrink-0 border-r border-white/10 bg-slate-950/80 p-5 lg:block">
      <BrandLogo className="mb-10" />

      <nav className="space-y-2">
        {LINKS.map((link) => {
          const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
          const Icon = link.icon;

          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-300 transition-colors hover:bg-white/10 hover:text-white",
                active && "text-white",
              )}
            >
              {active ? (
                <motion.span
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-xl bg-white/12"
                  transition={{ type: "spring", stiffness: 280, damping: 30 }}
                />
              ) : null}
              <Icon className="relative z-10 h-4 w-4" />
              <span className="relative z-10">{link.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-10 rounded-2xl border border-cyan-400/30 bg-cyan-400/10 p-4 text-sm text-cyan-100">
        <p className="font-semibold">Plano Premium ativo</p>
        <p className="mt-1 text-xs text-cyan-100/80">Análises ilimitadas e histórico completo.</p>
      </div>
    </aside>
  );
}

