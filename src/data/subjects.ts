import type { Subject } from "./types";

// Runtime list of ЭЕШ subjects (the type union has no runtime form).
export const SUBJECTS: Subject[] = [
  "Математик",
  "Физик",
  "Хими",
  "Биологи",
  "Англи хэл",
  "Орос хэл",
  "Монгол хэл",
  "Нийгмийн тухай мэдлэг",
  "Монголын түүх",
  "Газарзүй",
];

// Short, URL-safe codes so the matcher state can live in a shareable query.
export const SUBJECT_CODE: Record<Subject, string> = {
  Математик: "mat",
  Физик: "fiz",
  Хими: "him",
  Биологи: "bio",
  "Англи хэл": "ang",
  "Орос хэл": "oro",
  "Монгол хэл": "mon",
  "Нийгмийн тухай мэдлэг": "niy",
  "Монголын түүх": "tuh",
  Газарзүй: "gaz",
};

export const CODE_SUBJECT: Record<string, Subject> = Object.fromEntries(
  (Object.entries(SUBJECT_CODE) as Array<[Subject, string]>).map(([s, c]) => [c, s]),
) as Record<string, Subject>;

// Compact labels for tight chips on a 360px screen.
export const SUBJECT_SHORT: Record<Subject, string> = {
  Математик: "Матем",
  Физик: "Физик",
  Хими: "Хими",
  Биологи: "Биологи",
  "Англи хэл": "Англи",
  "Орос хэл": "Орос",
  "Монгол хэл": "Монгол",
  "Нийгмийн тухай мэдлэг": "Нийгэм",
  "Монголын түүх": "Түүх",
  Газарзүй: "Газарзүй",
};
