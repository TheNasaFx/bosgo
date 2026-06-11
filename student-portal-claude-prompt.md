# Student Portal — Claude Code мастер prompt

## Хэрхэн ашиглах вэ

1. Хоосон фолдер үүсгэ: `mkdir student-portal && cd student-portal && git init`
2. Доорх **frontend-design skill**-ийг суулга (заавар нь чатад байгаа).
3. Энэ файлыг төслийн root-д `SPEC.md` нэрээр хуулж тавь.
4. Claude Code-оо нээгээд (VS Code extension эсвэл terminal) ингэж бичнэ:

   > Read SPEC.md carefully from top to bottom, then begin with PHASE 0. Do not skip the design-plan approval step.

5. Claude дизайн төлөвлөгөөгөө танилцуулсны дараа чи зөвшөөрвөл `Plan approved — proceed through all remaining phases` гэж бичнэ.

Prompt-ыг англиар бичсэн шалтгаан: Claude Code техник тодорхойлолтыг англиар хамгийн нарийн ойлгодог. Харин сайтын **бүх агуулга монголоор** гарахыг prompt дотор хатуу шаардсан.

---

# ⬇️ МАСТЕР PROMPT (эндээс доошхийг бүгдийг нь Claude Code-д өг)

## ROLE & MISSION

You are a senior full-stack engineer and design lead. Build **"Student Portal"** — a free, fast, beautiful guide that helps Mongolian 12th-grade students choose a university after the ЭЕШ (national university entrance exam). This is a real public-facing product, not a demo. Treat data accuracy and design quality as equally non-negotiable.

Use the **frontend-design skill** for all design decisions (it is installed in `.claude/skills/`). Follow its two-pass process: plan → critique → build.

## AUDIENCE & CONTEXT

- Users: Mongolian students aged 16–18 finishing 12th grade, plus their parents.
- Devices: mostly budget Android phones, often on slow 3G/4G in rural aimags. Mobile-first is mandatory; performance is a feature.
- Language: the entire UI and all content is in **Mongolian (Cyrillic)**. Code, comments, commit messages in English.
- Hosting: Vercel **free Hobby plan**. Zero paid services, zero database, zero environment secrets.

## TECH STACK (strict)

- Next.js (latest, App Router) + TypeScript `strict: true`
- Tailwind CSS (version that ships with current `create-next-app`)
- 100% static generation: every route pre-rendered (`generateStaticParams` for dynamic routes). No server runtime features, no API routes, no middleware.
- All content lives in typed data files under `src/data/` — this is the "database". A non-technical person should be able to update a threshold score by editing one obvious field.
- Client-side search: Fuse.js (works fine with Cyrillic).
- Icons: `lucide-react`. No heavy UI kit — build components by hand following the design system.
- Fonts via `next/font/google` with subsets `['cyrillic', 'cyrillic-ext', 'latin']`. **Critical:** Mongolian Cyrillic uses Ө/ө and Ү/ү — visually verify both render in every chosen font; if a font lacks them, replace it.
- If the directory is empty, scaffold with:
  `npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"`

## INFORMATION ARCHITECTURE

Top navigation (Mongolian labels exactly as written):

| Route | Label | Purpose |
|---|---|---|
| `/` | Нүүр | Hero + search, ЭЕШ countdown, quick links, stats |
| `/universities` | Их сургуулиуд | Filterable, searchable list of all universities |
| `/universities/[slug]` | — | Full university profile |
| `/fields` and `/fields/[slug]` | Мэргэжлийн чиглэлүүд | Explore by field of study; compare where each is taught |
| `/scores` | Босго оноо | Master threshold-score table + **interactive score matcher** |
| `/regions` | Орон нутаг | Universities & branch campuses by aimag; UB-vs-local guidance |
| `/abroad` | Гадаадад суралцах | Scholarships, language tests, step-by-step timeline, document checklist |
| `/guide` | Гарын авлага | How ЭЕШ works, registration, scoring, FAQ accordion |
| `/compare` | — | Side-by-side comparison of 2–3 universities (linked from cards, not in main nav) |

Shared components: sticky header with mobile drawer nav, footer with disclaimer + official source links, university card, score table, filter bar, search overlay, disclaimer banner, "last verified" badge.

## DATA MODEL

Define in `src/data/types.ts`:

```ts
export type Subject =
  | 'Математик' | 'Физик' | 'Хими' | 'Биологи'
  | 'Англи хэл' | 'Орос хэл' | 'Монгол хэл'
  | 'Нийгмийн тухай мэдлэг' | 'Монголын түүх' | 'Газарзүй';

export interface ThresholdOption {
  subject: Subject;
  minScore: number;        // ЭЕШ scaled score, 200–800
}

export interface Major {
  id: string;
  name: string;            // Mongolian
  fieldId: string;         // FK -> Field
  degree: 'Бакалавр' | 'Диплом';
  durationYears: number;
  // A student qualifies if they meet ANY one option (most programs accept
  // e.g. "Математик 480 ЭСВЭЛ Физик 480"). If a program requires TWO
  // subjects simultaneously, use requiredAll instead.
  thresholdOptions: ThresholdOption[];
  requiredAll?: ThresholdOption[];
  tuitionPerYearMNT?: number;
  careerProspects: string[];   // 3–5 concrete jobs, Mongolian
  note?: string;
  verified: boolean;           // false until a human confirms against official sources
  sourceUrl?: string;
}

export interface University {
  id: string;
  slug: string;
  name: string;                // "Монгол Улсын Их Сургууль"
  shortName: string;           // "МУИС"
  type: 'Төрийн' | 'Хувийн';
  city: string;                // "Улаанбаатар" or aimag center
  aimag: string;               // "Улаанбаатар", "Ховд", ...
  website: string;
  phone?: string;
  email?: string;
  established?: number;
  studentCount?: number;
  tuitionRangeMNT?: { min: number; max: number };
  dormitory: boolean;
  description: string;         // 3–5 sentences, Mongolian, concrete
  pros: string[];              // 4–6 items, specific & honest
  cons: string[];              // 3–5 items, specific & honest
  majors: Major[];
  lastVerified?: string;       // ISO date a human last checked the data
  verified: boolean;
  sourceUrl?: string;
}

export interface Field {
  id: string; slug: string; name: string;       // "Мэдээллийн технологи"
  icon: string;                                  // lucide icon name
  description: string;
  outlookMN: string;            // job-market outlook in Mongolia, 2–3 sentences
}

export interface Scholarship {
  id: string; name: string; country: string;
  level: 'Бакалавр' | 'Магистр' | 'Бакалавр ба Магистр';
  coverage: string;             // what it pays for
  typicalDeadline: string;      // e.g. "Жил бүрийн 10–11 сар"
  requirements: string[];
  link: string;
  verified: boolean;
}
```

Data files: `universities.ts`, `fields.ts`, `scholarships.ts`, `faq.ts`, `guide.ts`, `config.ts` (ЭЕШ exam date for the countdown, site metadata).

## SEED DATA — REAL UNIVERSITIES

Seed the dataset with the real institutions below. If you have web access, verify each official website URL and current admission facts before writing them; set `verified: true` only for facts you confirmed against an official page and record `sourceUrl`. Anything you cannot confirm: keep it, set `verified: false`, and add a line to `DATA_TODO.md`.

State (Төрийн): МУИС (num.edu.mn), ШУТИС (must.edu.mn), АШУҮИС (mnums.edu.mn), МУБИС (msue.edu.mn), ХААИС (muls.edu.mn), СУИС — Соёл Урлагийн Их Сургууль, Монгол Улсын Консерватори, ДХИС — Дотоод Хэргийн Их Сургууль, ҮБХИС — Үндэсний Батлан Хамгаалахын Их Сургууль, ГМИТ — Герман-Монголын хамтарсан ШУТ-ийн их сургууль (Налайх), Ховд Их Сургууль, Дорнод Их Сургууль, МУИС Завхан сургууль (Улиастай), ШУТИС-ийн Дархан салбар.

Private (Хувийн): СЭЗИС / UFE (ufe.edu.mn), Их Засаг ОУИС, Мандах Их Сургууль, Этүгэн Их Сургууль, Ач Анагаах Ухааны Их Сургууль, Отгонтэнгэр Их Сургууль, Хүмүүнлэгийн Ухааны Их Сургууль, Идэр Их Сургууль, Шихихутуг Хууль Зүйн Дээд Сургууль, Улаанбаатар Их Сургууль.

For each university include at least 4–8 representative majors with threshold scores. Quality bar for `pros`/`cons`: they must be specific and honest (e.g. "Инженерийн лабораторийн хангамж сайн", "Төвөөс хол, дотуур байрны хүрэлцээ муу"), never generic filler. Cover all major fields across the dataset: ИТ/инженерчлэл, анагаах, багш, эдийн засаг/бизнес, хууль, ХАА, урлаг, нийгмийн ухаан.

Fields list (≈12): Мэдээллийн технологи, Инженерчлэл, Анагаах ухаан, Багш боловсрол, Бизнес ба эдийн засаг, Хууль эрх зүй, Хөдөө аж ахуй, Барилга архитектур, Урлаг дизайн, Нийгмийн ухаан, Байгалийн ухаан, Аялал жуулчлал үйлчилгээ.

## KEY FEATURE — SCORE MATCHER («Оноогоо шалгах»)

On `/scores`, above the master table:

1. Student picks the subjects they took and enters each scaled score (200–800, numeric input with slider, validated).
2. Instantly show every major they qualify for, grouped by university, with three states:
   - «Тэнцэх боломж өндөр» — score ≥ threshold + 20
   - «Боломжтой» — score ≥ threshold
   - «Эрсдэлтэй» — within 20 points below threshold (show, clearly labeled)
3. Filters on results: төрийн/хувийн, аймаг, чиглэл. Sort by margin.
4. Persist inputs in `localStorage`; encode in URL query params so a result list is shareable.
5. Empty state encourages entering scores; no results state suggests nearby thresholds and links to `/guide`.

The master table below it: every university × major × threshold, client-side sortable and filterable, sticky header, works on a 360 px screen (horizontal scroll with frozen first column).

## PAGE-LEVEL REQUIREMENTS

- **Нүүр**: hero with one-sentence value promise + search box; ЭЕШ countdown (date from `config.ts`); 4 task cards (Сургуулиа сонгох / Оноогоо шалгах / Орон нутагт суралцах / Гадаадад суралцах); small honest stats row (counts derived from data, never invented); featured fields; CTA to matcher.
- **Их сургуулиуд**: filter by төрийн/хувийн, аймаг, чиглэл; Fuse.js search; card shows shortName, type badge, city, major count, tuition range; link to official site with external-link icon.
- **University detail**: header (name, type, city, website button), description, majors table with thresholds, pros/cons side by side (stacked on mobile), facts grid (established, students, dormitory, tuition), `lastVerified` badge, disclaimer banner, «Харьцуулах» button.
- **Орон нутаг**: group by aimag; list local universities/branches; a balanced «УБ vs орон нутаг» section (cost of living, dormitories, quality, staying near family) written honestly in Mongolian.
- **Гадаадад суралцах**: scholarship cards (МУ-ын Засгийн газрын тэтгэлэг, Japan MEXT, Korea GKS, China CSC, Türkiye Bursları, Hungary Stipendium Hungaricum, Erasmus Mundus, Russia quota, US Fulbright/undergrad aid — all `verified:false` until checked, with official links only); language-test section (IELTS, TOEFL, SAT, HSK, TOPIK, JLPT); a 12-month timeline starting from 11th grade; document checklist.
- **Гарын авлага**: explain ЭЕШ, МХБШ prerequisite exam, registration at burtgel.eec.mn, how scaled 200–800 scoring works, selection process — verify every claim against eec.mn if web access exists, otherwise mark unverified; FAQ accordion with ~12 real questions.
- **Compare**: pick 2–3 universities, side-by-side table of key facts and shared majors' thresholds; state in URL params.

## DESIGN BRIEF (use the frontend-design skill)

Emotional target: a knowledgeable, optimistic older sibling guiding a slightly anxious 17-year-old toward their future — modern and trustworthy. Explicitly NOT: a government portal, a children's site, or a generic AI template.

Hard constraints:
- Mobile-first. Design at 360 px first; scale up to 1440 px.
- Light theme as default (readable outdoors on cheap screens); AA contrast minimum everywhere.
- Typography: a characterful display face + a highly readable body face, both with complete Cyrillic including Ө/Ү (candidates to evaluate, not mandates: Unbounded, Golos Text, Onest, Manrope, IBM Plex Sans). Mongolian words run long — generous line-height, careful truncation, no all-caps body text.
- Ground the identity in Mongolia subtly and contemporarily. One justified direction could draw on «хөх тэнгэр» (the eternal blue sky) with a warm accent, and/or a single modern geometric motif abstracted from traditional хээ/ger-lattice patterns used as the signature element. Execute with restraint — absolutely no tourist-cliché aesthetics. You may propose a stronger direction; justify it.
- One signature element maximum (per the skill); everything else quiet and disciplined.
- Respect `prefers-reduced-motion`; visible keyboard focus states; semantic HTML with Mongolian `aria-label`s; `<html lang="mn">`.

## CONTENT RULES

- Every visible string in Mongolian Cyrillic. Friendly «та» register, plain words, zero bureaucratese, zero lorem ipsum.
- Pros/cons concrete and balanced — this site earns trust by being honest, not promotional.
- A reusable `<Disclaimer />` on every data page: «Босго оноо болон элсэлтийн шаардлага жил бүр өөрчлөгддөг. Эцсийн шийдвэр гаргахын өмнө тухайн сургуулийн элсэлтийн журам болон eec.mn-ээс албан ёсны мэдээллийг шалгана уу.»
- Footer: data-is-reference-only note, links to eec.mn and burtgel.eec.mn, last-updated date.

## DATA ACCURACY PROTOCOL (non-negotiable)

1. Never present an invented number as fact. Thresholds you cannot verify get realistic placeholder values, `verified: false`, and a row in `DATA_TODO.md`.
2. `DATA_TODO.md` must list, per university: which fields need human verification and the exact official URL where the owner can check them.
3. UI renders an unobtrusive «Баталгаажуулаагүй» badge wherever `verified === false`.
4. If web access is available: verify official websites and visible admission pages now, cite `sourceUrl`, set `lastVerified`.

## EXECUTION PHASES

**PHASE 0 — Design plan (STOP for approval).** Read the frontend-design skill. Present in chat: palette (named hex values), the two typefaces and why they fit + Cyrillic check, the signature element, a short ASCII wireframe of Нүүр and a university card, and the data-file plan. Wait for my explicit approval before writing application code.

**PHASE 1 — Foundation.** Scaffold, fonts, Tailwind design tokens from the approved plan, layout shell (header/footer/nav), disclaimer + badge components. Commit.

**PHASE 2 — Data layer.** Types, all seed data files, `DATA_TODO.md`. Run type checks. Commit.

**PHASE 3 — Pages.** Build in order: Нүүр → universities list/detail → scores + matcher → fields → regions → abroad → guide/FAQ → compare. Commit per page group.

**PHASE 4 — SEO & QA.** Mongolian metadata per route, `app/sitemap.ts`, `app/robots.ts`, OG image, favicon. Then: `npm run build` must pass clean; click-test every internal link; verify every page at 360/768/1440 widths; check Ө/Ү rendering; Lighthouse mobile targets ≥90 performance, ≥95 accessibility/best-practices/SEO. Fix before declaring done.

**PHASE 5 — Ship prep.** `README.md` (Mongolian): how to update data files, how to mark `verified`, how to deploy to Vercel. Final commit.

Work autonomously within a phase; stop only at the PHASE 0 approval gate and whenever a decision would change scope or cost money.

# ⬆️ МАСТЕР PROMPT ЭНД ДУУСНА

---

## Дараа нь хэрэг болох богино prompt-ууд

**Дизайн сайжруулах давталт:**
> Run the dev server and review every page at 360px and 1440px. Critique your own work against the frontend-design skill: spacing rhythm, type hierarchy, the signature element's impact. List 10 concrete flaws, then fix them.

**Бодит босго оноо оруулах загвар (өөрийн олсон албан мэдээллээ наана):**
> Here is the official 2026 admission data for [сургуулийн нэр] from [URL]: [...paste...]. Update its entry in src/data/universities.ts, set verified:true and lastVerified to today, and remove the matching rows from DATA_TODO.md.

**Шинэ боломж нэмэх жишээ:**
> Add a «Түгээмэл 10 алдаа» section to /guide listing the most common mistakes 12th graders make when choosing a university, written in warm Mongolian.

## Vercel-д үнэгүй deploy хийх

1. GitHub дээр repo үүсгээд push хий (`git remote add origin ... && git push -u origin main`).
2. vercel.com → GitHub-аар нэвтэр → **Add New → Project** → repo-гоо сонго.
3. Framework: Next.js гэж автоматаар танина — юу ч өөрчлөхгүй **Deploy** дар.
4. 1–2 минутын дараа `student-portal-xxx.vercel.app` хаягтай болно. `main` branch руу push хийх бүрд автоматаар шинэчлэгдэнэ.
5. Дараа нь хүсвэл Settings → Domains-оос өөрийн .mn домэйн холбож болно (домэйн худалдан авалт л төлбөртэй, Vercel тал үнэгүй).
