import { cn } from "@/lib/utils";

// The brand glyph: a single ger-lattice diamond crossing a horizon line —
// «босго». Kept to 16–20px, the only place the хээ motif appears.
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-6 w-6", className)}
      fill="none"
      aria-hidden="true"
    >
      {/* diamond */}
      <path
        d="M12 2.5 21.5 12 12 21.5 2.5 12 12 2.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* lattice cross */}
      <path d="M12 2.5V21.5M2.5 12H21.5" stroke="currentColor" strokeWidth="1" opacity="0.45" />
      {/* the horizon / threshold marker */}
      <circle cx="12" cy="12" r="2.4" fill="currentColor" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span className="text-tengri">
        <LogoMark />
      </span>
      <span className="font-display text-lg font-extrabold tracking-tight text-ink">Босго</span>
    </span>
  );
}
