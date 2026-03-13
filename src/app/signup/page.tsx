import Link from "next/link";

import { AuthShell } from "@/components/layout/auth-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SignupPage() {
  return (
    <AuthShell
      title="Crie sua conta e comece a analisar"
      subtitle="Inicie no plano grátis e evolua para recursos avançados de histórico, simulação e relatórios detalhados."
    >
      <h2 className="text-2xl font-semibold text-white">Cadastro</h2>
      <p className="mt-2 text-sm text-slate-400">Leva menos de um minuto para configurar.</p>

      <form className="mt-6 space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-slate-200">
            Nome
          </Label>
          <Input id="name" placeholder="Seu nome" className="border-white/10 bg-slate-950/60" />
        </div>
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
          <Input id="password" type="password" placeholder="Crie uma senha forte" className="border-white/10 bg-slate-950/60" />
        </div>

        <Button asChild className="mt-2 w-full bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950">
          <Link href="/dashboard">Criar conta</Link>
        </Button>
      </form>

      <p className="mt-5 text-sm text-slate-400">
        Já possui conta?{" "}
        <Link href="/login" className="text-cyan-300 hover:text-cyan-200">
          Fazer login
        </Link>
      </p>
    </AuthShell>
  );
}

