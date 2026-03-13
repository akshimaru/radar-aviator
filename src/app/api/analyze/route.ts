import { NextResponse } from "next/server";
import { z } from "zod";

import { buildAnalysisResult } from "@/lib/aviator/analyze-pipeline";

const payloadSchema = z.object({
  multipliers: z.array(z.number().positive()).min(6),
  ocrConfidence: z.number().min(0).max(1).optional(),
  manualEdited: z.boolean().optional(),
  sourceImageName: z.string().optional(),
  sourceImageUrl: z.string().optional(),
});

export async function POST(request: Request) {
  const payload = payloadSchema.safeParse(await request.json());

  if (!payload.success) {
    return NextResponse.json(
      {
        error:
          "Dados inválidos. Envie pelo menos 6 multiplicadores positivos para gerar análise confiável.",
      },
      { status: 400 },
    );
  }

  const result = buildAnalysisResult({
    id: "preview",
    multipliers: payload.data.multipliers,
    ocrConfidence: payload.data.ocrConfidence,
    manualEdited: payload.data.manualEdited,
    sourceImageName: payload.data.sourceImageName,
    sourceImageUrl: payload.data.sourceImageUrl,
  });

  return NextResponse.json({ analysis: result });
}

