const HIGHLIGHTS = [
  {
    title: "Volatilidade e desvio padrão",
    description:
      "Identifique rapidamente se o histórico recente está mais estável ou em comportamento agressivo.",
  },
  {
    title: "Distribuição por faixas",
    description:
      "Visualize a concentração de rodadas abaixo de 1.20x, entre 2x e 4.99x e picos acima de 5x.",
  },
  {
    title: "Leitura de sequências",
    description:
      "Descubra as maiores sequências de rodadas baixas e blocos acima de 2x no recorte atual.",
  },
  {
    title: "Simulação probabilística",
    description:
      "Avalie cenários das próximas 10 rodadas por faixa sem promessas de acerto exato.",
  },
];

export function AnalysisHighlightsSection() {
  return (
    <section id="analises" className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="rounded-[32px] border border-white/12 bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/60 p-8 sm:p-10">
        <p className="text-xs uppercase tracking-[0.22em] text-cyan-200">O que a análise mostra</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Leitura visual para decidir com mais contexto, não com achismo
        </h2>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {HIGHLIGHTS.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-slate-200"
            >
              <h3 className="text-lg font-medium text-white">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-300">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

