import type { Metadata } from "next";
import { CheckCircle2, ExternalLink, Languages } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { Badge } from "@/components/ui/Badge";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";
import { scholarships } from "@/data";
import { abroadChecklist, abroadTimeline, languageTests } from "@/data/guide";

export const metadata: Metadata = {
  title: "Гадаадад суралцах",
  description:
    "Япон MEXT, Солонгос GKS, Хятад CSC зэрэг тэтгэлэг, хэлний шалгалт, 12 сарын бэлтгэлийн зураглал, бичиг баримтын жагсаалт.",
};

export default function AbroadPage() {
  return (
    <>
      <PageHeader
        eyebrow="Гадаадад суралцах"
        title="Гадаадад тэтгэлгээр суралцах зам"
        description="Тэтгэлэг, хэлний шалгалт, бэлтгэлийн хугацаа, бичиг баримт — алхам алхмаар. Бүх мэдээллийг албан эх сурвалжаар баталгаажуулаарай."
      />

      <Container className="py-10">
        {/* Scholarships */}
        <SectionHeading
          eyebrow="Тэтгэлэг"
          title="Томоохон тэтгэлгүүд"
          description="Хугацаа, нөхцөл жил бүр өөрчлөгддөг тул зөвхөн албан хуудсыг лавлана уу."
        />
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {scholarships.map((s) => (
            <article
              key={s.id}
              className="flex h-full flex-col rounded-card border border-hairline bg-surface p-5 shadow-card"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-bold text-ink">{s.name}</h3>
                <VerifiedBadge verified={s.verified} />
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <Badge variant="neutral">{s.country}</Badge>
                <Badge variant="altan">{s.level}</Badge>
              </div>
              <p className="mt-3 text-sm text-ink-muted">{s.coverage}</p>
              <dl className="mt-3 text-sm">
                <dt className="font-semibold text-ink">Хугацаа</dt>
                <dd className="text-ink-muted">{s.typicalDeadline}</dd>
              </dl>
              <ul className="mt-3 space-y-1.5">
                {s.requirements.map((r) => (
                  <li key={r} className="flex gap-2 text-sm text-ink-muted">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-tengri" aria-hidden="true" />
                    {r}
                  </li>
                ))}
              </ul>
              <a
                href={s.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-tengri hover:text-tengri-strong"
              >
                Албан хуудас
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>

        {/* Language tests */}
        <div className="mt-14">
          <SectionHeading
            eyebrow="Хэлний шалгалт"
            title="Хэлний шалгалтууд"
            description="Зорилтот орноосоо хамаараад дараах шалгалтуудын аль нэгийг өгөх шаардлагатай."
          />
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {languageTests.map((t) => (
              <div key={t.name} className="rounded-card border border-hairline bg-surface p-4">
                <h3 className="inline-flex items-center gap-2 font-display font-extrabold text-ink">
                  <Languages className="h-4 w-4 text-tengri" aria-hidden="true" />
                  {t.name}
                </h3>
                <p className="mt-1 text-sm text-ink-muted">{t.forWhat}</p>
                <p className="mt-1 text-xs text-ink-faint">{t.note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="mt-14">
          <SectionHeading
            eyebrow="Бэлтгэлийн зураглал"
            title="11-р ангиас эхэлсэн 12 сарын төлөвлөгөө"
            description="Эрт эхэлсэн нь хожимддоггүй. Доорх дарааллаар алхам алхмаар бэлдээрэй."
          />
          <ol className="mt-6 space-y-0">
            {abroadTimeline.map((step, i) => (
              <li key={step.title} className="relative flex gap-4 pb-6 last:pb-0">
                <div className="flex flex-col items-center">
                  <span className="nums flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-tengri text-sm font-semibold text-white">
                    {i + 1}
                  </span>
                  {i < abroadTimeline.length - 1 && (
                    <span className="mt-1 w-px flex-1 bg-hairline" aria-hidden="true" />
                  )}
                </div>
                <div className="pb-2">
                  <p className="text-xs font-semibold text-tengri">{step.period}</p>
                  <h3 className="mt-0.5 font-bold text-ink">{step.title}</h3>
                  <p className="mt-1 text-sm text-ink-muted">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Document checklist */}
        <div className="mt-14">
          <SectionHeading eyebrow="Бичиг баримт" title="Бүрдүүлэх бичиг баримтын жагсаалт" />
          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {abroadChecklist.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 rounded-xl border border-hairline bg-surface px-4 py-3 text-sm text-ink-muted"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-state-high" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <Disclaimer className="mt-12" />
      </Container>
    </>
  );
}
