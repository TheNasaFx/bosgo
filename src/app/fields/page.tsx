import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { FieldIcon } from "@/components/ui/FieldIcon";
import { fields, majorCountByField } from "@/data";

export const metadata: Metadata = {
  title: "Мэргэжлийн чиглэлүүд",
  description:
    "Мэдээллийн технологи, анагаах, инженер, багш зэрэг 12 мэргэжлийн чиглэлийг судалж, Монгол дахь ажлын зах зээлийн төлөвийг хараарай.",
};

export default function FieldsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Мэргэжлийн чиглэл"
        title="Мэргэжлийн чиглэлүүд"
        description="Сонирхсон салбараа сонгоод, түүнийг хаана зааж байгаа, Монголд ямар ирээдүйтэйг нь хараарай."
      />
      <Container className="py-10">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {fields.map((f) => (
            <Link
              key={f.id}
              href={`/fields/${f.slug}`}
              className="group flex h-full flex-col rounded-card border border-hairline bg-surface p-5 shadow-card transition hover:-translate-y-0.5 hover:border-tengri/30 hover:shadow-lift"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-tengri-tint text-tengri">
                  <FieldIcon name={f.icon} className="h-6 w-6" />
                </span>
                <span className="nums text-sm text-ink-faint">{majorCountByField(f.id)} мэргэжил</span>
              </div>
              <h2 className="mt-4 text-lg font-bold text-ink group-hover:text-tengri">{f.name}</h2>
              <p className="mt-1 flex-1 text-sm text-ink-muted">{f.description}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-tengri">
                Дэлгэрэнгүй
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </>
  );
}
