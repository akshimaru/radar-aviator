import Link from "next/link";

import { MarketingHeader } from "@/components/layout/marketing-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { PremiumBackground } from "@/components/shared/premium-background";
import { PLAN_DEFINITIONS } from "@/lib/constants";
import { Button } from "@/components/ui/button";

export default function PricingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <PremiumBackground />
      <MarketingHeader />

      <main className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs uppercase tracking-[0.22em] text-cyan-200">Planos e cobrança</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Estrutura pronta para monetização real
          </h1>
          <p className="mt-4 text-slate-300">
            Plano grátis para testar o fluxo e plano premium para escalar volume, histórico completo e relatórios avançados.
          </p>
        </div>

        <section className="mt-12 grid gap-4 lg:grid-cols-3">
          {PLAN_DEFINITIONS.map((plan) => {
            const popular = plan.slug === "premium";
            return (
              <article
                key={plan.slug}
                className={`rounded-3xl border p-6 ${
                  popular
                    ? "border-cyan-300/40 bg-cyan-400/10 shadow-[0_25px_70px_rgba(6,182,212,0.22)]"
                    : "border-white/12 bg-white/[0.04]"
                }`}
              >
                {plan.badge ? (
                  <span className="rounded-full border border-white/20 bg-white/10 px-2 py-1 text-xs text-slate-200">
                    {plan.badge}
                  </span>
                ) : null}
                <h2 className="mt-4 text-2xl font-semibold text-white">{plan.name}</h2>
                <p className="mt-2 text-4xl font-semibold text-cyan-200">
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
                  <Link href="/signup">
                    {plan.slug === "free" ? "Começar grátis" : "Selecionar plano"}
                  </Link>
                </Button>
              </article>
            );
          })}
        </section>

        <div className="mt-8 rounded-2xl border border-white/12 bg-white/[0.04] p-5 text-sm text-slate-300">
          Pronto para integrar gateway de pagamento (Stripe, Pagar.me ou Asaas) via webhook de assinatura e
          atualização de status no banco.
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

