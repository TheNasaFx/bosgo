import type { Metadata } from "next";
import { AlertTriangle, ListChecks } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { FaqAccordion } from "@/components/guide/FaqAccordion";
import { faq } from "@/data/faq";
import { commonMistakes, examSteps, scoringPoints } from "@/data/guide";
import { site } from "@/data/config";

export const metadata: Metadata = {
  title: "Гарын авлага",
  description:
    "ЭЕШ хэрхэн ажилладаг, бүртгэл, 200–800 оноо хэрхэн тооцогддог, сонголтын журам, түгээмэл алдаанууд болон байнга асуудаг асуултууд.",
};

export default function GuidePage() {
  return (
    <>
      <PageHeader
        eyebrow="Гарын авлага"
        title="ЭЕШ ба элсэлт — алхам алхмаар"
        description="Шалгалтаас сонголт хүртэл бүхнийг энгийн үгээр. Журамтай холбоотой нарийн зүйлсээ eec.mn-ээс баталгаажуулаарай."
      />

      <Container className="py-10">
        <div className="mx-auto max-w-3xl">
          {/* Exam steps */}
          <SectionHeading eyebrow="Үндсэн ойлголт" title="ЭЕШ хэрхэн явагддаг вэ?" />
          <ol className="mt-6 space-y-0">
            {examSteps.map((step, i) => (
              <li key={step.title} className="relative flex gap-4 pb-6 last:pb-0">
                <div className="flex flex-col items-center">
                  <span className="nums flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-tengri text-sm font-semibold text-white">
                    {i + 1}
                  </span>
                  {i < examSteps.length - 1 && (
                    <span className="mt-1 w-px flex-1 bg-hairline" aria-hidden="true" />
                  )}
                </div>
                <div className="pb-1">
                  <h3 className="font-bold text-ink">{step.title}</h3>
                  <p className="mt-1 text-sm text-ink-muted">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>

          {/* Scoring */}
          <div className="mt-12 rounded-card border border-hairline bg-sky/40 p-6">
            <SectionHeading
              eyebrow="Оноо"
              title="200–800 оноо гэж юу вэ?"
            />
            <ul className="mt-4 space-y-2.5">
              {scoringPoints.map((p) => (
                <li key={p} className="flex gap-2.5 text-ink-muted">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-tengri" aria-hidden="true" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-ink-faint">
              Бүртгэлийг{" "}
              <a
                href={site.official.burtgel}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-tengri hover:underline"
              >
                burtgel.eec.mn
              </a>{" "}
              дээр хийдэг бөгөөд нарийн журмыг{" "}
              <a
                href={site.official.eec}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-tengri hover:underline"
              >
                eec.mn
              </a>
              -ээс шалгана уу.
            </p>
          </div>

          {/* Common mistakes */}
          <div className="mt-12">
            <SectionHeading
              eyebrow="Анхааруулга"
              title="Түгээмэл 10 алдаа"
              description="12-р ангийнхны сургууль сонгохдоо хамгийн их гаргадаг алдаанууд."
            />
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {commonMistakes.map((m, i) => (
                <div key={m.title} className="rounded-card border border-hairline bg-surface p-4">
                  <h3 className="flex items-start gap-2 font-semibold text-ink">
                    <AlertTriangle
                      className="mt-0.5 h-4 w-4 shrink-0 text-state-risk"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="nums mr-1 text-ink-faint">{i + 1}.</span>
                      {m.title}
                    </span>
                  </h3>
                  <p className="mt-1.5 pl-6 text-sm text-ink-muted">{m.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ */}
          <div className="mt-12">
            <SectionHeading
              eyebrow="Асуулт хариулт"
              title="Түгээмэл асуултууд"
              description="Сурагчдын байнга асуудаг асуултууд, энгийн хариулт."
            />
            <div className="mt-6">
              <FaqAccordion items={faq} />
            </div>
            <p className="mt-4 inline-flex items-center gap-2 text-sm text-ink-faint">
              <ListChecks className="h-4 w-4" aria-hidden="true" />
              Хариулт олдоогүй бол eec.mn-ийн албан мэдээллийг үзээрэй.
            </p>
          </div>

          <Disclaimer className="mt-12" />
        </div>
      </Container>
    </>
  );
}
