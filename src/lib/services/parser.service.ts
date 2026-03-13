import type { OcrToken } from "@/types/domain";

const MULTIPLIER_REGEX = /(\d+(?:[\.,]\d+)?)\s*x/gi;

function normalizeToken(text: string) {
  return text.trim().replace(",", ".");
}

export function parseMultiplier(raw: string): number | null {
  const normalized = normalizeToken(raw).replace(/x$/i, "");
  const value = Number(normalized);

  if (!Number.isFinite(value) || value <= 0) {
    return null;
  }

  return Number(value.toFixed(2));
}

export function extractMultipliersFromText(rawText: string): number[] {
  const multipliers: number[] = [];
  const matches = rawText.matchAll(MULTIPLIER_REGEX);

  for (const match of matches) {
    const parsed = parseMultiplier(match[1] ?? "");
    if (parsed !== null) {
      multipliers.push(parsed);
    }
  }

  return multipliers;
}

export function extractMultipliersFromTokens(tokens: OcrToken[]) {
  const multipliers: number[] = [];
  const confidences: number[] = [];

  for (const token of tokens) {
    const tokenMatches = token.text.matchAll(MULTIPLIER_REGEX);
    for (const match of tokenMatches) {
      const parsed = parseMultiplier(match[1] ?? "");
      if (parsed !== null) {
        multipliers.push(parsed);
        confidences.push(token.confidence);
      }
    }
  }

  const confidence =
    confidences.length > 0
      ? Number((confidences.reduce((total, value) => total + value, 0) / confidences.length).toFixed(3))
      : 0;

  return {
    multipliers,
    confidence,
  };
}

export function parseManualMultipliers(input: string): number[] {
  return input
    .split(/[\s,;|]+/)
    .map((item) => item.replace(/x$/i, "").replace(",", ".").trim())
    .filter(Boolean)
    .map((item) => Number(item))
    .filter((value) => Number.isFinite(value) && value > 0)
    .map((value) => Number(value.toFixed(2)));
}

export function formatMultiplier(value: number) {
  return `${value.toFixed(2)}x`;
}

