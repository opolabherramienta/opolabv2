import type { MetadataRoute } from "next";
import { publicPages, siteUrl } from "@/lib/site";
import { SPECIALTY_CATALOG } from "@/lib/specialties/catalog";

const legal = ["/aviso-legal", "/privacidad", "/cookies"];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = publicPages.map((path) => ({
    url: path === "/" ? siteUrl : `${siteUrl}${path}`,
    changeFrequency: legal.includes(path) ? "yearly" : "weekly",
    priority: path === "/" ? 1 : legal.includes(path) ? 0.3 : 0.9,
  }));

  // One public page per specialty, with its official syllabus.
  const syllabuses: MetadataRoute.Sitemap = Object.keys(SPECIALTY_CATALOG).map((slug) => ({
    url: `${siteUrl}/temario/${slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...pages, ...syllabuses];
}
