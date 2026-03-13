export function formatMultiplier(value: number) {
  return `${value.toFixed(2)}x`;
}

export function formatPercent(value: number) {
  return `${value.toFixed(1)}%`;
}

export function formatDateTime(input: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(input));
}

export function toScoreColor(score: number) {
  if (score < 30) return "text-emerald-300";
  if (score < 55) return "text-amber-300";
  if (score < 75) return "text-orange-300";
  return "text-rose-300";
}

