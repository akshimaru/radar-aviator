"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, CalendarClock, History, Search } from "lucide-react";
import Link from "next/link";

import { formatDateTime } from "@/lib/formatters";
import { listAnalysisHistory } from "@/lib/http";
import type { AnalysisResult } from "@/types/domain";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";

export function HistoryList() {
  const [items, setItems] = useState<AnalysisResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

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

  const filtered = useMemo(() => {
    if (!query.trim()) return items;
    const normalized = query.toLowerCase();

    return items.filter((item) => {
      return (
        item.riskLabel.toLowerCase().includes(normalized) ||
        item.sourceImageName?.toLowerCase().includes(normalized) ||
        item.id.toLowerCase().includes(normalized)
      );
    });
  }, [items, query]);

  if (loading) {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className="h-36 rounded-2xl bg-white/10" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="relative max-w-sm">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
        <Input
          placeholder="Filtrar por risco, id ou arquivo"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="border-white/10 bg-white/[0.04] pl-9 text-slate-100"
        />
      </div>

      {filtered.length === 0 ? (
        <Card className="border-white/12 bg-white/[0.04]">
          <CardContent className="flex items-center gap-3 p-6 text-sm text-slate-300">
            <History className="h-5 w-5 text-slate-500" />
            Nenhuma análise encontrada com esse filtro.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((analysis) => (
            <Card key={analysis.id} className="border-white/12 bg-white/[0.04]">
              <CardHeader className="space-y-1">
                <CardTitle className="text-lg text-slate-100">Risk Score {analysis.riskScore}</CardTitle>
                <p className="text-xs text-slate-400">{analysis.sourceImageName ?? analysis.id}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <Badge className="border-white/20 bg-white/10 text-slate-100">{analysis.riskLabel}</Badge>
                  <Badge className="border-white/20 bg-white/10 text-slate-100">
                    {analysis.metrics.totalRounds} rodadas
                  </Badge>
                  <Badge className="border-white/20 bg-white/10 text-slate-100">
                    OCR {Math.round(analysis.ocrConfidence * 100)}%
                  </Badge>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <CalendarClock className="h-3.5 w-3.5" />
                  {formatDateTime(analysis.createdAt)}
                </div>

                <Button asChild className="w-full rounded-xl bg-cyan-400 text-slate-950 hover:bg-cyan-300">
                  <Link href={`/dashboard/result/${analysis.id}`}>
                    Abrir análise
                    <ArrowUpRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

