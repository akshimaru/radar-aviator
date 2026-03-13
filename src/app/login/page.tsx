import Link from "next/link";

import { AuthShell } from "@/components/layout/auth-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  return (
    <AuthShell
      title="Acesse sua central de análise"
      subtitle="Entre para consultar histórico, rodar novas leituras e acompanhar seus relatórios de risco em tempo real."
    >
      <h2 className="text-2xl font-semibold text-white">Entrar</h2>
      <p className="mt-2 text-sm text-slate-400">Use suas credenciais para acessar o dashboard.</p>

      <form className="mt-6 space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email" className="text-slate-200">
            E-mail
          </Label>
          <Input id="email" type="email" placeholder="voce@empresa.com" className="border-white/10 bg-slate-950/60" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password" className="text-slate-200">
            Senha
          </Label>
          <Input id="password" type="password" placeholder="••••••••" className="border-white/10 bg-slate-950/60" />
        </div>

        <Button asChild className="mt-2 w-full bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950">
          <Link href="/dashboard">Entrar no painel</Link>
        </Button>
      </form>

      <p className="mt-5 text-sm text-slate-400">
        Ainda não tem conta?{" "}
        <Link href="/signup" className="text-cyan-300 hover:text-cyan-200">
          Criar cadastro
        </Link>
      </p>
    </AuthShell>
  );
}

