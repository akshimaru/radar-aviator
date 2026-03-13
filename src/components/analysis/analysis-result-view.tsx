"use client";

import { motion } from "framer-motion";
import { Copy, Gauge, RefreshCcw, Save, Share2 } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, XAxis, YAxis } from "recharts";

import { RESPONSIBILITY_NOTICE } from "@/lib/constants";
import { formatDateTime, formatMultiplier, formatPercent, toScoreColor } from "@/lib/formatters";
import type { AnalysisResult } from "@/types/domain";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";

const chartConfig = {
  value: {
    label: "Valor",
    color: "var(--chart-1)",
  },
  percentage: {
    label: "Percentual",
    color: "var(--chart-2)",
  },
};

const PIE_COLORS = ["#22d3ee", "#38bdf8", "#60a5fa", "#818cf8"];

export function AnalysisResultView({ analysis }: { analysis: AnalysisResult }) {
  const [saving, setSaving] = useState(false);

  const multiplierTimeline = useMemo(
    () =>
      analysis.multipliers.map((value, index) => ({
        round: index + 1,
        value,
      })),
    [analysis.multipliers],
  );

  const handleCopyShare = async () => {
    const shareUrl = `${window.location.origin}/dashboard/result/${analysis.id}?share=${analysis.shareToken}`;
    await navigator.clipboard.writeText(shareUrl);
    toast.success("Link de compartilhamento copiado.");
  };

  const handleSaveAgain = async () => {
    try {
      setSaving(true);
      const response = await fetch("/api/analyses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          multipliers: analysis.multipliers,
          ocrConfidence: analysis.ocrConfidence,
          manualEdited: analysis.manualEdited,
          sourceImageName: analysis.sourceImageName,
          sourceImageUrl: analysis.sourceImageUrl,
        }),
      });

      if (!response.ok) {
        throw new Error();
      }

      toast.success("Análise salva no histórico.");
    } catch {
      toast.error("Não foi possível salvar agora.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="rounded-3xl border border-white/12 bg-gradient-to-br from-slate-900 to-cyan-950/55 p-6 md:p-8"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-cyan-200">Relatório de risco</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Leitura de padrão recente finalizada
            </h1>
            <p className="mt-3 max-w-3xl text-sm text-slate-300">{analysis.summary}</p>
            <p className="mt-3 text-xs text-slate-400">Gerado em {formatDateTime(analysis.createdAt)}</p>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/[0.05] p-5 text-center">
            <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Risk Score</p>
            <p className={`mt-2 text-5xl font-semibold ${toScoreColor(analysis.riskScore)}`}>
              {analysis.riskScore}
            </p>
            <Badge className="mt-2 border-white/20 bg-white/10 text-slate-100">{analysis.riskLabel}</Badge>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild className="rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950">
            <Link href="/dashboard/upload">
              <RefreshCcw className="mr-2 h-4 w-4" />
              Nova análise
            </Link>
          </Button>

          <Dialog>
            <DialogTrigger
              render={
                <Button variant="outline" className="rounded-xl border-white/20 bg-white/5 text-slate-100" />
              }
            >
              <Share2 className="mr-2 h-4 w-4" />
              Compartilhar resultado
            </DialogTrigger>
            <DialogContent className="border-white/15 bg-slate-950 text-slate-100">
              <DialogHeader>
                <DialogTitle>Card de compartilhamento</DialogTitle>
              </DialogHeader>
              <div className="rounded-2xl border border-cyan-300/30 bg-cyan-400/10 p-4">
                <p className="text-xs uppercase tracking-[0.16em] text-cyan-200">Radar Aviator</p>
                <p className="mt-2 text-3xl font-semibold text-white">Risk Score {analysis.riskScore}</p>
                <p className="text-sm text-slate-200">Classificação: {analysis.riskLabel}</p>
                <p className="mt-4 text-xs text-slate-300">{analysis.summary}</p>
              </div>
              <Button onClick={handleCopyShare} className="bg-cyan-400 text-slate-950 hover:bg-cyan-300">
                <Copy className="mr-2 h-4 w-4" />
                Copiar link
              </Button>
            </DialogContent>
          </Dialog>

          <Button
            onClick={handleSaveAgain}
            disabled={saving}
            variant="outline"
            className="rounded-xl border-white/20 bg-white/5 text-slate-100"
          >
            <Save className="mr-2 h-4 w-4" />
            {saving ? "Salvando..." : "Salvar no histórico"}
          </Button>
        </div>
      </motion.section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Rodadas analisadas" value={analysis.metrics.totalRounds.toString()} />
        <MetricCard label="Média" value={formatMultiplier(analysis.metrics.mean)} />
        <MetricCard label="Mediana" value={formatMultiplier(analysis.metrics.median)} />
        <MetricCard label="Desvio padrão" value={analysis.metrics.standardDeviation.toFixed(2)} />
        <MetricCard label="Menor valor" value={formatMultiplier(analysis.metrics.min)} />
        <MetricCard label="Maior valor" value={formatMultiplier(analysis.metrics.max)} />
        <MetricCard label="Maior sequência baixa" value={`${analysis.metrics.longestLowStreak} rodadas`} />
        <MetricCard label="Maior sequência acima de 2x" value={`${analysis.metrics.longestAboveTwoStreak} rodadas`} />
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <Card className="border-white/12 bg-white/[0.04]">
          <CardHeader>
            <CardTitle className="text-slate-100">Distribuição por faixas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <ChartContainer config={chartConfig} className="h-[260px] w-full">
              <BarChart data={analysis.metrics.distribution}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="label" tickLine={false} axisLine={false} interval={0} tick={{ fontSize: 11 }} />
                <YAxis tickFormatter={(value) => `${value}%`} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="percentage" radius={8}>
                  {analysis.metrics.distribution.map((entry, index) => (
                    <Cell key={entry.key} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ChartContainer>

            {analysis.metrics.distribution.map((bucket) => (
              <div key={bucket.key} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm text-slate-300">
                  <span>{bucket.label}</span>
                  <span>{formatPercent(bucket.percentage)}</span>
                </div>
                <Progress value={bucket.percentage} className="h-1.5 bg-white/10" />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-white/12 bg-white/[0.04]">
          <CardHeader>
            <CardTitle className="text-slate-100">Timeline dos multiplicadores</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <LineChart data={multiplierTimeline} margin={{ left: 8, right: 8, top: 8, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="round" tickLine={false} axisLine={false} />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line
                  dataKey="value"
                  type="monotone"
                  stroke="var(--color-value)"
                  strokeWidth={2.5}
                  dot={false}
                  activeDot={{ r: 4 }}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.3fr_1fr]">
        <Card className="border-white/12 bg-white/[0.04]">
          <CardHeader>
            <CardTitle className="text-slate-100">Simulação estatística das próximas 10 rodadas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            {analysis.simulation.scenarios.map((scenario) => (
              <div key={scenario.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm text-slate-200">{scenario.label}</p>
                  <span className="text-lg font-semibold text-cyan-200">
                    {formatPercent(scenario.probability)}
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-400">{scenario.description}</p>
              </div>
            ))}

            <Separator className="bg-white/10" />

            <div className="grid gap-2 text-sm text-slate-300 sm:grid-cols-3">
              {analysis.simulation.averagePerRange.map((item) => (
                <div key={item.range} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                  <p className="text-xs text-slate-400">{item.range}</p>
                  <p className="mt-1 text-base font-medium text-slate-100">{item.expectedRounds} rodadas</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-white/12 bg-white/[0.04]">
          <CardHeader>
            <CardTitle className="text-slate-100">Lista de multiplicadores</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="max-h-[320px] space-y-2 overflow-y-auto pr-1">
              {analysis.multipliers.map((value, index) => (
                <div
                  key={`${value}-${index}`}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2"
                >
                  <span className="text-xs uppercase tracking-[0.14em] text-slate-500">R{index + 1}</span>
                  <span className="font-medium text-slate-100">{formatMultiplier(value)}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-xl border border-white/10 bg-slate-950/60 p-3 text-xs text-slate-400">
              <div className="mb-1 flex items-center gap-2 text-slate-300">
                <Gauge className="h-3.5 w-3.5" />
                Aviso de responsabilidade
              </div>
              {RESPONSIBILITY_NOTICE}
            </div>
          </CardContent>
        </Card>
      </section>

      <Card className="border-white/12 bg-white/[0.03]">
        <CardContent className="flex flex-wrap items-center gap-3 p-4 text-xs text-slate-400">
          <Badge className="border-white/20 bg-white/10 text-slate-200">
            OCR confiança: {Math.round(analysis.ocrConfidence * 100)}%
          </Badge>
          <Badge className="border-white/20 bg-white/10 text-slate-200">
            Edição manual: {analysis.manualEdited ? "Sim" : "Não"}
          </Badge>
          <span>Dados para leitura estatística. Não representa previsão garantida da próxima rodada.</span>
        </CardContent>
      </Card>
    </div>
  );
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <Card className="border-white/12 bg-white/[0.04]">
      <CardContent className="p-5">
        <p className="text-xs uppercase tracking-[0.14em] text-slate-500">{label}</p>
        <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
      </CardContent>
    </Card>
  );
}

