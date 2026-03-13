import { NextResponse } from "next/server";

import { getAnalysisById } from "@/lib/server/analysis-repository";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const analysis = await getAnalysisById(id);

  if (!analysis) {
    return NextResponse.json({ error: "Análise não encontrada." }, { status: 404 });
  }

  return NextResponse.json({ analysis });
}

