import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScoreMatcher } from "@/components/scores/ScoreMatcher";
import { MasterScoreTable } from "@/components/scores/MasterScoreTable";
import { aimags, fields, stats, universities } from "@/data";

export const metadata: Metadata = {
  title: "Босго оноо ба Оноогоо шалгах",
  description:
    "ЭЕШ-ийн оноогоо оруулаад тэнцэх боломжтой мэргэжлүүдээ хараарай. Бүх сургууль, мэргэжлийн босго онооны нэгдсэн хүснэгт.",
};

export default function ScoresPage() {
  const fieldOptions = fields.map((f) => ({ id: f.id, name: f.name }));

  return (
    <>
      <PageHeader
        eyebrow="Босго оноо"
        title="Оноогоо шалгаад, тэнцэх мэргэжлээ олоорой"
        description="Өгсөн хичээлийнхээ оноог оруулмагц тэнцэх боломжтой бүх мэргэжил гурван түвшнээр харагдана. Үр дүн хадгалагдаж, холбоосоор хуваалцах боломжтой."
      />

      <Container className="py-10">
        <ScoreMatcher universities={universities} fields={fieldOptions} aimags={aimags} />

        <div className="mt-16">
          <SectionHeading
            eyebrow="Нэгдсэн хүснэгт"
            title="Бүх босго оноо нэг дор"
            description={`${stats.universities} сургуулийн ${stats.majors} мэргэжлийн босго оноог эрэмбэлж, шүүж үзээрэй.`}
          />
          <p className="mt-2 text-xs text-ink-faint">
            «◦» тэмдэгтэй мэргэжлийн босго оноо баталгаажаагүй жишиг утга.
          </p>
          <div className="mt-5">
            <MasterScoreTable universities={universities} fields={fieldOptions} aimags={aimags} />
          </div>
        </div>

        <Disclaimer className="mt-10" />
      </Container>
    </>
  );
}
