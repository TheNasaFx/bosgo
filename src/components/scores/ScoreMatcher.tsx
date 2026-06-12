"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Plus, RotateCcw, Sparkles, X } from "lucide-react";
import type { Major, Subject, University } from "@/data/types";
import {
  HIGH_MARGIN,
  STATE_META,
  matchAll,
  type MajorMatch,
  type MatchState,
  type ScoreMap,
} from "@/lib/score";
import { CODE_SUBJECT, SUBJECTS, SUBJECT_CODE, SUBJECT_SHORT } from "@/data/subjects";
import { SCORE_MAX, SCORE_MIN } from "@/data/config";
import { Badge } from "@/components/ui/Badge";
import { ThresholdScale } from "@/components/ui/ThresholdScale";

const STORAGE_KEY = "bosgo:scores:v1";
const DEFAULT_SCORE = 500;

type Inputs = Partial<Record<Subject, number>>;
type TypeFilter = "Бүгд" | "Төрийн" | "Хувийн";

interface FieldOption {
  id: string;
  name: string;
}

function clampScore(n: number): number {
  if (Number.isNaN(n)) return SCORE_MIN;
  return Math.max(SCORE_MIN, Math.min(SCORE_MAX, Math.round(n)));
}

function marginLabel(m: number): string {
  if (m > 0) return `+${m}`;
  if (m < 0) return `−${Math.abs(m)}`;
  return "±0";
}

/** Best/binding margin even beyond the risk band — used for "near miss" hints. */
function rawMargin(major: Major, scores: ScoreMap): number | null {
  const has = (s: Subject) => typeof scores[s] === "number";
  if (major.requiredAll && major.requiredAll.length > 0) {
    if (!major.requiredAll.every((o) => has(o.subject))) return null;
    return Math.min(...major.requiredAll.map((o) => (scores[o.subject] as number) - o.minScore));
  }
  const opts = major.thresholdOptions.filter((o) => has(o.subject));
  if (opts.length === 0) return null;
  return Math.max(...opts.map((o) => (scores[o.subject] as number) - o.minScore));
}

export function ScoreMatcher({
  universities,
  fields,
  aimags,
}: {
  universities: University[];
  fields: FieldOption[];
  aimags: string[];
}) {
  const [inputs, setInputs] = useState<Inputs>({});
  const [type, setType] = useState<TypeFilter>("Бүгд");
  const [aimag, setAimag] = useState("");
  const [fieldId, setFieldId] = useState("");
  const loaded = useRef(false);

  // Load from URL query first, then localStorage.
  useEffect(() => {
    const next: Inputs = {};
    const params = new URLSearchParams(window.location.search);
    let fromUrl = false;
    params.forEach((value, key) => {
      const subject = CODE_SUBJECT[key];
      const num = Number(value);
      if (subject && !Number.isNaN(num)) {
        next[subject] = clampScore(num);
        fromUrl = true;
      }
    });
    if (!fromUrl) {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Inputs;
          for (const s of SUBJECTS) {
            if (typeof parsed[s] === "number") next[s] = clampScore(parsed[s] as number);
          }
        }
      } catch {
        /* ignore malformed storage */
      }
    }
    // Initial state is hydrated from the shareable URL / localStorage on mount
    // (both are client-only), so a one-time setState here is intentional.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setInputs(next);
    loaded.current = true;
  }, []);

  // Persist to localStorage + shareable URL whenever inputs change.
  useEffect(() => {
    if (!loaded.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(inputs));
    } catch {
      /* ignore */
    }
    const params = new URLSearchParams();
    for (const s of SUBJECTS) {
      if (typeof inputs[s] === "number") params.set(SUBJECT_CODE[s], String(inputs[s]));
    }
    const qs = params.toString();
    const url = qs ? `?${qs}` : window.location.pathname;
    window.history.replaceState(null, "", url);
  }, [inputs]);

  const activeSubjects = useMemo(
    () => SUBJECTS.filter((s) => typeof inputs[s] === "number"),
    [inputs],
  );

  const scoreMap = useMemo<ScoreMap>(() => {
    const m: ScoreMap = {};
    for (const s of activeSubjects) m[s] = inputs[s];
    return m;
  }, [activeSubjects, inputs]);

  const allMatches = useMemo(
    () => matchAll(universities, scoreMap),
    [universities, scoreMap],
  );

  const matches = useMemo(() => {
    return allMatches.filter((m) => {
      if (type !== "Бүгд" && m.university.type !== type) return false;
      if (aimag && m.university.aimag !== aimag) return false;
      if (fieldId && m.major.fieldId !== fieldId) return false;
      return true;
    });
  }, [allMatches, type, aimag, fieldId]);

  // Group matches by university, ordering universities by their best margin.
  const groups = useMemo(() => {
    const map = new Map<string, { university: University; items: MajorMatch[] }>();
    for (const m of matches) {
      const g = map.get(m.university.id);
      if (g) g.items.push(m);
      else map.set(m.university.id, { university: m.university, items: [m] });
    }
    return Array.from(map.values());
  }, [matches]);

  const counts = useMemo(() => {
    const c: Record<MatchState, number> = { high: 0, ok: 0, risk: 0 };
    for (const m of matches) c[m.state] += 1;
    return c;
  }, [matches]);

  const nearMisses = useMemo(() => {
    if (activeSubjects.length === 0 || allMatches.length > 0) return [];
    const list: Array<{ major: Major; university: University; margin: number }> = [];
    for (const u of universities) {
      for (const major of u.majors) {
        const m = rawMargin(major, scoreMap);
        if (m !== null && m < 0) list.push({ major, university: u, margin: m });
      }
    }
    list.sort((a, b) => b.margin - a.margin);
    return list.slice(0, 4);
  }, [activeSubjects, allMatches, universities, scoreMap]);

  function setScore(subject: Subject, value: number) {
    setInputs((prev) => ({ ...prev, [subject]: clampScore(value) }));
  }
  function addSubject(subject: Subject) {
    setInputs((prev) => ({ ...prev, [subject]: DEFAULT_SCORE }));
  }
  function removeSubject(subject: Subject) {
    setInputs((prev) => {
      const next = { ...prev };
      delete next[subject];
      return next;
    });
  }
  function clearAll() {
    setInputs({});
    setType("Бүгд");
    setAimag("");
    setFieldId("");
  }

  const inactiveSubjects = SUBJECTS.filter((s) => typeof inputs[s] !== "number");

  return (
    <div className="grid gap-8 lg:grid-cols-[380px_1fr]">
      {/* Input panel */}
      <div className="lg:sticky lg:top-20 lg:self-start">
        <div className="rounded-card border border-hairline bg-surface p-5 shadow-card">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-extrabold">Таны оноо</h2>
            {activeSubjects.length > 0 && (
              <button
                type="button"
                onClick={clearAll}
                className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted hover:text-tengri"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Цэвэрлэх
              </button>
            )}
          </div>
          <p className="mt-1 text-sm text-ink-muted">
            Өгсөн хичээлээ нэмээд оноогоо ({SCORE_MIN}–{SCORE_MAX}) оруулна уу.
          </p>

          {/* Active subject inputs */}
          <div className="mt-4 space-y-4">
            {activeSubjects.map((s) => (
              <div key={s} className="rounded-xl border border-hairline bg-paper p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-ink">{s}</span>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      inputMode="numeric"
                      min={SCORE_MIN}
                      max={SCORE_MAX}
                      value={inputs[s]}
                      onChange={(e) => setScore(s, Number(e.target.value))}
                      onBlur={(e) => setScore(s, Number(e.target.value))}
                      aria-label={`${s} оноо`}
                      className="nums w-20 rounded-lg border border-hairline bg-surface px-2 py-1 text-right text-sm font-semibold text-ink outline-none focus:border-tengri"
                    />
                    <button
                      type="button"
                      onClick={() => removeSubject(s)}
                      aria-label={`${s}-ийг хасах`}
                      className="rounded-md p-1 text-ink-faint hover:bg-sky hover:text-ink"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
                <input
                  type="range"
                  min={SCORE_MIN}
                  max={SCORE_MAX}
                  step={5}
                  value={inputs[s]}
                  onChange={(e) => setScore(s, Number(e.target.value))}
                  aria-label={`${s} оноо гулсуур`}
                  className="mt-2 w-full accent-tengri"
                />
              </div>
            ))}
          </div>

          {/* Add subjects */}
          {inactiveSubjects.length > 0 && (
            <div className="mt-4">
              <p className="mb-2 text-xs font-medium text-ink-faint">
                {activeSubjects.length === 0 ? "Хичээлээ нэмнэ үү:" : "Хичээл нэмэх:"}
              </p>
              <div className="flex flex-wrap gap-2">
                {inactiveSubjects.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => addSubject(s)}
                    className="inline-flex items-center gap-1 rounded-pill border border-hairline bg-paper px-3 py-1.5 text-sm text-ink-muted transition hover:border-tengri/40 hover:text-tengri"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    {SUBJECT_SHORT[s]}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="min-w-0">
        {activeSubjects.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="high">
                {STATE_META.high.label}: <span className="nums ml-1">{counts.high}</span>
              </Badge>
              <Badge variant="ok">
                {STATE_META.ok.label}: <span className="nums ml-1">{counts.ok}</span>
              </Badge>
              <Badge variant="risk">
                {STATE_META.risk.label}: <span className="nums ml-1">{counts.risk}</span>
              </Badge>
            </div>

            {allMatches.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-3 rounded-card border border-hairline bg-surface p-3">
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
                  className="rounded-pill border border-hairline bg-paper px-3 py-2 text-sm text-ink"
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
                  className="rounded-pill border border-hairline bg-paper px-3 py-2 text-sm text-ink"
                >
                  <option value="">Бүх чиглэл</option>
                  {fields.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {matches.length > 0 ? (
              <div className="mt-5 space-y-5" aria-live="polite">
                {groups.map((g) => (
                  <UniversityGroup key={g.university.id} university={g.university} items={g.items} />
                ))}
              </div>
            ) : allMatches.length > 0 ? (
              <div className="mt-6 rounded-card border border-dashed border-hairline bg-surface p-8 text-center">
                <p className="font-semibold text-ink">Энэ шүүлтүүрт тохирох мэргэжил алга</p>
                <p className="mt-1 text-sm text-ink-muted">Шүүлтүүрээ өөрчилж үзээрэй.</p>
              </div>
            ) : (
              <NoResults nearMisses={nearMisses} />
            )}
          </>
        )}
      </div>
    </div>
  );
}

function UniversityGroup({
  university: u,
  items,
}: {
  university: University;
  items: MajorMatch[];
}) {
  return (
    <section className="overflow-hidden rounded-card border border-hairline bg-surface shadow-card">
      <header className="flex items-center justify-between gap-3 border-b border-hairline bg-sky/40 px-5 py-3">
        <Link href={`/universities/${u.slug}`} className="min-w-0">
          <span className="font-display font-extrabold text-ink hover:text-tengri">{u.shortName}</span>
          <span className="ml-2 truncate text-sm text-ink-muted">{u.city}</span>
        </Link>
        <Badge variant={u.type === "Төрийн" ? "state" : "private"}>{u.type}</Badge>
      </header>
      <ul className="divide-y divide-hairline">
        {items.map((m) => (
          <li key={m.major.id} className="px-5 py-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-semibold text-ink">{m.major.name}</p>
                <p className="nums mt-0.5 text-xs text-ink-faint">
                  {m.matchedSubject} · босго {m.threshold}
                </p>
              </div>
              <div className="text-right">
                <Badge variant={m.state}>{STATE_META[m.state].label}</Badge>
                <p
                  className={
                    "nums mt-1 text-xs font-semibold " +
                    (m.margin >= HIGH_MARGIN
                      ? "text-state-high"
                      : m.margin >= 0
                        ? "text-state-ok"
                        : "text-state-risk")
                  }
                >
                  {marginLabel(m.margin)} оноо
                </p>
              </div>
            </div>
            <div className="mt-2.5">
              <ThresholdScale
                threshold={m.threshold}
                score={m.threshold + m.margin}
                state={m.state}
                showScale
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function EmptyState() {
  return (
    <div className="rounded-card border border-dashed border-tengri/30 bg-tengri-tint/40 p-10 text-center">
      <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-tengri shadow-card">
        <Sparkles className="h-7 w-7" aria-hidden="true" />
      </span>
      <h2 className="mt-4 text-xl font-extrabold text-ink">Оноогоо оруулаад эхэлцгээе</h2>
      <p className="mx-auto mt-2 max-w-sm text-ink-muted">
        Зүүн талаас өгсөн хичээлээ нэмж, оноогоо оруулмагц тэнцэх боломжтой бүх мэргэжил энд
        шууд харагдана.
      </p>
    </div>
  );
}

function NoResults({
  nearMisses,
}: {
  nearMisses: Array<{ major: Major; university: University; margin: number }>;
}) {
  return (
    <div className="mt-2 rounded-card border border-hairline bg-surface p-8">
      <h2 className="text-xl font-extrabold text-ink">Одоохондоо тэнцэх мэргэжил олдсонгүй</h2>
      <p className="mt-2 text-ink-muted">
        Санаа зовох хэрэггүй. Босго бага мэргэжил, орон нутгийн сургууль, эсвэл өөр хичээлээр
        дахин үзэх боломж бий. ЭЕШ хэрхэн ажилладаг талаар{" "}
        <Link href="/guide" className="font-semibold text-tengri hover:underline">
          Гарын авлага
        </Link>
        -аас уншаарай.
      </p>

      {nearMisses.length > 0 && (
        <div className="mt-5">
          <p className="text-sm font-semibold text-ink">Хамгийн ойрхон босгууд:</p>
          <ul className="mt-3 space-y-3">
            {nearMisses.map(({ major, university, margin }) => (
              <li
                key={major.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-hairline bg-paper px-4 py-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-ink">{major.name}</p>
                  <Link
                    href={`/universities/${university.slug}`}
                    className="text-xs text-ink-faint hover:text-tengri"
                  >
                    {university.shortName}
                  </Link>
                </div>
                <p className="nums shrink-0 text-sm font-semibold text-state-risk">
                  {Math.abs(margin)} оноо дутуу
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
