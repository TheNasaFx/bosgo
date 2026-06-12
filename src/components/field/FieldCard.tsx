import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Field } from "@/data/types";
import { FieldIcon } from "@/components/ui/FieldIcon";
import { majorCountByField } from "@/data";

export function FieldCard({ field }: { field: Field }) {
  const count = majorCountByField(field.id);
  return (
    <Link
      href={`/fields/${field.slug}`}
      className="group flex items-center gap-4 rounded-card border border-hairline bg-surface p-4 shadow-card transition hover:-translate-y-0.5 hover:border-tengri/30 hover:shadow-lift"
    >
      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-tengri-tint text-tengri">
        <FieldIcon name={field.icon} className="h-6 w-6" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold text-ink group-hover:text-tengri">{field.name}</span>
        <span className="nums block text-sm text-ink-faint">{count} мэргэжил</span>
      </span>
      <ArrowUpRight
        className="h-5 w-5 shrink-0 text-ink-faint transition group-hover:text-tengri"
        aria-hidden="true"
      />
    </Link>
  );
}
