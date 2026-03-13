import { buildAnalysisResult } from "@/lib/aviator/analyze-pipeline";
import type { AnalysisResult, UserProfile } from "@/types/domain";

const samples = [
  {
    id: "ana_001",
    createdAt: "2026-03-11T20:20:00.000Z",
    multipliers: [1.04, 1.18, 1.31, 2.25, 1.12, 4.88, 1.21, 1.09, 2.67, 1.4, 5.92, 1.06, 1.84, 3.12],
    imageName: "aviator-session-11-mar.png",
    confidence: 0.88,
  },
  {
    id: "ana_002",
    createdAt: "2026-03-10T22:05:00.000Z",
    multipliers: [1.01, 1.09, 1.15, 1.23, 1.48, 1.61, 1.95, 2.08, 2.71, 1.14, 1.22, 6.4, 1.12, 1.44],
    imageName: "aviator-session-10-mar.png",
    confidence: 0.81,
  },
  {
    id: "ana_003",
    createdAt: "2026-03-09T18:40:00.000Z",
    multipliers: [2.32, 2.81, 3.24, 1.27, 1.38, 1.5, 5.26, 8.4, 1.19, 2.49, 3.51, 1.11],
    imageName: "aviator-session-09-mar.png",
    confidence: 0.9,
  },
];

export const MOCK_ANALYSES: AnalysisResult[] = samples.map((sample) =>
  buildAnalysisResult({
    id: sample.id,
    multipliers: sample.multipliers,
    ocrConfidence: sample.confidence,
    sourceImageName: sample.imageName,
    createdAt: sample.createdAt,
    shareToken: `share_${sample.id}`,
  }),
);

export const MOCK_CURRENT_USER: UserProfile = {
  id: "usr_001",
  name: "Lucas Mendes",
  email: "lucas@radaraviator.io",
  role: "USER",
  planSlug: "premium",
};

export const MOCK_ADMIN_USER: UserProfile = {
  id: "adm_001",
  name: "Admin Radar",
  email: "admin@radaraviator.io",
  role: "ADMIN",
  planSlug: "team",
};

