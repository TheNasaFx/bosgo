"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Fuse from "fuse.js";
import { Search, X } from "lucide-react";
import { searchDocs } from "@/lib/search";
import { Badge } from "@/components/ui/Badge";

// Rendered only while open (mounted by the caller), so query state resets each
// time it opens and there is no open/closed state to sync inside an effect.
export function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const fuse = useMemo(
    () =>
      new Fuse(searchDocs, {
        keys: [
          { name: "title", weight: 0.7 },
          { name: "subtitle", weight: 0.3 },
        ],
        threshold: 0.4,
        ignoreLocation: true,
      }),
    [],
  );

  const results = useMemo(() => {
    const term = q.trim();
    if (!term) return [];
    return fuse.search(term).slice(0, 14).map((r) => r.item);
  }, [q, fuse]);

  // Focus the field and lock body scroll while open; restore on unmount.
  useEffect(() => {
    inputRef.current?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        aria-label="Хайлтыг хаах"
        className="absolute inset-0 bg-night/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Хайлт"
        className="relative mx-auto mt-[8vh] w-[92%] max-w-xl overflow-hidden rounded-card bg-surface shadow-lift"
      >
        <div className="flex items-center gap-3 border-b border-hairline px-4">
          <Search className="h-5 w-5 shrink-0 text-ink-faint" aria-hidden="true" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Сургууль, мэргэжил, чиглэл хайх…"
            className="w-full bg-transparent py-4 text-base text-ink outline-none placeholder:text-ink-faint"
            type="search"
            aria-label="Хайх үг"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-ink-faint hover:bg-sky hover:text-ink"
            aria-label="Хаах"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {q.trim() === "" && (
            <p className="px-3 py-6 text-center text-sm text-ink-faint">
              Сургуулийн нэр, мэргэжил эсвэл чиглэлээ бичээд хайгаарай.
            </p>
          )}
          {q.trim() !== "" && results.length === 0 && (
            <p className="px-3 py-6 text-center text-sm text-ink-faint">
              «{q}» гэсэн илэрц олдсонгүй. Өөр үгээр хайж үзээрэй.
            </p>
          )}
          <ul>
            {results.map((r, i) => (
              <li key={`${r.href}-${r.title}-${i}`}>
                <Link
                  href={r.href}
                  onClick={onClose}
                  className="flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 hover:bg-sky"
                >
                  <span className="min-w-0">
                    <span className="block truncate font-medium text-ink">{r.title}</span>
                    <span className="block truncate text-xs text-ink-faint">{r.subtitle}</span>
                  </span>
                  <Badge variant="neutral">{r.type}</Badge>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
