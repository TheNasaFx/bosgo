import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LogoMark } from "@/components/brand/Logo";
import { navItems, site } from "@/data/config";
import { formatMongolianDate } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="mt-20 bg-night text-sky-deep">
      <Container className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-2">
          <span className="inline-flex items-center gap-2 text-white">
            <LogoMark className="text-altan" />
            <span className="font-display text-lg font-extrabold">Босго</span>
          </span>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-sky-deep/80">
            {site.tagline}. ЭЕШ-ийн дараа сургуулиа ухаалгаар сонгоход туслах үнэгүй заавар.
          </p>
          <p className="mt-4 max-w-sm text-xs leading-relaxed text-sky-deep/60">
            Энэ сайт дахь мэдээлэл нь зөвхөн лавлах зориулалттай. Босго оноо, элсэлтийн журам жил
            бүр өөрчлөгддөг тул эцсийн шийдвэрээ албан ёсны эх сурвалжаар баталгаажуулна уу.
          </p>
        </div>

        <nav aria-label="Хуудсууд">
          <h2 className="text-sm font-semibold text-white">Хуудсууд</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sky-deep/80 hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold text-white">Албан ёсны эх сурвалж</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a
                href={site.official.eec}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sky-deep/80 hover:text-white"
              >
                eec.mn
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={site.official.burtgel}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sky-deep/80 hover:text-white"
              >
                burtgel.eec.mn
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-1 py-5 text-xs text-sky-deep/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Босго. Үнэгүй, нээлттэй эх сурвалж.</p>
          <p>Мэдээлэл сүүлд шинэчлэгдсэн: {formatMongolianDate(site.lastUpdated)}</p>
        </Container>
      </div>
    </footer>
  );
}
