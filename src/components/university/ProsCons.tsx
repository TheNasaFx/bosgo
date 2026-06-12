import { Check, Minus } from "lucide-react";

export function ProsCons({ pros, cons }: { pros: string[]; cons: string[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="rounded-card border border-state-high/25 bg-state-high-bg/50 p-5">
        <h3 className="font-bold text-ink">Давуу тал</h3>
        <ul className="mt-3 space-y-2.5">
          {pros.map((p) => (
            <li key={p} className="flex gap-2.5 text-sm text-ink-muted">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-state-high" aria-hidden="true" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-card border border-state-risk/25 bg-state-risk-bg/40 p-5">
        <h3 className="font-bold text-ink">Анхаарах тал</h3>
        <ul className="mt-3 space-y-2.5">
          {cons.map((c) => (
            <li key={c} className="flex gap-2.5 text-sm text-ink-muted">
              <Minus className="mt-0.5 h-4 w-4 shrink-0 text-state-risk" aria-hidden="true" />
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
