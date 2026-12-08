import {
  COMMUNITY_LABELS,
  SPECIALTY_CATALOG,
  SPECIALTY_GROUPS,
} from "@/lib/specialties/catalog";
import data from "@/lib/specialties/temarios-data.json";

// The official syllabus of every specialty, for the public pages
// /temario and /temario/<especialidad>. The titles come from
// temarios-data.json (scripts/generar-temarios.py writes it); only server
// code should import this file, the JSON is large.

export type PublicSyllabus = {
  slug: string;
  /** "Biología y Geología"; own languages carry their community. */
  name: string;
  groupId: string;
  groupLabel: string;
  /** Name of the community, for the own languages only. */
  community: string | null;
  /** "Orden de 9 de septiembre de 1993, anexo III", when known. */
  norm: string | null;
  topics: string[];
};

const titles = data as Record<string, { norm: string | null; topics: string[] }>;
const byName = (a: PublicSyllabus, b: PublicSyllabus) => a.name.localeCompare(b.name, "es");

export const publicSyllabuses: PublicSyllabus[] = Object.entries(SPECIALTY_CATALOG)
  .map(([slug, entry]) => {
    const community = entry.community ? (COMMUNITY_LABELS[entry.community] ?? entry.community) : null;

    return {
      slug,
      name: community ? `${entry.name} (${community})` : entry.name,
      groupId: entry.group,
      groupLabel: SPECIALTY_GROUPS.find((group) => group.id === entry.group)?.label ?? "",
      community,
      norm: titles[slug]?.norm ?? null,
      topics: titles[slug]?.topics ?? [],
    };
  })
  .sort(byName);

export function findSyllabus(slug: string) {
  return publicSyllabuses.find((syllabus) => syllabus.slug === slug) ?? null;
}

/** Every specialty under its group, in the order the app lists them. */
export function syllabusesByGroup() {
  return SPECIALTY_GROUPS.map((group) => ({
    id: group.id,
    label: group.label,
    items: publicSyllabuses.filter((syllabus) => syllabus.groupId === group.id),
  })).filter((group) => group.items.length > 0);
}

/** Address of the public page of a specialty. */
export function syllabusPath(slug: string) {
  return `/temario/${slug}`;
}
