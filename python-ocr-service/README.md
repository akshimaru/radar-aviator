# Radar Aviator OCR Microservice (Python)

Microserviço OCR local/self-hosted para integração com o Next.js (`/api/ocr`).

## Stack
- FastAPI
- PaddleOCR
- Docker opcional

## Rodar local
```bash
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\\Scripts\\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8001
```

## Rodar com Docker
```bash
docker build -t radar-ocr .
docker run --rm -p 8001:8001 radar-ocr
```

## Endpoint
`POST /ocr/extract`
- multipart/form-data com campo `image`
- resposta:
```json
{
  "raw_text": "1.12x 2.31x 5.09x",
  "tokens": [
    { "text": "1.12x", "confidence": 0.91 },
    { "text": "2.31x", "confidence": 0.89 }
  ]
}
```

## Integração no Next.js
Defina `OCR_SERVICE_URL` no `.env`:
```bash
OCR_SERVICE_URL=http://127.0.0.1:8001/ocr/extract
```

Quando o serviço não estiver disponível, o backend do Next usa fallback mockado para manter o fluxo funcional em desenvolvimento.

