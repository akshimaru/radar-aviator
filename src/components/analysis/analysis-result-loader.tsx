"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { fetchAnalysisById } from "@/lib/http";
import type { AnalysisResult } from "@/types/domain";
import { AnalysisResultView } from "@/components/analysis/analysis-result-view";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function AnalysisResultLoader({ id }: { id: string }) {
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetchAnalysisById(id);
        setAnalysis(response.analysis);
      } catch {
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };

    void load();
  }, [id]);

  if (loading) {
    return <Skeleton className="h-[520px] rounded-3xl bg-white/10" />;
  }

  if (notFound || !analysis) {
    return (
      <Card className="border-white/12 bg-white/[0.04]">
        <CardContent className="space-y-4 p-6 text-slate-300">
          <p>Análise não encontrada.</p>
          <Button asChild className="bg-cyan-400 text-slate-950 hover:bg-cyan-300">
            <Link href="/dashboard/upload">Gerar nova análise</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return <AnalysisResultView analysis={analysis} />;
}

