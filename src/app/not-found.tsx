import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center py-24 text-center sm:py-32">
      <p className="nums font-display text-6xl font-extrabold text-tengri">404</p>
      <h1 className="mt-4 text-2xl font-extrabold sm:text-3xl">Хуудас олдсонгүй</h1>
      <p className="mt-2 max-w-sm text-ink-muted">
        Таны хайсан хуудас байхгүй эсвэл хаяг нь өөрчлөгдсөн байж магадгүй.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-pill bg-tengri px-5 py-3 font-semibold text-white transition hover:bg-tengri-strong"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Нүүр хуудас руу буцах
      </Link>
    </Container>
  );
}
