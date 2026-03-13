import { NextResponse } from "next/server";
import { z } from "zod";

import { createAnalysis, listAnalyses } from "@/lib/server/analysis-repository";

const createSchema = z.object({
  multipliers: z.array(z.number().positive()).min(6),
  ocrConfidence: z.number().min(0).max(1),
  manualEdited: z.boolean(),
  sourceImageName: z.string().optional(),
  sourceImageUrl: z.string().optional(),
  userId: z.string().optional(),
});

export async function GET() {
  const analyses = await listAnalyses();
  return NextResponse.json({ analyses });
}

export async function POST(request: Request) {
  const payload = createSchema.safeParse(await request.json());

  if (!payload.success) {
    return NextResponse.json(
      {
        error: "Payload inválido para salvar análise.",
      },
      { status: 400 },
    );
  }

  const analysis = await createAnalysis(payload.data);

  return NextResponse.json({ analysis }, { status: 201 });
}

