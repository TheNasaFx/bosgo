import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";

export function TaskCard({
  href,
  icon: Icon,
  title,
  description,
}: {
  href: string;
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="group flex h-full flex-col rounded-card border border-hairline bg-surface p-5 shadow-card transition hover:-translate-y-0.5 hover:border-tengri/30 hover:shadow-lift"
    >
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-tengri-tint text-tengri">
        <Icon className="h-6 w-6" aria-hidden="true" strokeWidth={1.75} />
      </span>
      <h3 className="mt-4 text-base font-bold text-ink">{title}</h3>
      <p className="mt-1 flex-1 text-sm text-ink-muted">{description}</p>
      <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-tengri">
        Эхлэх
        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
      </span>
    </Link>
  );
}
