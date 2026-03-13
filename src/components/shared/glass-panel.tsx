import { cn } from "@/lib/utils";

export function GlassPanel({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-white/15 bg-white/[0.06] p-6 shadow-[0_24px_80px_rgba(2,6,23,0.55)] backdrop-blur-xl",
        className,
      )}
    >
      {children}
    </div>
  );
}

