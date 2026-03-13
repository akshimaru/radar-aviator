import Link from "next/link";

import { PLAN_DEFINITIONS } from "@/lib/constants";
import { Button } from "@/components/ui/button";

export function PricingPreviewSection() {
  return (
    <section id="planos" className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3">
        <p className="text-xs uppercase tracking-[0.22em] text-cyan-200">Planos</p>
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Escale da validação ao uso contínuo
        </h2>
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {PLAN_DEFINITIONS.map((plan) => {
          const popular = plan.slug === "premium";
          return (
            <article
              key={plan.slug}
              className={`rounded-3xl border p-6 backdrop-blur ${
                popular
                  ? "border-cyan-300/40 bg-cyan-400/10 shadow-[0_18px_50px_rgba(6,182,212,0.2)]"
                  : "border-white/12 bg-white/[0.04]"
              }`}
            >
              {plan.badge ? (
                <span className="rounded-full border border-white/20 bg-white/10 px-2 py-1 text-xs text-slate-200">
                  {plan.badge}
                </span>
              ) : null}

              <h3 className="mt-4 text-2xl font-semibold text-white">{plan.name}</h3>
              <p className="mt-2 text-3xl font-semibold text-cyan-200">
                {plan.priceMonthly === 0 ? "R$0" : `R$${plan.priceMonthly}`}
                <span className="ml-1 text-sm font-normal text-slate-400">/mês</span>
              </p>

              <ul className="mt-5 space-y-2 text-sm text-slate-300">
                {plan.features.map((feature) => (
                  <li key={feature}>• {feature}</li>
                ))}
              </ul>

              <Button
                asChild
                className={`mt-6 w-full rounded-xl ${
                  popular
                    ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950"
                    : "bg-white/10 text-slate-100 hover:bg-white/20"
                }`}
              >
                <Link href="/pricing">Escolher plano</Link>
              </Button>
            </article>
          );
        })}
      </div>
    </section>
  );
}

