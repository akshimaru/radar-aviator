const FAQ = [
  {
    q: "O Radar Aviator prevê a próxima rodada?",
    a: "Não. A plataforma fornece leitura estatística e simulação probabilística com base no histórico recente, sem garantia de resultado futuro.",
  },
  {
    q: "Posso editar os multiplicadores lidos pelo OCR?",
    a: "Sim. Antes de gerar o relatório, você valida e corrige os valores para aumentar a precisão da análise.",
  },
  {
    q: "O OCR depende de API paga?",
    a: "Não. A arquitetura está preparada para OCR self-hosted com microserviço Python e engines open source como PaddleOCR.",
  },
  {
    q: "Quais métricas estão incluídas?",
    a: "Média, mediana, desvio padrão, volatilidade, frequência por faixa, sequências, densidade de baixas e cenários probabilísticos.",
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs uppercase tracking-[0.22em] text-cyan-200">FAQ</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Perguntas frequentes
        </h2>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {FAQ.map((item) => (
          <article key={item.q} className="rounded-2xl border border-white/12 bg-white/[0.04] p-5">
            <h3 className="font-medium text-white">{item.q}</h3>
            <p className="mt-2 text-sm text-slate-300">{item.a}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

