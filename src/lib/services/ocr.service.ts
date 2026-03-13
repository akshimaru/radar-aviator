import { extractMultipliersFromText, extractMultipliersFromTokens } from "@/lib/services/parser.service";
import type { OcrResponse, OcrToken } from "@/types/domain";

interface PythonOcrResponse {
  raw_text?: string;
  tokens?: Array<{ text: string; confidence?: number }>;
}

const DEFAULT_OCR_ENDPOINT = "http://127.0.0.1:8001/ocr/extract";

function buildFallbackTokens(filename: string): OcrToken[] {
  const synthetic =
    filename.includes("high")
      ? ["1.12x", "1.34x", "2.20x", "5.12x", "1.07x", "3.31x"]
      : ["1.05x", "1.22x", "1.80x", "2.15x", "1.31x", "4.02x"];

  return synthetic.map((text) => ({ text, confidence: 0.65 }));
}

export async function runOcrPipeline(input: {
  buffer: Buffer;
  fileName: string;
  contentType: string;
}): Promise<OcrResponse> {
  const endpoint = process.env.OCR_SERVICE_URL ?? DEFAULT_OCR_ENDPOINT;

  try {
    const formData = new FormData();
    const binary = new Uint8Array(input.buffer.buffer, input.buffer.byteOffset, input.buffer.byteLength);
    const blob = new Blob([binary as unknown as BlobPart], { type: input.contentType });
    formData.append("image", blob, input.fileName);

    const response = await fetch(endpoint, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`OCR microservice unavailable (${response.status})`);
    }

    const data = (await response.json()) as PythonOcrResponse;
    const tokens: OcrToken[] = (data.tokens ?? []).map((token) => ({
      text: token.text,
      confidence: Number((token.confidence ?? 0.8).toFixed(3)),
    }));

    const parsedFromTokens = extractMultipliersFromTokens(tokens);
    const parsedFromRaw = extractMultipliersFromText(data.raw_text ?? "");

    const multipliers =
      parsedFromTokens.multipliers.length > 0 ? parsedFromTokens.multipliers : parsedFromRaw;

    const confidence =
      parsedFromTokens.confidence > 0
        ? parsedFromTokens.confidence
        : multipliers.length > 0
          ? 0.75
          : 0.3;

    return {
      rawText: data.raw_text ?? tokens.map((token) => token.text).join(" "),
      tokens,
      multipliers,
      confidence,
      lowConfidence: confidence < 0.7,
      source: "python-microservice",
    };
  } catch {
    const tokens = buildFallbackTokens(input.fileName);
    const { multipliers, confidence } = extractMultipliersFromTokens(tokens);

    return {
      rawText: tokens.map((token) => token.text).join(" "),
      tokens,
      multipliers,
      confidence,
      lowConfidence: true,
      source: "fallback",
    };
  }
}

