import Link from "next/link";

import { BrandLogo } from "@/components/shared/brand-logo";
import { PremiumBackground } from "@/components/shared/premium-background";

export function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen bg-slate-950 px-4 py-8 text-slate-100 sm:px-6">
      <PremiumBackground />
      <div className="mx-auto flex w-full max-w-6xl justify-between">
        <BrandLogo />
        <Link href="/" className="text-sm text-slate-300 hover:text-white">
          Voltar para landing
        </Link>
      </div>

      <div className="mx-auto mt-10 grid w-full max-w-6xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="hidden rounded-[32px] border border-white/12 bg-gradient-to-br from-cyan-400/18 via-slate-900 to-blue-900/40 p-8 lg:block">
          <p className="text-xs uppercase tracking-[0.2em] text-cyan-200">Radar Aviator</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white">{title}</h1>
          <p className="mt-4 max-w-lg text-slate-300">{subtitle}</p>
          <ul className="mt-8 space-y-3 text-sm text-slate-300">
            <li>• Fluxo rápido de upload, OCR e revisão manual</li>
            <li>• Relatórios com Risk Score, faixas e simulação por cenário</li>
            <li>• Arquitetura pronta para escalar como SaaS real</li>
          </ul>
        </section>

        <section className="rounded-[28px] border border-white/15 bg-white/[0.05] p-6 shadow-[0_30px_80px_rgba(2,6,23,0.6)] backdrop-blur-xl sm:p-8">
          {children}
        </section>
      </div>
    </div>
  );
}

