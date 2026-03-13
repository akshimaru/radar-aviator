import { DISTRIBUTION_RANGES, RISK_LABELS } from "@/lib/constants";
import type { AnalysisMetrics, RiskLabel } from "@/types/domain";

function mean(values: number[]) {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function median(values: number[]) {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);

  if (sorted.length % 2 === 0) {
    return (sorted[mid - 1] + sorted[mid]) / 2;
  }

  return sorted[mid];
}

function standardDeviation(values: number[], valueMean: number) {
  if (values.length <= 1) {
    return 0;
  }

  const variance =
    values.reduce((acc, value) => acc + Math.pow(value - valueMean, 2), 0) / values.length;

  return Math.sqrt(variance);
}

function longestStreak(values: number[], predicate: (value: number) => boolean) {
  let current = 0;
  let longest = 0;

  for (const value of values) {
    if (predicate(value)) {
      current += 1;
      longest = Math.max(longest, current);
    } else {
      current = 0;
    }
  }

  return longest;
}

export function buildMetrics(values: number[]): AnalysisMetrics {
  if (values.length === 0) {
    return {
      totalRounds: 0,
      mean: 0,
      median: 0,
      min: 0,
      max: 0,
      standardDeviation: 0,
      volatilityScore: 0,
      lowDensity: 0,
      longestLowStreak: 0,
      longestAboveTwoStreak: 0,
      highPeaksRecent: 0,
      distribution: DISTRIBUTION_RANGES.map((range) => ({
        key: range.key,
        label: range.label,
        count: 0,
        percentage: 0,
      })),
    };
  }

  const valueMean = mean(values);
  const valueMedian = median(values);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const deviation = standardDeviation(values, valueMean);

  const totalRounds = values.length;
  const belowTwo = values.filter((value) => value < 2).length;
  const lowDensity = Number(((belowTwo / totalRounds) * 100).toFixed(2));
  const volatilityScore = Math.min(
    100,
    Number(((deviation / Math.max(valueMean, 0.8)) * 65).toFixed(2)),
  );

  const distribution = DISTRIBUTION_RANGES.map((range) => {
    const count = values.filter((value) => value >= range.min && value < range.max).length;
    return {
      key: range.key,
      label: range.label,
      count,
      percentage: Number(((count / totalRounds) * 100).toFixed(2)),
    };
  });

  const longestLowStreak = longestStreak(values, (value) => value < 2);
  const longestAboveTwoStreak = longestStreak(values, (value) => value >= 2);
  const highPeaksRecent = values.slice(-10).filter((value) => value >= 5).length;

  return {
    totalRounds,
    mean: Number(valueMean.toFixed(2)),
    median: Number(valueMedian.toFixed(2)),
    min: Number(min.toFixed(2)),
    max: Number(max.toFixed(2)),
    standardDeviation: Number(deviation.toFixed(2)),
    volatilityScore,
    lowDensity,
    longestLowStreak,
    longestAboveTwoStreak,
    highPeaksRecent,
    distribution,
  };
}

export function buildRiskScore(metrics: AnalysisMetrics) {
  const instabilityByLows = metrics.lowDensity;
  const instabilityByVolatility = metrics.volatilityScore;
  const instabilityByStreaks = Math.min(100, metrics.longestLowStreak * 11);
  const instabilityByPeaks = Math.min(100, metrics.highPeaksRecent * 13);

  const riskScore = Math.round(
    instabilityByLows * 0.35 +
      instabilityByVolatility * 0.3 +
      instabilityByStreaks * 0.2 +
      instabilityByPeaks * 0.15,
  );

  const label = riskScoreToLabel(riskScore);

  return {
    riskScore,
    label,
  };
}

export function riskScoreToLabel(score: number): RiskLabel {
  if (score < 30) {
    return RISK_LABELS.LOW;
  }

  if (score < 55) {
    return RISK_LABELS.MEDIUM;
  }

  if (score < 75) {
    return RISK_LABELS.HIGH;
  }

  return RISK_LABELS.EXTREME;
}

export function buildNarrativeSummary(metrics: AnalysisMetrics, riskScore: number, label: RiskLabel) {
  const peaks = metrics.highPeaksRecent;
  const lowTrend = metrics.lowDensity >= 65 ? "predominância de rodadas curtas" : "distribuição equilibrada";
  const volatilityText =
    metrics.volatilityScore >= 60 ? "volatilidade elevada" : "volatilidade moderada";
  const peaksText = peaks >= 2 ? "com picos altos recentes" : "com poucos picos altos recentes";

  return `A leitura recente indica ${lowTrend}, ${volatilityText} e ${peaksText}. O Risk Score ficou em ${riskScore}/100 (${label}), sugerindo um cenário de risco estatístico ${label.toLowerCase()} para as próximas entradas.`;
}

