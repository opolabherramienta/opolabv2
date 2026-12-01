import {
  COMMUNITY_LABELS,
  SPECIALTY_CATALOG,
  SPECIALTY_GROUPS,
  type CatalogSpecialty,
} from "@/lib/specialties/catalog";

type Named = { name: string; slug?: string | null };

export type SpecialtyOptionGroup<T> = { id: string; label: string; options: T[] };

const byName = (a: Named, b: Named) => a.name.localeCompare(b.name, "es");

function catalogEntry(slug: string | null | undefined): CatalogSpecialty | undefined {
  return slug ? SPECIALTY_CATALOG[slug] : undefined;
}

/**
 * Las lenguas propias (gallego, catalán, valenciano, euskera) solo son para
 * quien se presenta en su comunidad; el resto vale para todas.
 */
export function specialtyAvailableIn(
  specialtySlug: string | null | undefined,
  communitySlug: string | null | undefined,
) {
  const community = catalogEntry(specialtySlug)?.community;

  return !community || community === communitySlug;
}

/**
 * Reparte las especialidades en sus grupos (Asignaturas de ESO y
 * Bachillerato, Idiomas, FP por familias...), en orden alfabético dentro de
 * cada uno y sin las lenguas de otras comunidades. Lo que no está en el
 * catálogo sale al final, en "Otras especialidades".
 */
export function groupSpecialties<T extends Named>(
  options: T[],
  communitySlug: string | null | undefined,
): SpecialtyOptionGroup<T>[] {
  const buckets = new Map<string, T[]>();

  for (const option of options) {
    if (!specialtyAvailableIn(option.slug, communitySlug)) {
      continue;
    }

    const group = catalogEntry(option.slug)?.group ?? "otras";
    buckets.set(group, [...(buckets.get(group) ?? []), option]);
  }

  return [...SPECIALTY_GROUPS, { id: "otras", label: "Otras especialidades" }]
    .filter((group) => buckets.has(group.id))
    .map((group) => ({
      id: group.id,
      label: group.label,
      options: [...(buckets.get(group.id) ?? [])].sort(byName),
    }));
}

/**
 * Para el formulario de la lista de espera, que no lee la base de datos:
 * todas las especialidades por grupos, y las lenguas propias con su
 * comunidad ("Lengua y Literatura Vasca (Navarra)").
 */
export function catalogSpecialtyGroups(): SpecialtyOptionGroup<string>[] {
  const named = Object.entries(SPECIALTY_CATALOG).map(([slug, entry]) => ({
    slug,
    name: entry.community
      ? `${entry.name} (${COMMUNITY_LABELS[entry.community] ?? entry.community})`
      : entry.name,
  }));

  return SPECIALTY_GROUPS.map((group) => ({
    id: group.id,
    label: group.label,
    options: named
      .filter((option) => SPECIALTY_CATALOG[option.slug].group === group.id)
      .sort(byName)
      .map((option) => option.name),
  }));
}
