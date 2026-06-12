"use client";

import { useMemo, useState } from "react";
import Fuse from "fuse.js";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { University } from "@/data/types";
import { UniversityCard } from "@/components/university/UniversityCard";

interface FieldOption {
  id: string;
  name: string;
}

type TypeFilter = "Бүгд" | "Төрийн" | "Хувийн";

export function UniversityExplorer({
  universities,
  fields,
  aimags,
}: {
  universities: University[];
  fields: FieldOption[];
  aimags: string[];
}) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<TypeFilter>("Бүгд");
  const [aimag, setAimag] = useState("");
  const [fieldId, setFieldId] = useState("");

  const fuse = useMemo(
    () =>
      new Fuse(universities, {
        keys: ["name", "shortName", "city", "aimag"],
        threshold: 0.4,
        ignoreLocation: true,
      }),
    [universities],
  );

  const results = useMemo(() => {
    let list = universities;
    const term = query.trim();
    if (term) list = fuse.search(term).map((r) => r.item);
    if (type !== "Бүгд") list = list.filter((u) => u.type === type);
    if (aimag) list = list.filter((u) => u.aimag === aimag);
    if (fieldId) list = list.filter((u) => u.majors.some((m) => m.fieldId === fieldId));
    return list;
  }, [universities, fuse, query, type, aimag, fieldId]);

  const hasFilters = query.trim() !== "" || type !== "Бүгд" || aimag !== "" || fieldId !== "";

  function clearAll() {
    setQuery("");
    setType("Бүгд");
    setAimag("");
    setFieldId("");
  }

  return (
    <div>
      <div className="rounded-card border border-hairline bg-surface p-4 shadow-card">
        <label className="flex items-center gap-3 rounded-pill border border-hairline bg-paper px-4">
          <Search className="h-5 w-5 shrink-0 text-ink-faint" aria-hidden="true" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            type="search"
            placeholder="Сургуулийн нэрээр хайх…"
            aria-label="Сургууль хайх"
            className="w-full bg-transparent py-2.5 text-ink outline-none placeholder:text-ink-faint"
          />
        </label>

        <div className="mt-3 flex flex-wrap items-center gap-3">
          <div
            className="inline-flex rounded-pill border border-hairline bg-paper p-0.5"
            role="group"
            aria-label="Сургуулийн төрөл"
          >
            {(["Бүгд", "Төрийн", "Хувийн"] as TypeFilter[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setType(t)}
                aria-pressed={type === t}
                className={
                  "rounded-pill px-3.5 py-1.5 text-sm font-medium transition " +
                  (type === t ? "bg-tengri text-white" : "text-ink-muted hover:text-ink")
                }
              >
                {t}
              </button>
            ))}
          </div>

          <span className="inline-flex items-center gap-2 text-ink-faint">
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          </span>

          <select
            value={aimag}
            onChange={(e) => setAimag(e.target.value)}
            aria-label="Аймаг, нийслэлээр шүүх"
            className="rounded-pill border border-hairline bg-paper px-3.5 py-2 text-sm text-ink"
          >
            <option value="">Бүх аймаг</option>
            {aimags.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>

          <select
            value={fieldId}
            onChange={(e) => setFieldId(e.target.value)}
            aria-label="Чиглэлээр шүүх"
            className="rounded-pill border border-hairline bg-paper px-3.5 py-2 text-sm text-ink"
          >
            <option value="">Бүх чиглэл</option>
            {fields.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </select>

          {hasFilters && (
            <button
              type="button"
              onClick={clearAll}
              className="inline-flex items-center gap-1 rounded-pill px-3 py-1.5 text-sm text-ink-muted hover:bg-sky hover:text-ink"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              Цэвэрлэх
            </button>
          )}
        </div>
      </div>

      <p className="mt-4 text-sm text-ink-muted" aria-live="polite">
        <span className="nums font-semibold text-ink">{results.length}</span> сургууль олдлоо
      </p>

      {results.length === 0 ? (
        <div className="mt-6 rounded-card border border-dashed border-hairline bg-surface p-10 text-center">
          <p className="font-semibold text-ink">Илэрц олдсонгүй</p>
          <p className="mt-1 text-sm text-ink-muted">Шүүлтүүрээ өөрчилж эсвэл цэвэрлэж үзээрэй.</p>
          <button
            type="button"
            onClick={clearAll}
            className="mt-4 inline-flex items-center gap-1 rounded-pill bg-tengri px-4 py-2 text-sm font-semibold text-white"
          >
            Шүүлтүүр цэвэрлэх
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {results.map((u) => (
            <UniversityCard key={u.id} university={u} />
          ))}
        </div>
      )}
    </div>
  );
}
