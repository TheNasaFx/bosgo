import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/types";

// Native <details> accordion — accessible, zero JS, respects reduced motion.
export function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-hairline overflow-hidden rounded-card border border-hairline bg-surface">
      {items.map((item, i) => (
        <details key={i} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold text-ink [&::-webkit-details-marker]:hidden">
            <span>{item.q}</span>
            <ChevronDown
              className="h-5 w-5 shrink-0 text-ink-faint transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <p className="px-5 pb-4 text-ink-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
