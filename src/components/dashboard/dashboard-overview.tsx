"use client";

import { BarChart3, Rocket, ShieldAlert, Timer } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { listAnalysisHistory } from "@/lib/http";
import { formatDateTime } from "@/lib/formatters";
import type { AnalysisResult } from "@/types/domain";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function DashboardOverview() {
  const [items, setItems] = useState<AnalysisResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await listAnalysisHistory();
        setItems(response.analyses);
      } finally {
        setLoading(false);
      }
    };

    void load();
  }, []);

  const stats = useMemo(() => {
    const total = items.length;
    const averageRisk =
      total > 0 ? Math.round(items.reduce((sum, item) => sum + item.riskScore, 0) / total) : 0;
    const highRisk = items.filter((item) => item.riskScore >= 75).length;

    return {
      total,
      averageRisk,
      highRisk,
      lastAt: items[0]?.createdAt,
    };
  }, [items]);

  if (loading) {
    return <Skeleton className="h-60 rounded-3xl bg-white/10" />;
  }

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-white/12 bg-gradient-to-br from-slate-900 to-cyan-950/55 p-6">
        <p className="text-xs uppercase tracking-[0.22em] text-cyan-200">Dashboard</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">Visão geral do Radar Aviator</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          Acompanhe o comportamento recente das rodadas analisadas e identifique cenários com maior risco
          estatístico.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <Button asChild className="rounded-xl bg-cyan-400 text-slate-950 hover:bg-cyan-300">
            <Link href="/dashboard/upload">
              <Rocket className="mr-2 h-4 w-4" />
              Nova análise
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="rounded-xl border-white/20 bg-white/5 text-slate-100 hover:bg-white/10"
          >
            <Link href="/dashboard/history">Abrir histórico</Link>
          </Button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={BarChart3} label="Total de análises" value={String(stats.total)} />
        <StatCard icon={ShieldAlert} label="Média de Risk Score" value={`${stats.averageRisk}/100`} />
        <StatCard icon={ShieldAlert} label="Análises em risco extremo" value={String(stats.highRisk)} />
        <StatCard
          icon={Timer}
          label="Última leitura"
          value={stats.lastAt ? formatDateTime(stats.lastAt) : "-"}
        />
      </section>

      <Card className="border-white/12 bg-white/[0.04]">
        <CardHeader>
          <CardTitle className="text-slate-100">Últimas análises</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {items.slice(0, 4).map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-3 rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 sm:flex-row sm:items-center"
            >
              <div>
                <p className="text-sm font-medium text-slate-100">{item.sourceImageName ?? item.id}</p>
                <p className="text-xs text-slate-500">{formatDateTime(item.createdAt)}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="rounded-lg bg-white/10 px-2 py-1 text-xs text-slate-200">{item.riskLabel}</span>
                <Button asChild size="sm" className="bg-cyan-400 text-slate-950 hover:bg-cyan-300">
                  <Link href={`/dashboard/result/${item.id}`}>Ver</Link>
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function StatCard({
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

