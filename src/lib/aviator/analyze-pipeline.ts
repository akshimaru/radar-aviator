import { buildMetrics, buildNarrativeSummary, buildRiskScore } from "@/lib/services/analysis.service";
import { runProbabilisticSimulation } from "@/lib/services/simulation.service";
import type { AnalysisResult } from "@/types/domain";

interface BuildAnalysisInput {
  id: string;
  multipliers: number[];
  ocrConfidence?: number;
  manualEdited?: boolean;
  sourceImageName?: string;
  sourceImageUrl?: string;
  createdAt?: string;
  shareToken?: string;
}

export function buildAnalysisResult(input: BuildAnalysisInput): AnalysisResult {
  const metrics = buildMetrics(input.multipliers);
  const { riskScore, label } = buildRiskScore(metrics);
  const simulation = runProbabilisticSimulation(metrics);

  return {
    id: input.id,
    multipliers: input.multipliers,
    metrics,
    riskScore,
    riskLabel: label,
    summary: buildNarrativeSummary(metrics, riskScore, label),
    simulation,
    ocrConfidence: input.ocrConfidence ?? 0,
    manualEdited: Boolean(input.manualEdited),
    sourceImageName: input.sourceImageName,
    sourceImageUrl: input.sourceImageUrl,
    createdAt: input.createdAt ?? new Date().toISOString(),
    shareToken: input.shareToken ?? crypto.randomUUID(),
  };
}

