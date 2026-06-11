// Small, dependency-free helpers shared across the app.

/** Join class names, dropping falsy values. */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/** 1_800_000 -> "1.8 сая₮"; whole millions drop the decimal. */
export function tugrikMillions(n: number): string {
  const m = n / 1_000_000;
  const s = m % 1 === 0 ? m.toFixed(0) : m.toFixed(1);
  return `${s} сая₮`;
}

/** Tuition range -> "1.8–6 сая₮", or a friendly fallback. */
export function tuitionRange(r?: { min: number; max: number }): string {
  if (!r) return "Мэдээлэл шалгагдаагүй";
  const fmt = (v: number) => {
    const m = v / 1_000_000;
    return m % 1 === 0 ? m.toFixed(0) : m.toFixed(1);
  };
  if (r.min === r.max) return `${fmt(r.min)} сая₮`;
  return `${fmt(r.min)}–${fmt(r.max)} сая₮`;
}

/** Thousands separator with a thin space: 1234 -> "1 234". */
export function groupDigits(n: number): string {
  return n.toLocaleString("en-US").replace(/,/g, " ");
}

/** Format an ISO date (YYYY-MM-DD) as Mongolian "2026 оны 6-р сарын 11". */
export function formatMongolianDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return `${d.getFullYear()} оны ${d.getMonth() + 1}-р сарын ${d.getDate()}`;
}
