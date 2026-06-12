import Link from "next/link";
import { ArrowRight, GitCompare, MapPin } from "lucide-react";
import type { University } from "@/data/types";
import { thresholdBand } from "@/data";
import { Badge } from "@/components/ui/Badge";
import { ThresholdScale } from "@/components/ui/ThresholdScale";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";
import { tuitionRange } from "@/lib/utils";

export function UniversityCard({ university: u }: { university: University }) {
  const band = thresholdBand(u);
  return (
    <article className="flex h-full flex-col rounded-card border border-hairline bg-surface p-5 shadow-card transition hover:-translate-y-0.5 hover:border-tengri/30 hover:shadow-lift">
      <div className="flex items-start justify-between gap-3">
        <Link
          href={`/universities/${u.slug}`}
          className="font-display text-xl font-extrabold text-ink hover:text-tengri"
        >
          {u.shortName}
        </Link>
        <Badge variant={u.type === "Төрийн" ? "state" : "private"}>{u.type}</Badge>
      </div>

      <Link href={`/universities/${u.slug}`} className="mt-1 block">
        <p className="line-clamp-2 text-sm text-ink-muted hover:text-ink">{u.name}</p>
      </Link>

      <dl className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-muted">
        <div className="inline-flex items-center gap-1">
          <MapPin className="h-4 w-4 text-ink-faint" aria-hidden="true" />
          <dd>{u.city}</dd>
        </div>
        <span className="text-hairline" aria-hidden="true">
          •
        </span>
        <dd>
          <span className="nums font-medium text-ink">{u.majors.length}</span> мэргэжил
        </dd>
        <span className="text-hairline" aria-hidden="true">
          •
        </span>
        <dd className="nums">{tuitionRange(u.tuitionRangeMNT)}</dd>
      </dl>

      {!u.verified && (
        <div className="mt-2.5">
          <VerifiedBadge verified={false} />
        </div>
      )}

      {band && (
        <div className="mt-4">
          <ThresholdScale
            band={band}
            showScale
            ariaLabel={`Босго онооны хүрээ ${band.min}–${band.max}`}
          />
        </div>
      )}

      <div className="mt-auto flex items-center justify-between gap-2 border-t border-hairline/70 pt-4">
        <Link
          href={`/universities/${u.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-tengri hover:text-tengri-strong"
        >
          Дэлгэрэнгүй
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          href={`/compare?ids=${u.slug}`}
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-tengri"
          aria-label={`${u.shortName}-ийг харьцуулах`}
        >
          <GitCompare className="h-4 w-4" aria-hidden="true" />
          Харьцуулах
        </Link>
      </div>
    </article>
  );
}
