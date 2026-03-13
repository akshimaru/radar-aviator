import { buildAnalysisResult } from "@/lib/aviator/analyze-pipeline";
import { MOCK_ANALYSES } from "@/lib/mock/analyses";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/server/prisma";
import type { AnalysisResult } from "@/types/domain";

const ENABLE_DB = process.env.ENABLE_DB === "true";

interface MemoryStore {
  analyses: AnalysisResult[];
}

const globalStore = globalThis as unknown as {
  radarStore?: MemoryStore;
};

const store =
  globalStore.radarStore ?? {
    analyses: [...MOCK_ANALYSES],
  };

if (!globalStore.radarStore) {
  globalStore.radarStore = store;
}

export interface CreateAnalysisInput {
  multipliers: number[];
  ocrConfidence: number;
  manualEdited: boolean;
  sourceImageName?: string;
  sourceImageUrl?: string;
  userId?: string;
}

function mapDbAnalysisToDomain(record: {
  id: string;
  sourceImageName: string | null;
  sourceImageUrl: string | null;
  multipliers: unknown;
  metrics: unknown;
  riskScore: number;
  riskLabel: string;
  simulation: unknown;
  summary: string;
  ocrConfidence: number;
  manualEdited: boolean;
  createdAt: Date;
  shareToken: string | null;
}): AnalysisResult {
  return {
    id: record.id,
    sourceImageName: record.sourceImageName ?? undefined,
    sourceImageUrl: record.sourceImageUrl ?? undefined,
    multipliers: Array.isArray(record.multipliers) ? (record.multipliers as number[]) : [],
    metrics: record.metrics as AnalysisResult["metrics"],
    riskScore: record.riskScore,
    riskLabel: record.riskLabel as AnalysisResult["riskLabel"],
    simulation: record.simulation as AnalysisResult["simulation"],
    summary: record.summary,
    ocrConfidence: record.ocrConfidence,
    manualEdited: record.manualEdited,
    createdAt: record.createdAt.toISOString(),
    shareToken: record.shareToken ?? `share_${record.id}`,
  };
}

export async function listAnalyses(userId?: string): Promise<AnalysisResult[]> {
  if (ENABLE_DB) {
    const records = await prisma.analysis.findMany({
      where: userId ? { userId } : undefined,
      orderBy: { createdAt: "desc" },
      take: 50,
    });

    return records.map(mapDbAnalysisToDomain);
  }

  return [...store.analyses].sort((a, b) =>
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

export async function getAnalysisById(id: string): Promise<AnalysisResult | null> {
  if (ENABLE_DB) {
    const record = await prisma.analysis.findUnique({ where: { id } });
    return record ? mapDbAnalysisToDomain(record) : null;
  }

  return store.analyses.find((analysis) => analysis.id === id) ?? null;
}

export async function createAnalysis(input: CreateAnalysisInput): Promise<AnalysisResult> {
  const analysis = buildAnalysisResult({
    id: `ana_${crypto.randomUUID()}`,
    multipliers: input.multipliers,
    ocrConfidence: input.ocrConfidence,
    manualEdited: input.manualEdited,
    sourceImageName: input.sourceImageName,
    sourceImageUrl: input.sourceImageUrl,
  });

  if (ENABLE_DB) {
    const persisted = await prisma.analysis.create({
      data: {
        id: analysis.id,
        userId: input.userId,
        sourceImageName: analysis.sourceImageName,
        sourceImageUrl: analysis.sourceImageUrl,
        multipliers: analysis.multipliers as unknown as Prisma.InputJsonValue,
        metrics: analysis.metrics as unknown as Prisma.InputJsonValue,
        riskScore: analysis.riskScore,
        riskLabel: analysis.riskLabel,
        simulation: analysis.simulation as unknown as Prisma.InputJsonValue,
        summary: analysis.summary,
        ocrConfidence: analysis.ocrConfidence,
        manualEdited: analysis.manualEdited,
        shareToken: analysis.shareToken,
      },
    });

    return mapDbAnalysisToDomain(persisted);
  }

  store.analyses.unshift(analysis);
  return analysis;
}

export async function getAdminSnapshot() {
  const analyses = await listAnalyses();

  const last24h = analyses.filter((analysis) => {
    const createdAt = new Date(analysis.createdAt).getTime();
    return Date.now() - createdAt <= 24 * 60 * 60 * 1000;
  });

  const averageRisk =
    analyses.length > 0
      ? Number(
          (
            analyses.reduce((total, analysis) => total + analysis.riskScore, 0) / analyses.length
          ).toFixed(1),
        )
      : 0;

  return {
    totalAnalyses: analyses.length,
    analysesLast24h: last24h.length,
    averageRisk,
    topRiskCount: analyses.filter((analysis) => analysis.riskLabel === "Extremo").length,
  };
}

