import Link from "next/link";
import { ArrowRight, Gauge, GraduationCap, MapPin, Plane, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HeroSearch } from "@/components/home/HeroSearch";
import { HeroDemo } from "@/components/home/HeroDemo";
import { Countdown } from "@/components/ui/Countdown";
import { TaskCard } from "@/components/home/TaskCard";
import { FieldCard } from "@/components/field/FieldCard";
import { UniversityCard } from "@/components/university/UniversityCard";
import { fields, site, stats, universities } from "@/data";
import { groupDigits } from "@/lib/utils";

const tasks = [
  {
    href: "/universities",
    icon: GraduationCap,
    title: "Сургуулиа сонгох",
    description: "Бүх их сургуулийг шүүж, харьцуулж судал.",
  },
  {
    href: "/scores",
    icon: Gauge,
    title: "Оноогоо шалгах",
    description: "Оноогоороо аль мэргэжилд тэнцэхээ хараарай.",
  },
  {
    href: "/regions",
    icon: MapPin,
    title: "Орон нутагт суралцах",
    description: "Аймаг бүрийн сургууль, салбарууд.",
  },
  {
    href: "/abroad",
    icon: Plane,
    title: "Гадаадад суралцах",
    description: "Тэтгэлэг, шалгалт, бэлтгэлийн зураглал.",
  },
];

export default function HomePage() {
  const statItems = [
    { value: stats.universities, label: "их сургууль" },
    { value: stats.majors, label: "мэргэжил" },
    { value: stats.fields, label: "чиглэл" },
    { value: stats.aimags, label: "аймаг, нийслэл" },
  ];

  return (
    <>
      {/* Hero — хөх тэнгэр */}
      <section className="relative overflow-hidden bg-tengri-sky text-white">
        {/* Lattice-diamond motif — the logo glyph, enlarged once as the hero flourish */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-24 hidden text-white/[0.07] lg:block"
        >
          <svg width="560" height="560" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M100 2 198 100 100 198 2 100Z" />
            <path d="M100 38 162 100 100 162 38 100Z" />
            <path d="M100 70 130 100 100 130 70 100Z" />
            <path d="M100 2V198M2 100H198" />
            <path d="M52 52 148 148M148 52 52 148" strokeOpacity="0.6" />
          </svg>
        </div>
        <Container className="relative py-14 sm:py-20 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            {/* Left — message */}
            <div>
              <p className="inline-flex items-center gap-2 rounded-pill bg-white/12 px-3 py-1 text-xs font-medium text-white ring-1 ring-white/15">
                <Sparkles className="h-3.5 w-3.5 text-altan" aria-hidden="true" />
                ЭЕШ-ийн дараах сонголтын заавар
              </p>
              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                Оноогоо мэдсэн бол, сургуулиа олно.
              </h1>
              <p className="mt-4 max-w-xl text-lg text-white/85">
                ЭЕШ-ийн оноогоороо аль их сургууль, ямар мэргэжилд тэнцэхээ хэдхэн секундэд
                хараарай. Үнэгүй, бодитой, шударга мэдээлэл.
              </p>

              <div className="mt-7 max-w-lg">
                <HeroSearch />
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Link
                  href="/scores"
                  className="inline-flex items-center gap-2 rounded-pill bg-altan px-5 py-3 font-semibold text-ink shadow-lift transition hover:brightness-105"
                >
                  <Gauge className="h-5 w-5" aria-hidden="true" />
                  Оноогоо шалгах
                </Link>
                <Link
                  href="/universities"
                  className="inline-flex items-center gap-2 rounded-pill bg-white/10 px-5 py-3 font-semibold text-white ring-1 ring-white/25 transition hover:bg-white/15"
                >
                  Сургуулиудыг үзэх
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-8 border-t border-white/15 pt-6">
                <Countdown targetISO={site.examDateISO} />
              </div>
            </div>

            {/* Right — product preview */}
            <div className="flex justify-center lg:justify-end">
              <HeroDemo />
            </div>
          </div>
        </Container>
      </section>

      {/* Task cards */}
      <Container className="py-14 sm:py-16">
        <h2 className="sr-only">Юунаас эхлэх вэ?</h2>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {tasks.map((t) => (
            <TaskCard key={t.href} {...t} />
          ))}
        </div>

        {/* Honest stats — derived from data */}
        <div className="mt-10 grid grid-cols-2 gap-3 rounded-card border border-hairline bg-sky/60 p-5 sm:grid-cols-4">
          {statItems.map((s) => (
            <div key={s.label} className="text-center">
              <p className="nums text-3xl font-bold text-tengri">{groupDigits(s.value)}</p>
              <p className="mt-0.5 text-sm text-ink-muted">{s.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-2 text-center text-xs text-ink-faint">
          Тоонууд нь сайтын өгөгдлөөс шууд гарсан. Зарим мэдээлэл баталгаажаагүй тул лавлах
          зориулалттай.
        </p>
      </Container>

      {/* Featured fields */}
      <section className="bg-paper">
        <Container className="py-14 sm:py-16">
          <div className="flex items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Мэргэжлийн чиглэл"
              title="Чиглэлээр нь судлаарай"
              description="Сонирхсон салбараа сонгоод, түүнийг хаана зааж байгааг хараарай."
            />
            <Link
              href="/fields"
              className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-tengri hover:text-tengri-strong sm:inline-flex"
            >
              Бүгд
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {fields.slice(0, 6).map((f) => (
              <FieldCard key={f.id} field={f} />
            ))}
          </div>
          <Link
            href="/fields"
            className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-tengri hover:text-tengri-strong sm:hidden"
          >
            Бүх чиглэл
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Container>
      </section>

      {/* Featured universities */}
      <section className="bg-sky/40">
        <Container className="py-14 sm:py-16">
          <div className="flex items-end justify-between gap-4">
            <SectionHeading eyebrow="Их сургуулиуд" title="Зарим сургууль" />
            <Link
              href="/universities"
              className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-tengri hover:text-tengri-strong sm:inline-flex"
            >
              Бүгд ({stats.universities})
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {universities.slice(0, 6).map((u) => (
              <UniversityCard key={u.id} university={u} />
            ))}
          </div>
        </Container>
      </section>

      {/* CTA to matcher */}
      <Container className="py-14 sm:py-16">
        <div className="relative overflow-hidden rounded-card bg-night px-6 py-12 text-center sm:px-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -left-12 text-white/[0.06]"
          >
            <svg width="240" height="240" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M100 2 198 100 100 198 2 100Z" />
              <path d="M100 50 150 100 100 150 50 100Z" />
              <path d="M100 2V198M2 100H198" />
            </svg>
          </div>
          <h2 className="relative mx-auto max-w-xl text-2xl font-extrabold text-white sm:text-3xl">
            Оноогоо оруулаад, тэнцэх сургуулиа яг одоо олоорой.
          </h2>
          <p className="relative mx-auto mt-3 max-w-lg text-sky-deep/80">
            Сонгосон хичээлийнхээ оноог бичихэд л таны тэнцэх боломжтой бүх мэргэжил харагдана.
          </p>
          <Link
            href="/scores"
            className="relative mt-6 inline-flex items-center gap-2 rounded-pill bg-altan px-6 py-3 font-semibold text-ink shadow-lift transition hover:brightness-105"
          >
            <Gauge className="h-5 w-5" aria-hidden="true" />
            Оноогоо шалгах
          </Link>
        </div>
      </Container>
    </>
  );
}
