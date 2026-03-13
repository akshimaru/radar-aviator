import { NextResponse } from "next/server";

import { runOcrPipeline } from "@/lib/services/ocr.service";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const formData = await request.formData();
  const image = formData.get("image");

  if (!(image instanceof File)) {
    return NextResponse.json(
      { error: "Envie uma imagem válida no campo image." },
      { status: 400 },
    );
  }

  const buffer = Buffer.from(await image.arrayBuffer());

  const ocrResponse = await runOcrPipeline({
    buffer,
    fileName: image.name,
    contentType: image.type || "image/png",
  });

  return NextResponse.json(ocrResponse);
}

