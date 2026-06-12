// Aggregation layer over the typed data files. Every count exposed here is
// DERIVED from the data — never hand-written — so the UI can never show an
// invented number.

import { universities } from "./universities";
import { fields } from "./fields";
import { scholarships } from "./scholarships";
import type { Field, Major, University } from "./types";

export { universities, fields, scholarships };
export { site, navItems, SCORE_MIN, SCORE_MAX } from "./config";

export interface MajorWithUniversity {
  major: Major;
  university: University;
}

/** Every major across the dataset, paired with its university. */
export const allMajors: MajorWithUniversity[] = universities.flatMap((u) =>
  u.majors.map((major) => ({ major, university: u })),
);

/** Distinct aimags that have at least one university, sorted (УБ first). */
export const aimags: string[] = (() => {
  const set = new Set(universities.map((u) => u.aimag));
  const list = Array.from(set);
  return list.sort((a, b) => {
    if (a === "Улаанбаатар") return -1;
    if (b === "Улаанбаатар") return 1;
    return a.localeCompare(b, "mn");
  });
})();

/** Derived site-wide stats for the home page. */
export const stats = {
  universities: universities.length,
  majors: allMajors.length,
  fields: fields.length,
  aimags: aimags.length,
  stateUniversities: universities.filter((u) => u.type === "Төрийн").length,
  privateUniversities: universities.filter((u) => u.type === "Хувийн").length,
};

export function getUniversityBySlug(slug: string): University | undefined {
  return universities.find((u) => u.slug === slug);
}

export function getFieldBySlug(slug: string): Field | undefined {
  return fields.find((f) => f.slug === slug);
}

export function getFieldById(id: string): Field | undefined {
  return fields.find((f) => f.id === id);
}

/** Universities (with the matching majors) that teach a given field. */
export function universitiesTeachingField(fieldId: string): Array<{
  university: University;
  majors: Major[];
}> {
  return universities
    .map((u) => ({ university: u, majors: u.majors.filter((m) => m.fieldId === fieldId) }))
    .filter((x) => x.majors.length > 0);
}

/** Count of majors per field id (for field cards). */
export function majorCountByField(fieldId: string): number {
  return allMajors.filter(({ major }) => major.fieldId === fieldId).length;
}

/** Universities grouped by aimag (УБ first). */
export function universitiesByAimag(): Array<{ aimag: string; universities: University[] }> {
  return aimags.map((aimag) => ({
    aimag,
    universities: universities.filter((u) => u.aimag === aimag),
  }));
}

/** All threshold scores referenced by a major (ANY options + requiredAll). */
function majorScores(major: Major): number[] {
  const out = major.thresholdOptions.map((o) => o.minScore);
  if (major.requiredAll) out.push(...major.requiredAll.map((o) => o.minScore));
  return out;
}

/** The single threshold to mark on a scale: binding (max) for requiredAll,
 *  easiest (min) for ANY-of options. */
export function majorMarkerThreshold(major: Major): number | null {
  if (major.requiredAll && major.requiredAll.length > 0) {
    return Math.max(...major.requiredAll.map((o) => o.minScore));
  }
  if (major.thresholdOptions.length > 0) {
    return Math.min(...major.thresholdOptions.map((o) => o.minScore));
  }
  return null;
}

/** Min–max band of all thresholds across a university's majors. */
export function thresholdBand(u: University): { min: number; max: number } | null {
  const scores = u.majors.flatMap(majorScores);
  if (scores.length === 0) return null;
  return { min: Math.min(...scores), max: Math.max(...scores) };
}
