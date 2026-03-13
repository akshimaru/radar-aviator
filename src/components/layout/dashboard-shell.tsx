"use client";

import { Menu } from "lucide-react";
import Link from "next/link";

import { DashboardSidebar } from "@/components/layout/dashboard-sidebar";
import { DashboardTopbar } from "@/components/layout/dashboard-topbar";
import { BrandLogo } from "@/components/shared/brand-logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const MOBILE_LINKS = [
  { href: "/dashboard", label: "Resumo" },
  { href: "/dashboard/upload", label: "Nova análise" },
  { href: "/dashboard/history", label: "Histórico" },
  { href: "/pricing", label: "Planos" },
  { href: "/admin", label: "Admin" },
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <DashboardSidebar />
      <div className="flex min-h-screen flex-1 flex-col">
        <div className="flex items-center justify-between border-b border-white/10 bg-slate-950/70 px-4 py-3 lg:hidden">
          <BrandLogo className="scale-90" />
          <Sheet>
            <SheetTrigger render={<Button size="icon" variant="ghost" className="text-slate-100" />}>
              <Menu className="h-5 w-5" />
            </SheetTrigger>
            <SheetContent className="border-white/10 bg-slate-950 text-slate-100">
              <SheetHeader>
                <SheetTitle className="text-slate-100">Navegação</SheetTitle>
              </SheetHeader>
              <div className="mt-6 flex flex-col gap-2">
                {MOBILE_LINKS.map((link) => (
                  <Button
                    key={link.href}
                    asChild
                    variant="ghost"
                    className="justify-start text-slate-100 hover:bg-white/10"
                  >
                    <Link href={link.href}>{link.label}</Link>
                  </Button>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
        <div className="hidden lg:block">
          <DashboardTopbar />
        </div>
        <main className="flex-1 px-4 py-6 lg:px-8 lg:py-8">{children}</main>
      </div>
    </div>
  );
}

