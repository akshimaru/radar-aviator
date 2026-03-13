import Link from "next/link";

import { RESPONSIBILITY_NOTICE } from "@/lib/constants";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/80">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-slate-400 sm:px-6 lg:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-slate-200">Radar Aviator</p>
          <p className="max-w-2xl text-xs">{RESPONSIBILITY_NOTICE}</p>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <Link href="/pricing" className="hover:text-slate-200">
            Planos
          </Link>
          <Link href="/login" className="hover:text-slate-200">
            Entrar
          </Link>
          <Link href="/dashboard/upload" className="hover:text-slate-200">
            Nova análise
          </Link>
        </div>
      </div>
    </footer>
  );
}

