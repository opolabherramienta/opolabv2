"use client";

import { useState } from "react";
import { groupSpecialties, specialtyAvailableIn } from "@/lib/specialties/groups";

type Option = { id: string; name: string; slug?: string | null; comingSoon?: boolean };

const selectClasses =
  "h-11 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-950 outline-none transition-colors focus:border-violet-500 focus:ring-2 focus:ring-violet-100";

/**
 * Comunidad y especialidad juntas: las especialidades salen por grupos
 * (Asignaturas de ESO y Bachillerato, Idiomas, FP por familias...) y las
 * lenguas propias solo con su comunidad elegida.
 */
export function SpecialtyFields({
  autonomousCommunities,
  specialties,
  initialCommunityId,
  initialSpecialtyId,
  onCommunityChange,
}: {
  autonomousCommunities: Option[];
  specialties: Option[];
  initialCommunityId: string;
  initialSpecialtyId: string;
  /** Lets the form show what depends on the community (its balls). */
  onCommunityChange?: (communityId: string) => void;
}) {
  const [communityId, setCommunityId] = useState(initialCommunityId);
  const [specialtyId, setSpecialtyId] = useState(initialSpecialtyId);
  const communitySlug = autonomousCommunities.find((c) => c.id === communityId)?.slug ?? null;
  const groups = groupSpecialties(specialties, communitySlug);

  function changeCommunity(nextId: string) {
    setCommunityId(nextId);
    onCommunityChange?.(nextId);
    const nextSlug = autonomousCommunities.find((c) => c.id === nextId)?.slug ?? null;
    const chosen = specialties.find((s) => s.id === specialtyId);

    // A language of another community is no longer on the list.
    if (chosen && !specialtyAvailableIn(chosen.slug, nextSlug)) {
      setSpecialtyId("");
    }
  }

  return (
    <>
      <label
        className="grid grid-cols-1 gap-2 text-sm font-medium text-slate-700"
        htmlFor="autonomous_community_id"
      >
        Comunidad autónoma
        <select
          className={selectClasses}
          id="autonomous_community_id"
          name="autonomous_community_id"
          onChange={(event) => changeCommunity(event.target.value)}
          required
          value={communityId}
        >
          <option value="">Selecciona una opción</option>
          {autonomousCommunities.map((community) => (
            <option key={community.id} value={community.id}>
              {community.name}
            </option>
          ))}
        </select>
      </label>

      <label
        className="grid grid-cols-1 gap-2 text-sm font-medium text-slate-700"
        htmlFor="specialty_id"
      >
        Especialidad
        <select
          className={`${selectClasses} min-w-0`}
          id="specialty_id"
          name="specialty_id"
          onChange={(event) => setSpecialtyId(event.target.value)}
          required
          value={specialtyId}
        >
          <option value="">Selecciona una opción</option>
          {groups.map((group) => (
            <optgroup key={group.id} label={group.label}>
              {group.options.map((specialty) => {
                // Not offered yet, unless it is the one this account already has.
                const locked =
                  specialty.comingSoon === true && specialty.id !== initialSpecialtyId;

                return (
                  <option disabled={locked} key={specialty.id} value={specialty.id}>
                    {specialty.name}
                    {specialty.comingSoon ? " (próximamente)" : ""}
                  </option>
                );
              })}
            </optgroup>
          ))}
        </select>
        <span className="text-xs font-normal leading-5 text-slate-500">
          {communitySlug
            ? "Por grupos. La FP va por familias profesionales."
            : "Elige antes tu comunidad: las lenguas propias (gallego, catalán, valenciano, euskera) salen con la suya."}
        </span>
      </label>
    </>
  );
}
