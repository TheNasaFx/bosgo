import { Container } from "@/components/ui/Container";

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="border-b border-hairline bg-sky/40">
      <Container className="py-10 sm:py-14">
        {eyebrow && (
          <p className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-tengri">
            <span className="h-1.5 w-1.5 rotate-45 bg-altan" aria-hidden="true" />
            {eyebrow}
          </p>
        )}
        <h1 className="text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">{title}</h1>
        {description && <p className="mt-3 max-w-2xl text-ink-muted">{description}</p>}
        {children}
      </Container>
    </section>
  );
}
