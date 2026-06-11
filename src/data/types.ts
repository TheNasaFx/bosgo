// Domain model for Student Portal. All human-facing strings are Mongolian.
// This file is the single source of truth for the shape of the "database"
// (the typed data files under src/data/).

export type Subject =
  | "Математик"
  | "Физик"
  | "Хими"
  | "Биологи"
  | "Англи хэл"
  | "Орос хэл"
  | "Монгол хэл"
  | "Нийгмийн тухай мэдлэг"
  | "Монголын түүх"
  | "Газарзүй";

export interface ThresholdOption {
  subject: Subject;
  minScore: number; // ЭЕШ scaled score, 200–800
}

export interface Major {
  id: string;
  name: string; // Mongolian
  fieldId: string; // FK -> Field
  degree: "Бакалавр" | "Диплом";
  durationYears: number;
  // A student qualifies if they meet ANY one option (most programs accept
  // e.g. "Математик 480 ЭСВЭЛ Физик 480"). If a program requires TWO
  // subjects simultaneously, use requiredAll instead.
  thresholdOptions: ThresholdOption[];
  requiredAll?: ThresholdOption[];
  tuitionPerYearMNT?: number;
  careerProspects: string[]; // 3–5 concrete jobs, Mongolian
  note?: string;
  verified: boolean; // false until a human confirms against official sources
  sourceUrl?: string;
}

export interface University {
  id: string;
  slug: string;
  name: string; // "Монгол Улсын Их Сургууль"
  shortName: string; // "МУИС"
  type: "Төрийн" | "Хувийн";
  city: string; // "Улаанбаатар" or aimag center
  aimag: string; // "Улаанбаатар", "Ховд", ...
  website: string;
  phone?: string;
  email?: string;
  established?: number;
  studentCount?: number;
  tuitionRangeMNT?: { min: number; max: number };
  dormitory: boolean;
  description: string; // 3–5 sentences, Mongolian, concrete
  pros: string[]; // 4–6 items, specific & honest
  cons: string[]; // 3–5 items, specific & honest
  majors: Major[];
  lastVerified?: string; // ISO date a human last checked the data
  verified: boolean;
  sourceUrl?: string;
}

export interface Field {
  id: string;
  slug: string;
  name: string; // "Мэдээллийн технологи"
  icon: string; // lucide icon name
  description: string;
  outlookMN: string; // job-market outlook in Mongolia, 2–3 sentences
}

export interface Scholarship {
  id: string;
  name: string;
  country: string;
  level: "Бакалавр" | "Магистр" | "Бакалавр ба Магистр";
  coverage: string; // what it pays for
  typicalDeadline: string; // e.g. "Жил бүрийн 10–11 сар"
  requirements: string[];
  link: string;
  verified: boolean;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface GuideStep {
  title: string;
  body: string;
}
