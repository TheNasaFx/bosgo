"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { SearchOverlay } from "@/components/search/SearchOverlay";

export function HeroSearch() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex w-full items-center gap-3 rounded-pill bg-white px-5 py-4 text-left shadow-lift ring-1 ring-white/30 transition hover:ring-white/60"
      >
        <Search className="h-5 w-5 shrink-0 text-tengri" aria-hidden="true" />
        <span className="truncate text-ink-faint">Сургууль, мэргэжил, чиглэл хайх…</span>
      </button>
      {open && <SearchOverlay onClose={() => setOpen(false)} />}
    </>
  );
}
