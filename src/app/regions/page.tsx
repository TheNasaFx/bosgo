import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { UniversityCard } from "@/components/university/UniversityCard";
import { universitiesByAimag } from "@/data";
import { ubVsLocal } from "@/data/guide";

export const metadata: Metadata = {
  title: "Орон нутагт суралцах",
  description:
    "Аймаг бүрийн их сургууль, салбаруудыг хараарай. Улаанбаатар vs орон нутагт суралцахын давуу болон сул талыг шударгаар жишсэн зөвлөгөө.",
};

export default function RegionsPage() {
  const groups = universitiesByAimag();
  const local = groups.filter((g) => g.aimag !== "Улаанбаатар");
  const ub = groups.find((g) => g.aimag === "Улаанбаатар");

  return (
    <>
      <PageHeader
        eyebrow="Орон нутаг"
        title="Хаана суралцах вэ?"
        description="Нийслэлд үү, эсвэл орон нутагтаа юу? Хоёулангийнх нь бодит давуу, сул талыг хараад өөртөө тохирохоо шийдээрэй."
      />

      <Container className="py-10">
        {/* УБ vs орон нутаг */}
        <SectionHeading
          eyebrow="Шударга харьцуулалт"
          title="Улаанбаатар уу, орон нутаг уу?"
          description="Аль аль нь давуу талтай. Чухал зүйлсээ жагсаагаад өөрийн нөхцөлд тааруулж жиш."
        />
        <div className="mt-6 overflow-hidden rounded-card border border-hairline">
          <div className="grid grid-cols-1 divide-y divide-hairline sm:grid-cols-3 sm:divide-x sm:divide-y-0 bg-sky/40">
            <div className="px-5 py-3 text-sm font-semibold text-ink">Асуудал</div>
            <div className="px-5 py-3 text-sm font-semibold text-tengri">Улаанбаатар</div>
            <div className="px-5 py-3 text-sm font-semibold text-altan-deep">Орон нутаг</div>
          </div>
          {ubVsLocal.map((row) => (
            <div
              key={row.topic}
              className="grid grid-cols-1 divide-y divide-hairline border-t border-hairline bg-surface sm:grid-cols-3 sm:divide-x sm:divide-y-0"
            >
              <div className="px-5 py-4 text-sm font-semibold text-ink">{row.topic}</div>
              <div className="px-5 py-4 text-sm text-ink-muted">{row.ub}</div>
              <div className="px-5 py-4 text-sm text-ink-muted">{row.local}</div>
            </div>
          ))}
        </div>

        {/* Local universities by aimag */}
        <div className="mt-14">
          <SectionHeading
            eyebrow="Орон нутгийн сургуулиуд"
            title="Аймаг дахь сургууль, салбарууд"
            description="Гэртээ ойр, бага зардлаар суралцах боломжийг олгодог орон нутгийн сургуулиуд."
          />
          <div className="mt-6 space-y-10">
            {local.map((g) => (
              <section key={g.aimag}>
                <h3 className="inline-flex items-center gap-2 text-lg font-bold text-ink">
                  <MapPin className="h-5 w-5 text-tengri" aria-hidden="true" />
                  {g.aimag}
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {g.universities.map((u) => (
                    <UniversityCard key={u.id} university={u} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>

        {/* Ulaanbaatar */}
        {ub && (
          <div className="mt-14">
            <SectionHeading
              eyebrow="Нийслэл"
              title="Улаанбаатар хотын сургуулиуд"
              description="Хамгийн өргөн сонголт, дадлага, ажлын байр энд төвлөрдөг."
            />
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {ub.universities.map((u) => (
                <UniversityCard key={u.id} university={u} />
              ))}
            </div>
          </div>
        )}

        <Disclaimer className="mt-12" />
      </Container>
    </>
  );
}
