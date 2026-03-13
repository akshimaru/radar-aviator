import { DEFAULT_SIMULATION_RUNS } from "@/lib/constants";
import type { AnalysisMetrics, SimulationSummary } from "@/types/domain";

type SampleBucket = "below2" | "between2and499" | "above5";

function buildWeights(metrics: AnalysisMetrics) {
  const belowTwo = metrics.distribution
    .filter((item) => item.key === "below_1_20" || item.key === "from_1_20_to_1_99")
    .reduce((sum, item) => sum + item.percentage, 0);

  const betweenTwoAnd499 = metrics.distribution.find(
    (item) => item.key === "from_2_00_to_4_99",
  )?.percentage;

  const aboveFive = metrics.distribution.find((item) => item.key === "from_5_00")?.percentage;

  const fallback = 100 - (belowTwo + (betweenTwoAnd499 ?? 0) + (aboveFive ?? 0));

  return [
    { bucket: "below2" as const, weight: Math.max(0, belowTwo) },
    { bucket: "between2and499" as const, weight: Math.max(0, (betweenTwoAnd499 ?? 0) + fallback) },
    { bucket: "above5" as const, weight: Math.max(0, aboveFive ?? 0) },
  ];
}

function drawBucket(weights: Array<{ bucket: SampleBucket; weight: number }>): SampleBucket {
  const totalWeight = weights.reduce((sum, item) => sum + item.weight, 0) || 1;
  const random = Math.random() * totalWeight;

  let cursor = 0;
  for (const weight of weights) {
    cursor += weight.weight;
    if (random <= cursor) {
      return weight.bucket;
    }
  }

  return "between2and499";
}

export function runProbabilisticSimulation(
  metrics: AnalysisMetrics,
  rounds = 10,
  runs = DEFAULT_SIMULATION_RUNS,
): SimulationSummary {
  const weights = buildWeights(metrics);

  let countAtLeastOneAboveFive = 0;
  let countSixOrMoreBelowTwo = 0;
  let countShortPredominance = 0;

  let belowTwoTotal = 0;
  let betweenTwoAnd499Total = 0;
  let aboveFiveTotal = 0;

  for (let run = 0; run < runs; run += 1) {
    let runBelowTwo = 0;
    let runAboveFive = 0;

    for (let round = 0; round < rounds; round += 1) {
      const bucket = drawBucket(weights);

      if (bucket === "below2") {
        runBelowTwo += 1;
        belowTwoTotal += 1;
      } else if (bucket === "above5") {
        runAboveFive += 1;
        aboveFiveTotal += 1;
      } else {
        betweenTwoAnd499Total += 1;
      }
    }

    if (runAboveFive >= 1) {
      countAtLeastOneAboveFive += 1;
    }

    if (runBelowTwo >= 6) {
      countSixOrMoreBelowTwo += 1;
    }

    if (runBelowTwo >= 7) {
      countShortPredominance += 1;
    }
  }

  const toProbability = (value: number) => Number(((value / runs) * 100).toFixed(1));

  return {
    runs,
    roundsSimulated: rounds,
    averagePerRange: [
      {
        range: "Abaixo de 2x",
        expectedRounds: Number((belowTwoTotal / runs).toFixed(2)),
      },
      {
        range: "2x a 4.99x",
        expectedRounds: Number((betweenTwoAnd499Total / runs).toFixed(2)),
      },
      {
        range: "5x ou mais",
        expectedRounds: Number((aboveFiveTotal / runs).toFixed(2)),
      },
    ],
    scenarios: [
      {
        id: "at-least-one-above-five",
        label: "Chance de pelo menos 1 rodada acima de 5x",
        probability: toProbability(countAtLeastOneAboveFive),
        description: "Indica a frequência de aparição de picos altos na próxima janela de 10 rodadas.",
      },
      {
        id: "six-or-more-below-two",
        label: "Chance de 6 ou mais rodadas abaixo de 2x",
        probability: toProbability(countSixOrMoreBelowTwo),
        description: "Mede pressão de rodadas curtas em sequência no curto prazo.",
      },
      {
        id: "predominance-short-rounds",
        label: "Chance de predominância de rodadas curtas",
        probability: toProbability(countShortPredominance),
        description: "Mostra probabilidade de cenário com 7+ resultados abaixo de 2x.",
      },
    ],
  };
}

