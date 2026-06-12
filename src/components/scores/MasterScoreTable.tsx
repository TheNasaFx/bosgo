"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp, ChevronsUpDown, Search } from "lucide-react";
import type { University } from "@/data/types";
import { getFieldById, majorMarkerThreshold } from "@/data";
import { tugrikMillions } from "@/lib/utils";

interface FieldOption {
  id: string;
  name: string;
}

interface Row {
  uniShort: string;
  uniSlug: string;
  type: "Төрийн" | "Хувийн";
  aimag: string;
  majorName: string;
  fieldId: string;
  fieldName: string;
  threshold: number | null;
  tuition: number | null;
  verified: boolean;
}

type SortKey = "uni" | "major" | "threshold" | "tuition";
type TypeFilter = "Бүгд" | "Төрийн" | "Хувийн";

export function MasterScoreTable({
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
  const [sortKey, setSortKey] = useState<SortKey>("threshold");
  const [asc, setAsc] = useState(false);

  const rows = useMemo<Row[]>(() => {
    return universities.flatMap((u) =>
      u.majors.map((m) => ({
        uniShort: u.shortName,
        uniSlug: u.slug,
        type: u.type,
        aimag: u.aimag,
        majorName: m.name,
        fieldId: m.fieldId,
        fieldName: getFieldById(m.fieldId)?.name ?? "",
        threshold: majorMarkerThreshold(m),
        tuition: m.tuitionPerYearMNT ?? null,
        verified: m.verified,
      })),
    );
  }, [universities]);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    let list = rows.filter((r) => {
      if (type !== "Бүгд" && r.type !== type) return false;
      if (aimag && r.aimag !== aimag) return false;
      if (fieldId && r.fieldId !== fieldId) return false;
      if (term && !`${r.majorName} ${r.uniShort}`.toLowerCase().includes(term)) return false;
      return true;
    });
    const dir = asc ? 1 : -1;
    list = [...list].sort((a, b) => {
      switch (sortKey) {
        case "uni":
          return a.uniShort.localeCompare(b.uniShort, "mn") * dir;
        case "major":
          return a.majorName.localeCompare(b.majorName, "mn") * dir;
        case "tuition":
          return ((a.tuition ?? 0) - (b.tuition ?? 0)) * dir;
        case "threshold":
        default:
          return ((a.threshold ?? 0) - (b.threshold ?? 0)) * dir;
      }
    });
    return list;
  }, [rows, query, type, aimag, fieldId, sortKey, asc]);

  function toggleSort(key: SortKey) {
    if (sortKey === key) setAsc((v) => !v);
    else {
      setSortKey(key);
      setAsc(key === "uni" || key === "major");
    }
  }

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex min-w-[200px] flex-1 items-center gap-2 rounded-pill border border-hairline bg-surface px-3">
          <Search className="h-4 w-4 shrink-0 text-ink-faint" aria-hidden="true" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            type="search"
            placeholder="Мэргэжил, сургууль хайх…"
            aria-label="Хүснэгтээс хайх"
            className="w-full bg-transparent py-2 text-sm text-ink outline-none placeholder:text-ink-faint"
          />
        </label>
        <div
          className="inline-flex rounded-pill border border-hairline bg-surface p-0.5"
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
                "rounded-pill px-3 py-1.5 text-sm font-medium transition " +
                (type === t ? "bg-tengri text-white" : "text-ink-muted hover:text-ink")
              }
            >
              {t}
            </button>
          ))}
        </div>
        <select
          value={aimag}
          onChange={(e) => setAimag(e.target.value)}
          aria-label="Аймгаар шүүх"
          className="rounded-pill border border-hairline bg-surface px-3 py-2 text-sm text-ink"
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
          className="rounded-pill border border-hairline bg-surface px-3 py-2 text-sm text-ink"
        >
          <option value="">Бүх чиглэл</option>
          {fields.map((f) => (
            <option key={f.id} value={f.id}>
              {f.name}
            </option>
          ))}
        </select>
      </div>

      <p className="mt-3 text-sm text-ink-muted" aria-live="polite">
        <span className="nums font-semibold text-ink">{filtered.length}</span> мэргэжил
      </p>

      {/* Table */}
      <div className="mt-3 max-h-[72vh] overflow-auto rounded-card border border-hairline">
        <table className="w-full min-w-[660px] border-collapse text-sm">
          <thead className="sticky top-0 z-20 bg-sky text-left">
            <tr>
              <th
                scope="col"
                className="sticky left-0 z-30 bg-sky px-4 py-3 font-semibold text-ink"
              >
                <SortButton label="Сургууль" active={sortKey === "uni"} asc={asc} onClick={() => toggleSort("uni")} />
              </th>
              <th scope="col" className="px-4 py-3 font-semibold text-ink">
                <SortButton label="Мэргэжил" active={sortKey === "major"} asc={asc} onClick={() => toggleSort("major")} />
              </th>
              <th scope="col" className="hidden px-4 py-3 font-semibold text-ink sm:table-cell">
                Чиглэл
              </th>
              <th scope="col" className="px-4 py-3 font-semibold text-ink">
                <SortButton label="Босго" active={sortKey === "threshold"} asc={asc} onClick={() => toggleSort("threshold")} />
              </th>
              <th scope="col" className="hidden px-4 py-3 font-semibold text-ink md:table-cell">
                <SortButton label="Төлбөр" active={sortKey === "tuition"} asc={asc} onClick={() => toggleSort("tuition")} />
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r, i) => (
              <tr key={`${r.uniSlug}-${r.majorName}-${i}`} className="border-t border-hairline">
                <th
                  scope="row"
                  className="sticky left-0 z-10 bg-surface px-4 py-3 text-left font-medium whitespace-nowrap"
                >
                  <Link href={`/universities/${r.uniSlug}`} className="text-tengri hover:underline">
                    {r.uniShort}
                  </Link>
                </th>
                <td className="px-4 py-3 text-ink">
                  {r.majorName}
                  {!r.verified && (
                    <span className="ml-1 align-middle text-state-risk" title="Баталгаажаагүй">
                      ◦
                    </span>
                  )}
                  <span className="block text-xs text-ink-faint sm:hidden">{r.fieldName}</span>
                </td>
                <td className="hidden px-4 py-3 text-ink-muted sm:table-cell">{r.fieldName}</td>
                <td className="nums px-4 py-3 font-semibold text-ink">
                  {r.threshold ?? "—"}
                </td>
                <td className="nums hidden px-4 py-3 text-ink-muted md:table-cell">
                  {r.tuition ? tugrikMillions(r.tuition) : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SortButton({
  label,
  active,
  asc,
  onClick,
}: {
  label: string;
  active: boolean;
  asc: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1 hover:text-tengri"
      aria-label={`${label}-аар эрэмбэлэх`}
    >
      {label}
      {active ? (
        asc ? (
          <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
        )
      ) : (
        <ChevronsUpDown className="h-3.5 w-3.5 text-ink-faint" aria-hidden="true" />
      )}
    </button>
  );
}
