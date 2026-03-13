"use client";

import Link from "next/link";
import { Menu } from "lucide-react";

import { BrandLogo } from "@/components/shared/brand-logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const NAV_ITEMS = [
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Análises", href: "#analises" },
  { label: "Planos", href: "#planos" },
  { label: "FAQ", href: "#faq" },
];

export function MarketingHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/65 backdrop-blur-xl">
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo />

        <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} className="transition-colors hover:text-cyan-200">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button asChild variant="ghost" className="text-slate-100 hover:bg-white/10">
            <Link href="/login">Entrar</Link>
          </Button>
          <Button
            asChild
            className="rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 hover:brightness-110"
          >
            <Link href="/dashboard/upload">Testar agora</Link>
          </Button>
        </div>

        <Sheet>
          <SheetTrigger
            render={<Button variant="ghost" size="icon" className="text-slate-100 md:hidden" />}
          >
            <Menu className="h-5 w-5" />
          </SheetTrigger>
          <SheetContent side="right" className="border-white/10 bg-slate-950 text-slate-100">
            <SheetHeader>
              <SheetTitle className="text-slate-100">Radar Aviator</SheetTitle>
            </SheetHeader>
            <div className="mt-8 flex flex-col gap-4">
              {NAV_ITEMS.map((item) => (
                <Link key={item.href} href={item.href} className="rounded-lg px-2 py-2 hover:bg-white/10">
                  {item.label}
                </Link>
              ))}
              <Button asChild variant="outline" className="mt-4 border-white/20 bg-transparent text-slate-100">
                <Link href="/login">Entrar</Link>
              </Button>
              <Button asChild className="bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950">
                <Link href="/dashboard/upload">Testar agora</Link>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

