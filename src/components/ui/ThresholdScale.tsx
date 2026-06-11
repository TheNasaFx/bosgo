import { SCORE_MIN, SCORE_MAX } from "@/data/config";
import type { MatchState } from "@/lib/score";
import { cn } from "@/lib/utils";

// The site's signature element: a 200–800 ЭЕШ score scale. It marks a
// threshold (the «босго»), can shade a band of thresholds, and can plot a
// student's score as a coloured dot. Reused on cards, in the matcher and the
// hero — it is both the brand mark (a horizon line) and a functional control.

const STATE_DOT: Record<MatchState, string> = {
  high: "bg-state-high",
  ok: "bg-state-ok",
  risk: "bg-state-risk",
};

interface Props {
  /** Threshold to mark with a vertical tick. */
  threshold?: number;
  /** Shade a band between two thresholds (e.g. across a university's majors). */
  band?: { min: number; max: number };
  /** Plot a student's score as a dot. */
  score?: number;
  /** Colour of the score dot. */
  state?: MatchState;
  min?: number;
  max?: number;
  /** Show 200 … 800 labels below the track. */
  showScale?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function ThresholdScale({
  threshold,
  band,
  score,
  state = "ok",
  min = SCORE_MIN,
  max = SCORE_MAX,
  showScale = false,
  ariaLabel,
  className,
}: Props) {
  const pct = (v: number) => Math.min(100, Math.max(0, ((v - min) / (max - min)) * 100));

  const parts = [
    band ? `Босго оноо ${band.min}–${band.max}.` : null,
    typeof threshold === "number" ? `Босго оноо ${threshold}.` : null,
    typeof score === "number" ? `Таны оноо ${score}.` : null,
  ]
    .filter(Boolean)
    .join(" ");
  const label = ariaLabel ?? (parts || `ЭЕШ-ийн ${min}–${max} онооны шкала`);

  return (
    <div className={cn("w-full", className)} role="img" aria-label={label}>
      <div className="relative h-2 rounded-pill bg-hairline/70">
        {band && (
          <div
            className="absolute inset-y-0 rounded-pill bg-tengri/20"
            style={{ left: `${pct(band.min)}%`, right: `${100 - pct(band.max)}%` }}
          />
        )}
        {typeof threshold === "number" && (
          <span
            className="absolute -top-1 -bottom-1 w-[2px] -translate-x-1/2 rounded bg-ink"
            style={{ left: `${pct(threshold)}%` }}
            aria-hidden="true"
          />
        )}
        {typeof score === "number" && (
          <span
            className={cn(
              "absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full shadow ring-2 ring-white",
              STATE_DOT[state],
            )}
            style={{ left: `${pct(score)}%` }}
            aria-hidden="true"
          />
        )}
      </div>
      {showScale && (
        <div className="nums mt-1.5 flex items-center justify-between text-[11px] text-ink-faint">
          <span>{min}</span>
          {typeof threshold === "number" && (
            <span className="font-semibold text-ink-muted">босго {threshold}</span>
          )}
          <span>{max}</span>
        </div>
      )}
    </div>
  );
}
