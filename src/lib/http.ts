import type { AnalysisResult, OcrResponse } from "@/types/domain";

export async function requestOcr(file: File): Promise<OcrResponse> {
  const formData = new FormData();
  formData.append("image", file);

  const response = await fetch("/api/ocr", {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Falha ao executar OCR.");
  }

  return (await response.json()) as OcrResponse;
}

export async function requestAnalysis(payload: {
  multipliers: number[];
  ocrConfidence: number;
  manualEdited: boolean;
  sourceImageName?: string;
  sourceImageUrl?: string;
}): Promise<AnalysisResult> {
  const response = await fetch("/api/analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error("Falha ao gerar análise estatística.");
  }

  const data = (await response.json()) as { analysis: AnalysisResult };
  return data.analysis;
}

export async function saveAnalysis(payload: {
  multipliers: number[];
  ocrConfidence: number;
  manualEdited: boolean;
  sourceImageName?: string;
  sourceImageUrl?: string;
}): Promise<AnalysisResult> {
  const response = await fetch("/api/analyses", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error("Falha ao salvar análise.");
  }

  const data = (await response.json()) as { analysis: AnalysisResult };
  return data.analysis;
}

export async function listAnalysisHistory() {
  const response = await fetch("/api/analyses", {
    method: "GET",
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Falha ao carregar histórico.");
  }

  return (await response.json()) as { analyses: AnalysisResult[] };
}

export async function fetchAnalysisById(id: string) {
  const response = await fetch(`/api/analyses/${id}`, {
    method: "GET",
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Análise não encontrada.");
  }

  return (await response.json()) as { analysis: AnalysisResult };
}

