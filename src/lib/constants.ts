import type { PlanDefinition } from "@/types/domain";

export const APP_NAME = "Radar Aviator";

export const RISK_LABELS = {
  LOW: "Baixo risco",
  MEDIUM: "Médio risco",
  HIGH: "Alto risco",
  EXTREME: "Extremo",
} as const;

export const DISTRIBUTION_RANGES = [
  { key: "below_1_20", label: "Abaixo de 1.20x", min: Number.NEGATIVE_INFINITY, max: 1.2 },
  { key: "from_1_20_to_1_99", label: "1.20x a 1.99x", min: 1.2, max: 2 },
  { key: "from_2_00_to_4_99", label: "2.00x a 4.99x", min: 2, max: 5 },
  { key: "from_5_00", label: "5.00x ou mais", min: 5, max: Number.POSITIVE_INFINITY },
] as const;

export const DEFAULT_SIMULATION_RUNS = 3000;

export const PLAN_DEFINITIONS: PlanDefinition[] = [
  {
    slug: "free",
    name: "Starter",
    priceMonthly: 0,
    badge: "Grátis",
    analysisLimit: 10,
    features: [
      "Até 10 análises por mês",
      "Leitura OCR com revisão manual",
      "Risk Score e distribuição por faixas",
      "Histórico dos últimos 7 dias",
    ],
  },
  {
    slug: "premium",
    name: "Premium",
    priceMonthly: 49,
    badge: "Mais popular",
    analysisLimit: null,
    features: [
      "Análises ilimitadas",
      "Histórico completo e filtros avançados",
      "Simulações probabilísticas detalhadas",
      "Compartilhamento visual de resultado",
      "Prioridade no processamento OCR",
    ],
  },
  {
    slug: "team",
    name: "Team",
    priceMonthly: 129,
    badge: "Escala",
    analysisLimit: null,
    features: [
      "Tudo do Premium",
      "Múltiplos usuários por workspace",
      "Painel administrativo avançado",
      "Webhooks e exportação CSV",
      "Onboarding técnico dedicado",
    ],
  },
];

export const RESPONSIBILITY_NOTICE =
  "Esta leitura representa uma análise estatística do histórico recente. Não é recomendação financeira nem previsão garantida de resultados futuros.";

