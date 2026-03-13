import { PLAN_DEFINITIONS } from "@/lib/constants";

export function getPlanBySlug(slug: string) {
  return PLAN_DEFINITIONS.find((plan) => plan.slug === slug) ?? null;
}

export function canRunAnalysis(planSlug: string, monthlyUsage: number) {
  const plan = getPlanBySlug(planSlug);
  if (!plan) return false;
  if (plan.analysisLimit === null) return true;
  return monthlyUsage < plan.analysisLimit;
}

export function getUpgradeMessage(planSlug: string) {
  if (planSlug === "free") {
    return "Atualize para Premium para liberar hist�rico completo e an�lises ilimitadas.";
  }

  return "Seu plano j� permite an�lises avan�adas.";
}
