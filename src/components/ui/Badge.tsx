import { cn } from "@/lib/utils";

type Variant = "neutral" | "state" | "private" | "high" | "ok" | "risk" | "altan";

const STYLES: Record<Variant, string> = {
  neutral: "bg-sky text-tengri-strong",
  // university type
  state: "bg-tengri-tint text-tengri-strong ring-1 ring-tengri/15",
  private: "bg-altan/15 text-altan-deep ring-1 ring-altan/30",
  // matcher states
  high: "bg-state-high-bg text-state-high",
  ok: "bg-state-ok-bg text-state-ok",
  risk: "bg-state-risk-bg text-state-risk",
  altan: "bg-altan/15 text-altan-deep",
};

export function Badge({
  children,
  variant = "neutral",
  className,
}: {
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-pill px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap",
        STYLES[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
