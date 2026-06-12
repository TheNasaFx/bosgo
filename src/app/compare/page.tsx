import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { CompareClient } from "@/components/compare/CompareClient";
import { fields, universities } from "@/data";

export const metadata: Metadata = {
  title: "Сургууль харьцуулах",
  description: "2–3 их сургуулийг гол үзүүлэлт, нийтлэг чиглэлийн босго оноогоор зэрэгцүүлэн харьцуулна.",
};

export default function ComparePage() {
  const fieldOptions = fields.map((f) => ({ id: f.id, name: f.name }));
  return (
    <>
      <PageHeader
        eyebrow="Харьцуулах"
        title="Сургуулиудыг зэрэгцүүлэн харьцуулах"
        description="Гол үзүүлэлт болон нийтлэг мэргэжлийн босго оноог зэрэгцүүлж, мэдээлэлд тулгуурлан шийдээрэй."
      />
      <Container className="py-10">
        <CompareClient universities={universities} fields={fieldOptions} />
        <Disclaimer className="mt-10" />
      </Container>
    </>
  );
}
