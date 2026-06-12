import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, TrendingUp } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { FieldIcon } from "@/components/ui/FieldIcon";
import { MajorRow } from "@/components/university/MajorsTable";
import { fields, getFieldBySlug, majorCountByField, universitiesTeachingField } from "@/data";

export function generateStaticParams() {
  return fields.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const f = getFieldBySlug(slug);
  if (!f) return { title: "Чиглэл олдсонгүй" };
  return { title: f.name, description: f.description };
}

export default async function FieldDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const field = getFieldBySlug(slug);
  if (!field) notFound();

  const teaching = universitiesTeachingField(field.id);

  return (
    <>
      <section className="border-b border-hairline bg-sky/40">
        <Container className="py-8 sm:py-12">
          <Link
            href="/fields"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-tengri"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Бүх чиглэл
          </Link>
          <div className="mt-4 flex items-start gap-4">
            <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-tengri-tint text-tengri">
              <FieldIcon name={field.icon} className="h-8 w-8" />
            </span>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{field.name}</h1>
              <p className="nums mt-1 text-sm text-ink-muted">
                {teaching.length} сургуульд · {majorCountByField(field.id)} мэргэжил
              </p>
            </div>
          </div>
          <p className="mt-4 max-w-2xl text-lg text-ink-muted">{field.description}</p>
        </Container>
      </section>

      <Container className="py-10">
        {/* Outlook */}
        <div className="rounded-card border border-altan/30 bg-altan/8 p-5">
          <h2 className="inline-flex items-center gap-2 font-bold text-ink">
            <TrendingUp className="h-5 w-5 text-altan-deep" aria-hidden="true" />
            Монгол дахь ажлын зах зээл
          </h2>
          <p className="mt-2 text-ink-muted">{field.outlookMN}</p>
        </div>

        {/* Where it's taught */}
        <h2 className="mt-10 text-2xl font-extrabold">Энэ чиглэлийг хаана заадаг вэ?</h2>
        <div className="mt-5 space-y-6">
          {teaching.map(({ university: u, majors }) => (
            <section key={u.id}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Link
                  href={`/universities/${u.slug}`}
                  className="inline-flex items-center gap-2 font-display text-lg font-extrabold text-ink hover:text-tengri"
                >
                  {u.shortName}
                  <span className="font-sans text-sm font-normal text-ink-muted">{u.city}</span>
                </Link>
                <div className="flex items-center gap-2">
                  <Badge variant={u.type === "Төрийн" ? "state" : "private"}>{u.type}</Badge>
                  <Link
                    href={`/universities/${u.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-tengri hover:text-tengri-strong"
                  >
                    Сургууль
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className="mt-3 grid gap-3">
                {majors.map((m) => (
                  <MajorRow key={m.id} major={m} />
                ))}
              </div>
            </section>
          ))}
        </div>

        <Disclaimer className="mt-10" />
      </Container>
    </>
  );
}
