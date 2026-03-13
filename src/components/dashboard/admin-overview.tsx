"use client";

import { Activity, Database, ShieldCheck, Users } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { PLAN_DEFINITIONS } from "@/lib/constants";
import { listAnalysisHistory } from "@/lib/http";
import type { AnalysisResult } from "@/types/domain";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function AdminOverview() {
  const [items, setItems] = useState<AnalysisResult[]>([]);

  useEffect(() => {
    const load = async () => {
      const response = await listAnalysisHistory();
      setItems(response.analyses);
    };

    void load();
  }, []);

  const metrics = useMemo(() => {
    const total = items.length;
    const extreme = items.filter((item) => item.riskLabel === "Extremo").length;
    const avg = total > 0 ? (items.reduce((sum, item) => sum + item.riskScore, 0) / total).toFixed(1) : "0";

    return {
      total,
      extreme,
      avg,
      users: 128,
      activePlans: PLAN_DEFINITIONS.length,
    };
  }, [items]);

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-white/12 bg-gradient-to-br from-slate-900 to-blue-950/60 p-6">
        <p className="text-xs uppercase tracking-[0.22em] text-cyan-200">Área administrativa</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">Controle operacional da plataforma</h1>
        <p className="mt-2 text-sm text-slate-300">
          Módulo pronto para evoluir com autenticação por papel, billing e observabilidade de uso.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <AdminCard icon={Database} label="Análises totais" value={String(metrics.total)} />
        <AdminCard icon={Activity} label="Média de risco" value={metrics.avg} />
        <AdminCard icon={ShieldCheck} label="Risco extremo" value={String(metrics.extreme)} />
        <AdminCard icon={Users} label="Usuários ativos (mock)" value={String(metrics.users)} />
      </section>

      <Card className="border-white/12 bg-white/[0.04]">
        <CardHeader>
          <CardTitle className="text-slate-100">Planos cadastrados</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {PLAN_DEFINITIONS.map((plan) => (
            <article key={plan.slug} className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
              <p className="text-sm font-medium text-slate-100">{plan.name}</p>
              <p className="mt-1 text-xs text-slate-500">Slug: {plan.slug}</p>
              <p className="mt-3 text-lg font-semibold text-cyan-200">
                {plan.priceMonthly === 0 ? "R$0" : `R$${plan.priceMonthly}`}/mês
              </p>
            </article>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function AdminCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <Card className="border-white/12 bg-white/[0.04]">
      <CardContent className="p-5">
        <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400/15 text-cyan-200">
          <Icon className="h-4 w-4" />
        </div>
        <p className="mt-4 text-xs uppercase tracking-[0.14em] text-slate-500">{label}</p>
        <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
      </CardContent>
    </Card>
  );
}

