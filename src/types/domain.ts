export type RiskLabel = "Baixo risco" | "Médio risco" | "Alto risco" | "Extremo";

export type MultiplierRangeKey =
  | "below_1_20"
  | "from_1_20_to_1_99"
  | "from_2_00_to_4_99"
  | "from_5_00";

export interface RangeDistributionItem {
  key: MultiplierRangeKey;
  label: string;
  count: number;
  percentage: number;
}

export interface AnalysisMetrics {
  totalRounds: number;
  mean: number;
  median: number;
  min: number;
  max: number;
  standardDeviation: number;
  volatilityScore: number;
  lowDensity: number;
  longestLowStreak: number;
  longestAboveTwoStreak: number;
  highPeaksRecent: number;
  distribution: RangeDistributionItem[];
}

export interface SimulationScenario {
  id: string;
  label: string;
  probability: number;
  description: string;
}

export interface SimulationSummary {
  runs: number;
  roundsSimulated: number;
  averagePerRange: Array<{
    range: string;
    expectedRounds: number;
  }>;
  scenarios: SimulationScenario[];
}

export interface OcrToken {
  text: string;
  confidence: number;
}

export interface OcrResponse {
  rawText: string;
  tokens: OcrToken[];
  multipliers: number[];
  confidence: number;
  lowConfidence: boolean;
  source: "python-microservice" | "fallback";
}

export interface AnalysisResult {
  id: string;
  sourceImageName?: string;
  sourceImageUrl?: string;
  multipliers: number[];
  metrics: AnalysisMetrics;
  riskScore: number;
  riskLabel: RiskLabel;
  summary: string;
  simulation: SimulationSummary;
  ocrConfidence: number;
  manualEdited: boolean;
  createdAt: string;
  shareToken: string;
}

export interface PlanDefinition {
  slug: string;
  name: string;
  priceMonthly: number;
  badge?: string;
  analysisLimit: number | null;
  features: string[];
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: "USER" | "ADMIN";
  planSlug: string;
}

