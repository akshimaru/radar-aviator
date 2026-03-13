"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ScanSearch, ShieldCheck } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="mx-auto grid w-full max-w-7xl gap-10 px-4 pb-20 pt-14 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8 lg:pt-20">
      <div>
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-400/10 px-4 py-1.5 text-xs uppercase tracking-[0.22em] text-cyan-100"
        >
          <ShieldCheck className="h-3.5 w-3.5" />
          análise estatística responsável
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          Envie o print.
          <br />
          Descubra o <span className="text-cyan-300">nível de risco</span>.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-5 max-w-xl text-lg text-slate-300"
        >
          Transforme histórico de rodadas em leitura estatística visual com análise de volatilidade,
          frequência e simulação probabilística das próximas 10 rodadas por faixa.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-8 flex flex-wrap gap-3"
        >
          <Button
            asChild
            size="lg"
            className="rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 text-slate-950 hover:brightness-110"
          >
            <Link href="/dashboard/upload" className="inline-flex items-center gap-2">
              Testar agora
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="rounded-xl border-white/20 bg-white/5 text-slate-100 hover:bg-white/10"
          >
            <Link href="#como-funciona">Ver como funciona</Link>
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative"
      >
        <div className="absolute -inset-1 rounded-[28px] bg-gradient-to-br from-cyan-400/45 via-sky-400/15 to-blue-500/45 blur-2xl" />
        <div className="relative rounded-[28px] border border-white/15 bg-slate-900/90 p-6 shadow-[0_30px_70px_rgba(2,6,23,0.8)] backdrop-blur-xl">
          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm text-slate-300">Leitura estatística da sessão</p>
            <span className="rounded-lg border border-cyan-300/30 bg-cyan-400/10 px-2 py-1 text-xs text-cyan-200">
              OCR ativo
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs text-slate-400">Risk Score</p>
              <p className="mt-1 text-3xl font-semibold text-rose-300">72</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs text-slate-400">Volatilidade</p>
              <p className="mt-1 text-2xl font-semibold text-amber-300">Alta</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs text-slate-400">Rodadas</p>
              <p className="mt-1 text-2xl font-semibold text-cyan-200">58</p>
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-white/10 bg-slate-950/80 p-4">
            <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Simulação (10 rodadas)</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-200">
              <li className="flex items-center justify-between">
                <span>Chance de pelo menos 1 acima de 5x</span>
                <span className="font-medium text-cyan-300">38.4%</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Chance de 6+ abaixo de 2x</span>
                <span className="font-medium text-amber-300">57.1%</span>
              </li>
            </ul>
          </div>

          <div className="mt-5 flex items-center gap-2 text-xs text-slate-400">
            <ScanSearch className="h-3.5 w-3.5" />
            Resultado estatístico. Não representa previsão garantida.
          </div>
        </div>
      </motion.div>
    </section>
  );
}

