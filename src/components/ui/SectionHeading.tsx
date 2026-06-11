import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn(align === "center" && "mx-auto max-w-2xl text-center", className)}>
      {eyebrow && (
        <p className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-tengri">
          <span className="h-1.5 w-1.5 rotate-45 bg-altan" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-extrabold text-balance sm:text-3xl">{title}</h2>
      {description && <p className="mt-3 text-ink-muted">{description}</p>}
    </div>
  );
}
