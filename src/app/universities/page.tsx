import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { UniversityExplorer } from "@/components/university/UniversityExplorer";
import { aimags, fields, stats, universities } from "@/data";

export const metadata: Metadata = {
  title: "Их сургуулиуд",
  description:
    "Монголын их, дээд сургуулиудыг төрөл, аймаг, мэргэжлийн чиглэлээр шүүж, хайж судлаарай.",
};

export default function UniversitiesPage() {
  const fieldOptions = fields.map((f) => ({ id: f.id, name: f.name }));
  return (
    <>
      <PageHeader
        eyebrow="Их сургуулиуд"
        title="Их, дээд сургуулиуд"
        description={`Нийт ${stats.universities} сургуулийг төрөл, аймаг, чиглэлээр шүүж, хайж үзээрэй.`}
      />
      <Container className="py-10">
        <UniversityExplorer universities={universities} fields={fieldOptions} aimags={aimags} />
        <Disclaimer className="mt-10" />
      </Container>
    </>
  );
}
