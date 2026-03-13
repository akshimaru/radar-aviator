import { HistoryList } from "@/components/dashboard/history-list";

export default function HistoryPage() {
  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-cyan-200">Histórico</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">Análises do usuário</h1>
        <p className="mt-2 text-sm text-slate-400">
          Consulte relatórios anteriores, abra detalhes e compare comportamento recente.
        </p>
      </div>
      <HistoryList />
    </div>
  );
}

