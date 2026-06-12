"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, GitCompare, Plus, X } from "lucide-react";
import type { University } from "@/data/types";
import { majorMarkerThreshold, thresholdBand } from "@/data";
import { tuitionRange } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";

interface FieldOption {
  id: string;
  name: string;
}

const MAX = 3;

export function CompareClient({
  universities,
  fields,
}: {
  universities: University[];
  fields: FieldOption[];
}) {
  const [slugs, setSlugs] = useState<string[]>([]);
  const loaded = useRef(false);

  const bySlug = useMemo(() => {
    const m = new Map<string, University>();
    for (const u of universities) m.set(u.slug, u);
    return m;
  }, [universities]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get("ids");
    const parsed = raw
      ? raw
          .split(",")
          .map((s) => s.trim())
          .filter((s) => bySlug.has(s))
          .slice(0, MAX)
      : [];
    // Selection is hydrated from the shareable ?ids= URL on mount (client-only).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSlugs(Array.from(new Set(parsed)));
    loaded.current = true;
  }, [bySlug]);

  useEffect(() => {
    if (!loaded.current) return;
    const url = slugs.length ? `?ids=${slugs.join(",")}` : window.location.pathname;
    window.history.replaceState(null, "", url);
  }, [slugs]);

  const selected = slugs.map((s) => bySlug.get(s)).filter((u): u is University => Boolean(u));
  const available = universities.filter((u) => !slugs.includes(u.slug));

  function add(slug: string) {
    if (!slug) return;
    setSlugs((prev) => (prev.length >= MAX || prev.includes(slug) ? prev : [...prev, slug]));
  }
  function remove(slug: string) {
    setSlugs((prev) => prev.filter((s) => s !== slug));
  }

  // Fields taught by at least two of the selected universities.
  const sharedFields = useMemo(() => {
    if (selected.length < 2) return [];
    return fields.filter((f) => {
      const teaching = selected.filter((u) => u.majors.some((m) => m.fieldId === f.id)).length;
      return teaching >= 2;
    });
  }, [selected, fields]);

  function fieldThreshold(u: University, fieldId: string): number | null {
    const vals = u.majors
      .filter((m) => m.fieldId === fieldId)
      .map((m) => majorMarkerThreshold(m))
      .filter((v): v is number => v !== null);
    return vals.length ? Math.min(...vals) : null;
  }

  if (selected.length === 0) {
    return (
      <div className="rounded-card border border-dashed border-tengri/30 bg-tengri-tint/40 p-10 text-center">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-tengri shadow-card">
          <GitCompare className="h-7 w-7" aria-hidden="true" />
        </span>
        <h2 className="mt-4 text-xl font-extrabold text-ink">Харьцуулах сургуулиа сонгоно уу</h2>
        <p className="mx-auto mt-2 max-w-sm text-ink-muted">
          2–3 их сургуулийг сонгоод гол үзүүлэлт, нийтлэг чиглэлийн босго оноог зэрэгцүүлж хараарай.
        </p>
        <div className="mx-auto mt-5 max-w-xs">
          <AddSelect available={available} onAdd={add} />
        </div>
        <Link
          href="/universities"
          className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-tengri hover:text-tengri-strong"
        >
          Сургуулиудыг үзэх
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    );
  }

  const rows: Array<{ label: string; render: (u: University) => React.ReactNode }> = [
    {
      label: "Төрөл",
      render: (u) => <Badge variant={u.type === "Төрийн" ? "state" : "private"}>{u.type}</Badge>,
    },
    { label: "Байршил", render: (u) => `${u.city}, ${u.aimag}` },
    { label: "Байгуулагдсан", render: (u) => (u.established ? `${u.established}` : "—") },
    {
      label: "Оюутны тоо",
      render: (u) => (u.studentCount ? `~${u.studentCount.toLocaleString("en-US").replace(/,/g, " ")}` : "—"),
    },
    { label: "Дотуур байр", render: (u) => (u.dormitory ? "Байгаа" : "Байхгүй") },
    { label: "Төлбөр (жил)", render: (u) => tuitionRange(u.tuitionRangeMNT) },
    { label: "Мэргэжлийн тоо", render: (u) => `${u.majors.length}` },
    {
      label: "Босго хүрээ",
      render: (u) => {
        const b = thresholdBand(u);
        return b ? `${b.min}–${b.max}` : "—";
      },
    },
  ];

  return (
    <div>
      <div className="overflow-x-auto rounded-card border border-hairline">
        <table className="w-full min-w-[520px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-hairline bg-sky/50">
              <th scope="col" className="sticky left-0 z-10 bg-sky/50 px-4 py-3 text-left" />
              {selected.map((u) => (
                <th key={u.slug} scope="col" className="px-4 py-3 text-left align-top">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      href={`/universities/${u.slug}`}
                      className="font-display font-extrabold text-ink hover:text-tengri"
                    >
                      {u.shortName}
                    </Link>
                    <button
                      type="button"
                      onClick={() => remove(u.slug)}
                      aria-label={`${u.shortName}-ийг хасах`}
                      className="rounded-md p-1 text-ink-faint hover:bg-white hover:text-state-risk"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-b border-hairline last:border-0">
                <th
                  scope="row"
                  className="sticky left-0 z-10 bg-surface px-4 py-3 text-left font-medium text-ink-faint whitespace-nowrap"
                >
                  {row.label}
                </th>
                {selected.map((u) => (
                  <td key={u.slug} className="nums px-4 py-3 text-ink">
                    {row.render(u)}
                  </td>
                ))}
              </tr>
            ))}

            {sharedFields.length > 0 && (
              <>
                <tr className="bg-sky/30">
                  <th
                    scope="row"
                    colSpan={selected.length + 1}
                    className="sticky left-0 px-4 py-2 text-left text-xs font-semibold tracking-wide text-tengri"
                  >
                    НИЙТЛЭГ ЧИГЛЭЛИЙН БОСГО ОНОО
                  </th>
                </tr>
                {sharedFields.map((f) => (
                  <tr key={f.id} className="border-b border-hairline last:border-0">
                    <th
                      scope="row"
                      className="sticky left-0 z-10 bg-surface px-4 py-3 text-left font-medium text-ink-faint"
                    >
                      {f.name}
                    </th>
                    {selected.map((u) => {
                      const t = fieldThreshold(u, f.id);
                      return (
                        <td key={u.slug} className="nums px-4 py-3 font-semibold text-ink">
                          {t ?? "—"}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </>
            )}
          </tbody>
        </table>
      </div>

      {selected.length < MAX && (
        <div className="mt-4 max-w-xs">
          <AddSelect available={available} onAdd={add} />
        </div>
      )}
    </div>
  );
}

function AddSelect({
  available,
  onAdd,
}: {
  available: University[];
  onAdd: (slug: string) => void;
}) {
  return (
    <label className="flex items-center gap-2 rounded-pill border border-hairline bg-surface px-3">
      <Plus className="h-4 w-4 shrink-0 text-tengri" aria-hidden="true" />
      <select
        value=""
        onChange={(e) => onAdd(e.target.value)}
        aria-label="Харьцуулах сургууль нэмэх"
        className="w-full bg-transparent py-2.5 text-sm text-ink outline-none"
      >
        <option value="">Сургууль нэмэх…</option>
        {available.map((u) => (
          <option key={u.slug} value={u.slug}>
            {u.shortName} — {u.name}
          </option>
        ))}
      </select>
    </label>
  );
}
