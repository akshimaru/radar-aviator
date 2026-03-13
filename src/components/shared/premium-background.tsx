export function PremiumBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(29,78,216,0.24),transparent_42%),radial-gradient(circle_at_84%_8%,rgba(6,182,212,0.2),transparent_38%),radial-gradient(circle_at_50%_100%,rgba(14,116,144,0.25),transparent_35%)]" />
      <div className="absolute left-1/2 top-[-280px] h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-cyan-400/15 blur-3xl" />
      <div className="absolute bottom-[-250px] right-[-120px] h-[420px] w-[420px] rounded-full bg-blue-500/20 blur-3xl" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.05)_1px,transparent_1px)] bg-[size:42px_42px] [mask-image:radial-gradient(circle_at_center,black_35%,transparent_90%)]" />
    </div>
  );
}

