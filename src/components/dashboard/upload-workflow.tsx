"use client";

import { AlertTriangle, FileImage, Loader2, Sparkles, UploadCloud } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { useDropzone } from "react-dropzone";

import { parseManualMultipliers } from "@/lib/services/parser.service";
import { fileToDataUrl, validateUploadFile } from "@/lib/services/upload.service";
import { requestOcr } from "@/lib/http";
import type { OcrResponse } from "@/types/domain";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

interface PendingAnalysis {
  multipliers: number[];
  ocrConfidence: number;
  manualEdited: boolean;
  sourceImageName?: string;
  sourceImageUrl?: string;
}

export function UploadWorkflow() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [ocrResult, setOcrResult] = useState<OcrResponse | null>(null);
  const [manualText, setManualText] = useState("");
  const [extracting, setExtracting] = useState(false);

  const onDrop = async (acceptedFiles: File[]) => {
    const selected = acceptedFiles[0];
    if (!selected) return;

    const validation = validateUploadFile(selected);
    if (!validation.valid) {
      toast.error(validation.message);
      return;
    }

    const preview = await fileToDataUrl(selected);
    setFile(selected);
    setImagePreview(preview);
    setOcrResult(null);
    setManualText("");
    toast.success("Imagem pronta para extração OCR.");
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    maxFiles: 1,
    multiple: false,
    accept: {
      "image/png": [".png"],
      "image/jpeg": [".jpg", ".jpeg"],
      "image/webp": [".webp"],
    },
  });

  const detectedMultipliers = useMemo(() => {
    return ocrResult?.multipliers ?? [];
  }, [ocrResult]);

  const editedMultipliers = useMemo(() => parseManualMultipliers(manualText), [manualText]);

  const finalMultipliers = manualText.trim().length > 0 ? editedMultipliers : detectedMultipliers;
  const manualEdited = manualText.trim().length > 0;

  const handleExtract = async () => {
    if (!file) {
      toast.error("Selecione uma imagem antes de extrair.");
      return;
    }

    try {
      setExtracting(true);
      const result = await requestOcr(file);
      setOcrResult(result);
      setManualText(result.multipliers.join(", "));

      if (result.lowConfidence) {
        toast.warning("Leitura OCR com confiança baixa. Revise os multiplicadores.");
      } else {
        toast.success("Multiplicadores extraídos com sucesso.");
      }
    } catch {
      toast.error("Falha ao executar OCR.");
    } finally {
      setExtracting(false);
    }
  };

  const handleProceed = () => {
    if (finalMultipliers.length < 6) {
      toast.error("Informe ao menos 6 multiplicadores para gerar análise.");
      return;
    }

    const pendingAnalysis: PendingAnalysis = {
      multipliers: finalMultipliers,
      ocrConfidence: ocrResult?.confidence ?? 0.5,
      manualEdited,
      sourceImageName: file?.name,
      sourceImageUrl: imagePreview ?? undefined,
    };

    sessionStorage.setItem("radar-aviator:pending-analysis", JSON.stringify(pendingAnalysis));
    router.push("/dashboard/processing");
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[1.2fr_1fr]">
      <Card className="border-white/12 bg-white/[0.04]">
        <CardHeader>
          <CardTitle className="text-xl text-slate-100">1. Upload do print</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div
            {...getRootProps()}
            className={`cursor-pointer rounded-3xl border border-dashed p-8 text-center transition ${
              isDragActive
                ? "border-cyan-300 bg-cyan-400/10"
                : "border-white/20 bg-slate-950/60 hover:border-cyan-300/60"
            }`}
          >
            <input {...getInputProps()} />
            <UploadCloud className="mx-auto h-10 w-10 text-cyan-300" />
            <h3 className="mt-4 text-lg font-medium text-white">Arraste a imagem ou clique para selecionar</h3>
            <p className="mt-2 text-sm text-slate-400">PNG, JPG ou WEBP até 8MB.</p>
          </div>

          {imagePreview ? (
            <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-3">
              <div className="relative aspect-video overflow-hidden rounded-xl border border-white/10">
                <Image src={imagePreview} alt="Pré-visualização do print" fill className="object-cover" />
              </div>
              <p className="mt-2 text-xs text-slate-400">Arquivo: {file?.name}</p>
            </div>
          ) : null}

          <Button
            onClick={handleExtract}
            disabled={!file || extracting}
            className="w-full rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950"
          >
            {extracting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Processando OCR...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Extrair multiplicadores
              </>
            )}
          </Button>

          {extracting ? <Progress value={62} className="h-1.5 bg-white/10" /> : null}

          {ocrResult?.lowConfidence ? (
            <Alert className="border-amber-300/35 bg-amber-300/10 text-amber-100">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Leitura com confiança reduzida</AlertTitle>
              <AlertDescription>
                Revise os multiplicadores antes de continuar para garantir uma análise mais confiável.
              </AlertDescription>
            </Alert>
          ) : null}
        </CardContent>
      </Card>

      <Card className="border-white/12 bg-white/[0.04]">
        <CardHeader>
          <CardTitle className="text-xl text-slate-100">2. Revisão e geração</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
            <p className="mb-2 text-xs uppercase tracking-[0.16em] text-slate-500">Multiplicadores detectados</p>
            {detectedMultipliers.length === 0 ? (
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <FileImage className="h-4 w-4" />
                Execute o OCR para listar os multiplicadores.
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {detectedMultipliers.map((multiplier, index) => (
                  <Badge key={`${multiplier}-${index}`} className="border-white/20 bg-white/10 text-slate-100">
                    {multiplier.toFixed(2)}x
                  </Badge>
                ))}
              </div>
            )}
          </div>

          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.16em] text-slate-500">
              Edite manualmente (se necessário)
            </p>
            <Textarea
              value={manualText}
              onChange={(event) => setManualText(event.target.value)}
              className="min-h-[120px] border-white/10 bg-slate-950/70 text-slate-100"
              placeholder="Ex: 1.12, 1.34, 2.17, 5.09"
            />
            <p className="mt-2 text-xs text-slate-500">
              Separe os valores por vírgula, espaço ou quebra de linha.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
            <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Resumo rápido</p>
            <div className="mt-3 space-y-1 text-sm text-slate-300">
              <p>Multiplicadores válidos: {finalMultipliers.length}</p>
              <p>Confiança OCR: {Math.round((ocrResult?.confidence ?? 0) * 100)}%</p>
              <p>Fonte OCR: {ocrResult?.source ?? "-"}</p>
            </div>
          </div>

          <Button
            onClick={handleProceed}
            disabled={finalMultipliers.length < 6}
            className="w-full rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950"
          >
            Gerar relatório estatístico
          </Button>
          <p className="text-xs text-slate-500">
            A análise representa leitura estatística de risco e simulação probabilística do histórico recente.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

