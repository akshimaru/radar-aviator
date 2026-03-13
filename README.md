# Radar Aviator

SaaS em Next.js para transformar prints do histórico do Aviator em leitura estatística visual.

## Stack
- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- shadcn/ui
- Framer Motion
- Lucide React
- Prisma + MySQL
- OCR self-hosted via microserviço Python (PaddleOCR)

## Funcionalidades implementadas
- Landing page premium com foco em conversão
- Login e cadastro
- Dashboard principal
- Upload com drag-and-drop + preview
- OCR via rota `/api/ocr` (com fallback em dev)
- Revisão/edição manual dos multiplicadores
- Cálculo estatístico completo
- Simulação probabilística das próximas 10 rodadas
- Resultado visual com score, gráficos e interpretação
- Compartilhamento de resultado
- Histórico de análises
- Página de planos e cobrança
- Área administrativa simples

## Regras de análise
A plataforma **não prevê resultados exatos** e **não garante próxima rodada**. O foco é:
- análise de risco
- leitura de padrão recente
- simulação estatística por faixa

## Rodar local
```bash
npm install
npm run dev
```

Aplicação: `http://localhost:3000`

## Banco MySQL + Prisma
1. Ajuste `DATABASE_URL` em `.env`
2. Gere client:
```bash
npm run db:generate
```
3. Aplicar migrations:
```bash
npm run db:migrate
```
4. Seed de planos:
```bash
npm run db:seed
```

`ENABLE_DB=false` mantém fallback em memória para desenvolvimento sem banco.

## OCR local (Python)
Serviço em `python-ocr-service/`.

```bash
cd python-ocr-service
python -m venv .venv
# Windows
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8001
```

Depois, no app Next, configure:
```bash
OCR_SERVICE_URL=http://127.0.0.1:8001/ocr/extract
```

## Endpoints principais
- `POST /api/ocr`
- `POST /api/analyze`
- `GET /api/analyses`
- `POST /api/analyses`
- `GET /api/analyses/:id`

## Estrutura
- `src/app` rotas e páginas
- `src/components` UI reutilizável
- `src/lib/services` parser, OCR, análise e simulação
- `src/lib/server` repositório e integração Prisma
- `prisma` schema e migrations MySQL
- `python-ocr-service` microserviço OCR open source

