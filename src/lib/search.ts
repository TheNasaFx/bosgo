import { fields, universities } from "@/data";

export type SearchType = "Сургууль" | "Чиглэл" | "Мэргэжил";

export interface SearchDoc {
  type: SearchType;
  title: string;
  subtitle: string;
  href: string;
}

// Flat index for client-side Fuse.js search. Built once at module load.
export const searchDocs: SearchDoc[] = [
  ...universities.map((u) => ({
    type: "Сургууль" as const,
    title: u.name,
    subtitle: `${u.shortName} · ${u.city} · ${u.type}`,
    href: `/universities/${u.slug}`,
  })),
  ...fields.map((f) => ({
    type: "Чиглэл" as const,
    title: f.name,
    subtitle: "Мэргэжлийн чиглэл",
    href: `/fields/${f.slug}`,
  })),
  ...universities.flatMap((u) =>
    u.majors.map((m) => ({
      type: "Мэргэжил" as const,
      title: m.name,
      subtitle: `${u.shortName} · ${u.name}`,
      href: `/universities/${u.slug}`,
    })),
  ),
];
