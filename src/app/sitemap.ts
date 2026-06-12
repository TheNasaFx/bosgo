import type { MetadataRoute } from "next";
import { fields, universities } from "@/data";
import { site } from "@/data/config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const lastModified = new Date(site.lastUpdated);
  const path = (p: string) => `${base}${p}`;

  const staticRoutes = [
    "/",
    "/universities/",
    "/fields/",
    "/scores/",
    "/regions/",
    "/abroad/",
    "/guide/",
    "/compare/",
  ];

  return [
    ...staticRoutes.map((p) => ({
      url: path(p),
      lastModified,
      priority: p === "/" ? 1 : 0.8,
    })),
    ...universities.map((u) => ({
      url: path(`/universities/${u.slug}/`),
      lastModified,
      priority: 0.6,
    })),
    ...fields.map((f) => ({
      url: path(`/fields/${f.slug}/`),
      lastModified,
      priority: 0.6,
    })),
  ];
}
