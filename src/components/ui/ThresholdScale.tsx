import { SCORE_MAX, SCORE_MIN } from "@/data/config";
import type { MatchState } from "@/lib/score";
import { cn } from "@/lib/utils";

// The site's signature element: a 200–800 ЭЕШ score scale. It marks a
// threshold (the «босго») with a diamond-capped tick echoing the logo, can
// shade a band of thresholds, and can plot a student's score as a coloured dot.

const STATE_DOT: Record<MatchState, string> = {
  high: "bg-state-high",
  ok: "bg-state-ok",
  risk: "bg-state-risk",
};

interface Props {
  threshold?: number;
  band?: { min: number; max: number };
  score?: number;
  state?: MatchState;
  min?: number;
  max?: number;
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
      <div className="relative h-2.5 rounded-pill bg-sky-deep">
        {/* end ticks */}
        <span className="absolute top-1/2 left-0 h-1 w-px -translate-y-1/2 bg-tengri/30" aria-hidden="true" />
        <span className="absolute top-1/2 right-0 h-1 w-px -translate-y-1/2 bg-tengri/30" aria-hidden="true" />

        {band && (
          <div
            className="absolute inset-y-0 rounded-pill bg-gradient-to-r from-tengri/45 to-tengri/25 ring-1 ring-inset ring-tengri/25"
            style={{ left: `${pct(band.min)}%`, right: `${100 - pct(band.max)}%` }}
            aria-hidden="true"
          />
        )}

        {typeof threshold === "number" && (
          <span
            className="absolute -top-1.5 -bottom-1.5 w-[2px] -translate-x-1/2 bg-ink"
            style={{ left: `${pct(threshold)}%` }}
            aria-hidden="true"
          >
            <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 rounded-[1px] bg-ink" />
          </span>
        )}

        {typeof score === "number" && (
          <span
            className={cn(
              "absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full shadow ring-[3px] ring-white",
              STATE_DOT[state],
            )}
            style={{ left: `${pct(score)}%` }}
            aria-hidden="true"
          />
        )}
      </div>

      {showScale && (
        <div className="nums mt-2 flex items-center justify-between text-[11px] text-ink-faint">
          <span>{min}</span>
          {band ? (
            <span className="font-semibold text-tengri-strong">
              босго {band.min}–{band.max}
            </span>
          ) : typeof threshold === "number" ? (
            <span className="font-semibold text-tengri-strong">босго {threshold}</span>
          ) : null}
          <span>{max}</span>
        </div>
      )}
    </div>
  );
}
