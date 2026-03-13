import { UploadWorkflow } from "@/components/dashboard/upload-workflow";

export default function UploadPage() {
  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-cyan-200">Nova análise</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">Upload e leitura OCR</h1>
        <p className="mt-2 text-sm text-slate-400">
          Envie o print, revise os multiplicadores extraídos e gere o relatório estatístico.
        </p>
      </div>
      <UploadWorkflow />
    </div>
  );
}

