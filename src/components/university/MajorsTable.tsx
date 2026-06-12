import Link from "next/link";
import { ExternalLink } from "lucide-react";
import type { Major } from "@/data/types";
import { getFieldById, majorMarkerThreshold } from "@/data";
import { Badge } from "@/components/ui/Badge";
import { ThresholdScale } from "@/components/ui/ThresholdScale";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";
import { tugrikMillions } from "@/lib/utils";

function formatThreshold(major: Major): { text: string; join: string } {
  if (major.requiredAll && major.requiredAll.length > 0) {
    return {
      text: major.requiredAll.map((o) => `${o.subject} ${o.minScore}`).join("  ·  "),
      join: "Хоёуланг хангах (ба)",
    };
  }
  return {
    text: major.thresholdOptions.map((o) => `${o.subject} ${o.minScore}`).join("  ·  "),
    join: major.thresholdOptions.length > 1 ? "Аль нэгийг хангах (эсвэл)" : "Шаардлага",
  };
}

export function MajorRow({ major, showField = false }: { major: Major; showField?: boolean }) {
  const marker = majorMarkerThreshold(major);
  const { text, join } = formatThreshold(major);
  const field = showField ? getFieldById(major.fieldId) : undefined;

  return (
    <div className="rounded-card border border-hairline bg-surface p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="font-bold text-ink">{major.name}</h3>
          <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-faint">
            <span>{major.degree}</span>
            <span aria-hidden="true">·</span>
            <span className="nums">{major.durationYears} жил</span>
            {field && (
              <>
                <span aria-hidden="true">·</span>
                <Link href={`/fields/${field.slug}`} className="text-tengri hover:underline">
                  {field.name}
                </Link>
              </>
            )}
          </p>
        </div>
        {!major.verified && <VerifiedBadge verified={false} />}
      </div>

      <div className="mt-3">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-xs font-medium text-ink-faint">{join}</p>
          {typeof major.tuitionPerYearMNT === "number" && (
            <p className="nums text-xs text-ink-muted">{tugrikMillions(major.tuitionPerYearMNT)}/жил</p>
          )}
        </div>
        <p className="nums mt-0.5 text-sm font-semibold text-ink">{text}</p>
        {typeof marker === "number" && (
          <div className="mt-2">
            <ThresholdScale threshold={marker} showScale />
          </div>
        )}
      </div>

      {major.note && <p className="mt-2 text-xs text-ink-muted">{major.note}</p>}

      {major.careerProspects.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {major.careerProspects.map((c) => (
            <Badge key={c} variant="neutral">
              {c}
            </Badge>
          ))}
        </div>
      )}

      {major.sourceUrl && (
        <a
          href={major.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1 text-xs text-tengri hover:underline"
        >
          Эх сурвалж
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

export function MajorsTable({ majors, showField = false }: { majors: Major[]; showField?: boolean }) {
  return (
    <div className="grid gap-3">
      {majors.map((m) => (
        <MajorRow key={m.id} major={m} showField={showField} />
      ))}
    </div>
  );
}
