import { ShieldCheck, TriangleAlert } from "lucide-react";
import { cn, formatMongolianDate } from "@/lib/utils";

// Shows an unobtrusive «Баталгаажуулаагүй» badge wherever verified === false,
// and a quiet «Шалгасан» badge with the date once a human confirms the data.
export function VerifiedBadge({
  verified,
  lastVerified,
  className,
}: {
  verified: boolean;
  lastVerified?: string;
  className?: string;
}) {
  if (verified) {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1 rounded-pill bg-state-high-bg px-2 py-0.5 text-xs font-medium text-state-high",
          className,
        )}
      >
        <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
        {lastVerified ? `Шалгасан · ${formatMongolianDate(lastVerified)}` : "Баталгаажсан"}
      </span>
    );
  }
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-pill bg-state-risk-bg px-2 py-0.5 text-xs font-medium text-state-risk",
        className,
      )}
      title="Энэ мэдээллийг албан эх сурвалжаас баталгаажуулаагүй байна."
    >
      <TriangleAlert className="h-3.5 w-3.5" aria-hidden="true" />
      Баталгаажуулаагүй
    </span>
  );
}
