"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Loader2, Radar, ScanSearch } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { saveAnalysis } from "@/lib/http";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";

interface PendingAnalysis {
  multipliers: number[];
  ocrConfidence: number;
  manualEdited: boolean;
  sourceImageName?: string;
  sourceImageUrl?: string;
}

const STEPS = [
  { icon: ScanSearch, label: "Validando multiplicadores" },
  { icon: BrainCircuit, label: "Calculando métricas e volatilidade" },
  { icon: Radar, label: "Executando simulação probabilística" },
];

export function ProcessingScreen() {
  const router = useRouter();
  const [progress, setProgress] = useState(6);
  const [step, setStep] = useState(0);
  const [missingPayload, setMissingPayload] = useState(false);
  const [processing, setProcessing] = useState(true);
  const hasStarted = useRef(false);

  useEffect(() => {
    if (hasStarted.current) return;
    hasStarted.current = true;

    const raw = sessionStorage.getItem("radar-aviator:pending-analysis");
    if (!raw) {
      setMissingPayload(true);
      setProcessing(false);
      return;
    }

    const payload = JSON.parse(raw) as PendingAnalysis;

    const timer = setInterval(() => {
      setProgress((current) => Math.min(92, current + 7));
      setStep((current) => (current + 1) % STEPS.length);
    }, 500);

    const process = async () => {
      try {
        const saved = await saveAnalysis(payload);
        setProgress(100);
        sessionStorage.removeItem("radar-aviator:pending-analysis");
        setTimeout(() => {
          router.replace(`/dashboard/result/${saved.id}`);
        }, 450);
      } catch {
        toast.error("Falha ao processar análise.");
        setProcessing(false);
      } finally {
        clearInterval(timer);
      }
    };

    void process();

    return () => clearInterval(timer);
  }, [router]);

  if (missingPayload) {
    return (
      <Card className="mx-auto max-w-xl border-white/12 bg-white/[0.04]">
        <CardHeader>
          <CardTitle className="text-slate-100">Nenhuma análise pendente</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-slate-300">Envie um print primeiro para iniciar o processamento.</p>
          <Button asChild className="mt-4 bg-cyan-400 text-slate-950 hover:bg-cyan-300">
            <Link href="/dashboard/upload">Ir para upload</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <Card className="border-white/12 bg-white/[0.04]">
          <CardHeader>
            <CardTitle className="text-2xl text-slate-100">Processando leitura estatística</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-slate-200">
              <Loader2 className="h-5 w-5 animate-spin text-cyan-300" />
              <span>{processing ? STEPS[step]?.label : "Finalizado"}</span>
            </div>
            <Progress value={progress} className="h-2 bg-white/10" />
            <p className="text-sm text-slate-400">
              Estamos gerando uma análise de risco com distribuição, volatilidade e simulação das próximas 10 rodadas por faixa.
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

