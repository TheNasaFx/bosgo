// Pure score-matching logic for the «Оноогоо шалгах» feature.
// Kept free of any data imports so it is trivially testable and reusable.

import type { Major, Subject, ThresholdOption, University } from "@/data/types";

export type MatchState = "high" | "ok" | "risk";

/** How far above its threshold a result is considered a comfortable match. */
export const HIGH_MARGIN = 20;
/** How far below a threshold we still surface a result, clearly as a risk. */
export const RISK_BAND = 20;

export type ScoreMap = Partial<Record<Subject, number>>;

export interface MajorEvaluation {
  state: MatchState;
  /** Effective margin in points (best satisfied option / binding requirement). */
  margin: number;
  /** The subject that defines the match (binding for requiredAll). */
  matchedSubject: Subject;
  /** Threshold of the matched subject. */
  threshold: number;
}

export interface MajorMatch extends MajorEvaluation {
  university: University;
  major: Major;
}

function stateFromMargin(margin: number): MatchState | null {
  if (margin >= HIGH_MARGIN) return "high";
  if (margin >= 0) return "ok";
  if (margin >= -RISK_BAND) return "risk";
  return null;
}

/**
 * Evaluate one major against a student's scores.
 * - thresholdOptions: meet ANY one option (choose the best margin).
 * - requiredAll: meet EVERY option at once (the binding/min margin governs).
 * Returns null when the student lacks the required subjects or falls more than
 * RISK_BAND points short.
 */
export function evaluateMajor(major: Major, scores: ScoreMap): MajorEvaluation | null {
  const has = (s: Subject) => typeof scores[s] === "number";

  // requiredAll takes precedence when present.
  if (major.requiredAll && major.requiredAll.length > 0) {
    const req = major.requiredAll;
    if (!req.every((o) => has(o.subject))) return null;
    let binding: { margin: number; opt: ThresholdOption } | null = null;
    for (const opt of req) {
      const margin = (scores[opt.subject] as number) - opt.minScore;
      if (!binding || margin < binding.margin) binding = { margin, opt };
    }
    if (!binding) return null;
    const state = stateFromMargin(binding.margin);
    if (!state) return null;
    return {
      state,
      margin: binding.margin,
      matchedSubject: binding.opt.subject,
      threshold: binding.opt.minScore,
    };
  }

  // ANY-of options: pick the one with the highest margin the student has.
  let best: { margin: number; opt: ThresholdOption } | null = null;
  for (const opt of major.thresholdOptions) {
    if (!has(opt.subject)) continue;
    const margin = (scores[opt.subject] as number) - opt.minScore;
    if (!best || margin > best.margin) best = { margin, opt };
  }
  if (!best) return null;
  const state = stateFromMargin(best.margin);
  if (!state) return null;
  return {
    state,
    margin: best.margin,
    matchedSubject: best.opt.subject,
    threshold: best.opt.minScore,
  };
}

/** Evaluate every major in the dataset, returning matches sorted by margin. */
export function matchAll(universities: University[], scores: ScoreMap): MajorMatch[] {
  const out: MajorMatch[] = [];
  for (const university of universities) {
    for (const major of university.majors) {
      const ev = evaluateMajor(major, scores);
      if (ev) out.push({ ...ev, university, major });
    }
  }
  out.sort((a, b) => b.margin - a.margin);
  return out;
}

export const STATE_META: Record<MatchState, { label: string; order: number }> = {
  high: { label: "Тэнцэх боломж өндөр", order: 0 },
  ok: { label: "Боломжтой", order: 1 },
  risk: { label: "Эрсдэлтэй", order: 2 },
};
