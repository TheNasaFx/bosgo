import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BedDouble,
  CalendarDays,
  Coins,
  ExternalLink,
  GitCompare,
  Mail,
  MapPin,
  Phone,
  Users,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";
import { MajorsTable } from "@/components/university/MajorsTable";
import { ProsCons } from "@/components/university/ProsCons";
import { getUniversityBySlug, universities } from "@/data";
import { groupDigits, tuitionRange } from "@/lib/utils";

export function generateStaticParams() {
  return universities.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const u = getUniversityBySlug(slug);
  if (!u) return { title: "Сургууль олдсонгүй" };
  return {
    title: `${u.shortName} — ${u.name}`,
    description: u.description.slice(0, 160),
  };
}

export default async function UniversityDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const u = getUniversityBySlug(slug);
  if (!u) notFound();

  const facts: Array<{ icon: typeof Users; label: string; value: string }> = [];
  if (u.established) facts.push({ icon: CalendarDays, label: "Байгуулагдсан", value: `${u.established} он` });
  if (u.studentCount)
    facts.push({ icon: Users, label: "Оюутны тоо", value: `~${groupDigits(u.studentCount)}` });
  facts.push({ icon: BedDouble, label: "Дотуур байр", value: u.dormitory ? "Байгаа" : "Байхгүй" });
  facts.push({ icon: Coins, label: "Төлбөр (жил)", value: tuitionRange(u.tuitionRangeMNT) });

  return (
    <>
      <section className="border-b border-hairline bg-sky/40">
        <Container className="py-8 sm:py-12">
          <Link
            href="/universities"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-tengri"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Бүх сургууль
          </Link>

          <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={u.type === "Төрийн" ? "state" : "private"}>{u.type}</Badge>
                <span className="inline-flex items-center gap-1 text-sm text-ink-muted">
                  <MapPin className="h-4 w-4 text-ink-faint" aria-hidden="true" />
                  {u.city}, {u.aimag}
                </span>
                <VerifiedBadge verified={u.verified} lastVerified={u.lastVerified} />
              </div>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">{u.name}</h1>
              <p className="nums mt-1 font-display text-lg font-bold text-tengri">{u.shortName}</p>
            </div>

            <div className="flex flex-col gap-2">
              <a
                href={u.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-pill bg-tengri px-5 py-2.5 text-sm font-semibold text-white shadow-card transition hover:bg-tengri-strong"
              >
                Албан вэбсайт
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href={`/compare?ids=${u.slug}`}
                className="inline-flex items-center justify-center gap-2 rounded-pill border border-hairline bg-surface px-5 py-2.5 text-sm font-semibold text-ink hover:border-tengri/30"
              >
                <GitCompare className="h-4 w-4" aria-hidden="true" />
                Харьцуулах
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-10">
        <div className="grid gap-10 lg:grid-cols-[1fr_300px]">
          <div className="order-2 min-w-0 lg:order-1">
            <p className="text-lg leading-relaxed text-ink-muted">{u.description}</p>

            <h2 className="mt-10 text-2xl font-extrabold">Давуу ба анхаарах тал</h2>
            <p className="mt-1 text-sm text-ink-faint">
              Шударга байхыг хичээсэн — энэ нь сурталчилгаа биш, чиглүүлэг.
            </p>
            <div className="mt-4">
              <ProsCons pros={u.pros} cons={u.cons} />
            </div>

            <h2 className="mt-10 text-2xl font-extrabold">
              Мэргэжлүүд <span className="nums text-ink-faint">({u.majors.length})</span>
            </h2>
            <p className="mt-1 text-sm text-ink-faint">
              Босго оноо нь баталгаажаагүй жишиг утга. Албан ёсны журмаар шалгана уу.
            </p>
            <div className="mt-4">
              <MajorsTable majors={u.majors} showField />
            </div>

            <Disclaimer className="mt-10" />
          </div>

          {/* Facts sidebar */}
          <aside className="order-1 lg:order-2">
            <div className="rounded-card border border-hairline bg-surface p-5 shadow-card lg:sticky lg:top-20">
              <h2 className="text-sm font-semibold text-ink-faint">Товч мэдээлэл</h2>
              <dl className="mt-3 grid grid-cols-2 gap-4 lg:grid-cols-1">
                {facts.map((f) => (
                  <div key={f.label} className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-tengri-tint text-tengri">
                      <f.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <dt className="text-xs text-ink-faint">{f.label}</dt>
                      <dd className="nums truncate text-sm font-semibold text-ink">{f.value}</dd>
                    </span>
                  </div>
                ))}
              </dl>

              {(u.phone || u.email) && (
                <div className="mt-5 space-y-2 border-t border-hairline pt-4 text-sm">
                  {u.phone && (
                    <a
                      href={`tel:${u.phone}`}
                      className="flex items-center gap-2 text-ink-muted hover:text-tengri"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      {u.phone}
                    </a>
                  )}
                  {u.email && (
                    <a
                      href={`mailto:${u.email}`}
                      className="flex items-center gap-2 text-ink-muted hover:text-tengri"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      {u.email}
                    </a>
                  )}
                </div>
              )}
            </div>
          </aside>
        </div>
      </Container>
    </>
  );
}
