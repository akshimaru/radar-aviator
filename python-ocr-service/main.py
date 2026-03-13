from __future__ import annotations

import io
from typing import Any

import numpy as np
from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
from paddleocr import PaddleOCR

app = FastAPI(title="Radar Aviator OCR Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

ocr_engine = PaddleOCR(use_angle_cls=True, lang="en", show_log=False)


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/ocr/extract")
async def extract_ocr(image: UploadFile = File(...)) -> dict[str, Any]:
    if not image.content_type or not image.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Envie um arquivo de imagem válido")

    payload = await image.read()
    if not payload:
        raise HTTPException(status_code=400, detail="Arquivo vazio")

    try:
        pil_image = Image.open(io.BytesIO(payload)).convert("RGB")
        np_image = np.array(pil_image)
    except Exception as exc:  # noqa: BLE001
        raise HTTPException(status_code=400, detail=f"Erro ao ler imagem: {exc}") from exc

    result = ocr_engine.ocr(np_image, cls=True)

    tokens: list[dict[str, Any]] = []
    for line in result[0] if result and result[0] else []:
        text = line[1][0]
        confidence = float(line[1][1])
        tokens.append(
            {
                "text": text,
                "confidence": round(confidence, 3),
            }
        )

    return {
        "raw_text": " ".join(token["text"] for token in tokens),
        "tokens": tokens,
    }

