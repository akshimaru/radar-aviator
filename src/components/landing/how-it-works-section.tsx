import { BarChart3, FileImage, PencilLine, Radar } from "lucide-react";

const STEPS = [
  {
    icon: FileImage,
    title: "Upload do print",
    description: "Envie o print do histórico do Aviator com pré-visualização imediata.",
  },
  {
    icon: Radar,
    title: "Leitura OCR local",
    description: "Extração dos multiplicadores com OCR self-hosted e score de confiança.",
  },
  {
    icon: PencilLine,
    title: "Conferência manual",
    description: "Revise e ajuste os valores detectados antes de gerar o relatório.",
  },
  {
    icon: BarChart3,
    title: "Relatório de risco",
    description: "Receba score, distribuição, volatilidade e simulação probabilística por cenário.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="como-funciona" className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs uppercase tracking-[0.22em] text-cyan-200">Como funciona</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Em segundos: print para leitura de risco baseada em dados
        </h2>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {STEPS.map((step, index) => {
          const Icon = step.icon;
          return (
            <article
              key={step.title}
              className="rounded-3xl border border-white/12 bg-white/[0.04] p-5 shadow-[0_18px_45px_rgba(2,6,23,0.45)] backdrop-blur"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400/15 text-cyan-200">
                <Icon className="h-5 w-5" />
              </div>
              <p className="mt-5 text-xs uppercase tracking-[0.16em] text-slate-500">Etapa {index + 1}</p>
              <h3 className="mt-2 text-lg font-medium text-white">{step.title}</h3>
              <p className="mt-2 text-sm text-slate-300">{step.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

