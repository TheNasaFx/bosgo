// Site-wide configuration. A non-technical owner can edit the obvious fields
// here: the ЭЕШ exam date (drives the home-page countdown), the "last updated"
// stamp shown in the footer, and the official source links.

export const site = {
  name: "Босго",
  tagline: "ЭЕШ-ийн дараах сургууль сонголтын заавар",
  fullName: "Босго — Их сургуулиа ухаалгаар сонгоё",
  description:
    "12-р ангийн сурагчдад ЭЕШ-ийн дараа аль их сургуульд, ямар мэргэжлээр элсэхээ ухаалгаар сонгоход туслах үнэгүй заавар. Босго оноо, сургуулиуд, мэргэжлийн чиглэл, гадаадад суралцах боломжуудыг нэг дороос.",

  // Production URL — replace after the first Vercel deploy.
  url: "https://bosgo.vercel.app",

  // ↓ EDIT ME: ЭЕШ-ийн шалгалт болох өдөр (countdown энэ огноо хүртэл тоолно).
  // ISO 8601, Улаанбаатарын цагаар (+08:00). eec.mn-ээс жил бүр шалгана уу.
  examDateISO: "2026-06-22T09:00:00+08:00",

  // ↓ EDIT ME: мэдээллийг хамгийн сүүлд шинэчилсэн огноо (footer-т харагдана).
  lastUpdated: "2026-06-11",

  official: {
    eec: "https://www.eec.mn",
    eecLabel: "eec.mn — Боловсролын үнэлгээний газар",
    burtgel: "https://burtgel.eec.mn",
    burtgelLabel: "burtgel.eec.mn — ЭЕШ-ийн бүртгэл",
  },
} as const;

// Top navigation. /compare is intentionally not here — it is reached from
// university cards and detail pages.
export const navItems = [
  { href: "/", label: "Нүүр" },
  { href: "/universities", label: "Их сургуулиуд" },
  { href: "/fields", label: "Мэргэжлийн чиглэлүүд" },
  { href: "/scores", label: "Босго оноо" },
  { href: "/regions", label: "Орон нутаг" },
  { href: "/abroad", label: "Гадаадад суралцах" },
  { href: "/guide", label: "Гарын авлага" },
] as const;

// ЭЕШ scaled-score bounds, used by inputs, sliders and the threshold scale.
export const SCORE_MIN = 200;
export const SCORE_MAX = 800;
