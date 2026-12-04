"use client";

import { useActionState, useState, type ReactNode } from "react";
import { saveOnboardingAction, saveSettingsAction } from "@/app/onboarding/actions";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { SlotsEditor } from "@/components/onboarding/SlotsEditor";
import { SpecialtyFields } from "@/components/onboarding/SpecialtyFields";
import { DEFAULT_EXAM_BALLS, MAX_EXAM_BALLS, MIN_EXAM_BALLS } from "@/lib/exam/draw";
import type { ExamBallsSetting } from "@/lib/exam/data";
import { resolveReviewDays, type ReviewDaysChoice } from "@/lib/study/planner";
import { madridDateKey } from "@/lib/study/sessions";
import { slotsFromWeeklyHours, type WeekSlots } from "@/lib/study/slots";

type CatalogOption = {
  id: string;
  name: string;
  slug?: string | null;
  comingSoon?: boolean;
};

type UserOppositionProfile = {
  education_stage_id: string | null;
  specialty_id: string | null;
  autonomous_community_id: string | null;
  opposition_date: string | null;
  weekly_available_hours: number | null;
  available_days: string[] | null;
  default_topic_duration_minutes: number | null;
  default_practical_duration_minutes: number | null;
  main_goal: string | null;
};

type OnboardingFormProps = {
  autonomousCommunities: CatalogOption[];
  educationStages: CatalogOption[];
  mode?: "onboarding" | "settings";
  profile: UserOppositionProfile | null;
  specialties: CatalogOption[];
  /** Study slots and review days saved so far. */
  planSettings?: { slots: WeekSlots | null; reviewDays: ReviewDaysChoice };
  /** Topics the user prepares: the default gap between reviews comes from it. */
  chosenTopicCount?: number;
  /** Balls of the exam draw: their own and each community's. */
  examBalls?: ExamBallsSetting;
};

/** Monday to Friday, two hours each afternoon: something to start editing. */
const starterSlots: WeekSlots = slotsFromWeeklyHours(
  ["monday", "tuesday", "wednesday", "thursday", "friday"],
  10,
);

const reviewStages: Array<{ field: "far" | "mid" | "last"; label: string }> = [
  { field: "far", label: "Con más de 3 meses por delante" },
  { field: "mid", label: "En los últimos 3 meses" },
  { field: "last", label: "En el último mes" },
];

const initialState = {
  error: "",
};

const goalOptions = [
  "Primera vuelta del temario",
  "Repasar temas",
  "Priorizar practicos",
  "Preparar simulacros",
  "Preparacion general",
];

// The stored values keep their old spelling; this is what the user reads.
const goalLabels: Record<string, string> = {
  "Priorizar practicos": "Priorizar prácticos",
  "Preparacion general": "Preparación general",
};

function SelectField({
  children,
  defaultValue,
  id,
  label,
  name,
}: {
  children: ReactNode;
  defaultValue?: string;
  id: string;
  label: string;
  name: string;
}) {
  return (
    <label className="grid grid-cols-1 gap-2 text-sm font-medium text-slate-700" htmlFor={id}>
      {label}
      <select
        className="h-11 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-950 outline-none transition-colors focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
        defaultValue={defaultValue ?? ""}
        id={id}
        name={name}
        required
      >
        <option value="">Selecciona una opción</option>
        {children}
      </select>
    </label>
  );
}

export function OnboardingForm({
  autonomousCommunities,
  educationStages,
  mode = "onboarding",
  profile,
  specialties,
  planSettings,
  chosenTopicCount = 0,
  examBalls,
}: OnboardingFormProps) {
  const [communityId, setCommunityId] = useState(profile?.autonomous_community_id ?? "");
  const communityBalls = examBalls?.byCommunity[communityId] ?? null;
  const [state, formAction, pending] = useActionState(
    mode === "settings" ? saveSettingsAction : saveOnboardingAction,
    initialState,
  );
  // Saved slots; for an account from before slots existed, its hours a week
  // shared out among its days; for a new one, a week to start from.
  const legacySlots = slotsFromWeeklyHours(profile?.available_days, profile?.weekly_available_hours);
  const initialSlots =
    planSettings?.slots ?? (Object.keys(legacySlots).length > 0 ? legacySlots : starterSlots);
  const automaticReviewDays = resolveReviewDays(chosenTopicCount);

  return (
    <form action={formAction} className="grid grid-cols-1 gap-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <SelectField
          defaultValue={profile?.education_stage_id ?? ""}
          id="education_stage_id"
          label="Etapa educativa"
          name="education_stage_id"
        >
          {educationStages.map((stage) => (
            <option key={stage.id} value={stage.id}>
              {stage.name}
            </option>
          ))}
        </SelectField>

        <SpecialtyFields
          autonomousCommunities={autonomousCommunities}
          initialCommunityId={profile?.autonomous_community_id ?? ""}
          initialSpecialtyId={profile?.specialty_id ?? ""}
          onCommunityChange={setCommunityId}
          specialties={specialties}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Input
          defaultValue={profile?.opposition_date ?? ""}
          id="opposition_date"
          label="Fecha del examen (si la sabes)"
          min={madridDateKey()}
          name="opposition_date"
          type="date"
        />
        <SelectField
          defaultValue={profile?.main_goal ?? "Preparacion general"}
          id="main_goal"
          label="Objetivo principal"
          name="main_goal"
        >
          {goalOptions.map((goal) => (
            <option key={goal} value={goal}>
              {goalLabels[goal] ?? goal}
            </option>
          ))}
        </SelectField>
      </div>

      <SlotsEditor initialSlots={initialSlots} name="study_slots" />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Input
          defaultValue={profile?.default_topic_duration_minutes ?? 60}
          id="default_topic_duration_minutes"
          label="Tiempo por defecto para tema (minutos)"
          min={1}
          name="default_topic_duration_minutes"
          required
          type="number"
        />
        <Input
          defaultValue={profile?.default_practical_duration_minutes ?? 90}
          id="default_practical_duration_minutes"
          label="Tiempo por defecto para práctico (minutos)"
          min={1}
          name="default_practical_duration_minutes"
          required
          type="number"
        />
      </div>

      {examBalls?.available ? (
        <div className="grid grid-cols-1 gap-2 md:grid-cols-2 md:items-end md:gap-4">
          <Input
            defaultValue={examBalls.own ?? ""}
            id="exam_balls"
            inputMode="numeric"
            label="Bolas que salen en el sorteo del examen"
            max={MAX_EXAM_BALLS}
            min={MIN_EXAM_BALLS}
            name="exam_balls"
            placeholder={`${communityBalls ?? DEFAULT_EXAM_BALLS} (${
              communityBalls === null ? "lo más habitual" : "las de tu comunidad"
            })`}
            type="number"
          />
          <p className="text-sm leading-6 text-slate-600 md:pb-3">
            {communityBalls === null
              ? `Aún no sabemos cuántas saca tu comunidad: si lo dejas vacío, contamos ${DEFAULT_EXAM_BALLS}.`
              : `En tu comunidad salen ${communityBalls}. Déjalo vacío salvo que tu convocatoria diga otra cosa.`}{" "}
            Con ellas se calcula la probabilidad del Sorteo.
          </p>
        </div>
      ) : null}

      {mode === "settings" ? (
        <fieldset className="grid grid-cols-1 gap-3">
          <legend className="text-sm font-semibold text-slate-700">
            Cada cuántos días repasas un tema
          </legend>
          <p className="text-sm leading-6 text-slate-600">
            Lo normal es repasar más espaciado al principio y más seguido
            cuando se acerca el examen. Si lo dejas vacío, OpoLab lo calcula:
            cada tema vuelve cada tantos días como temas llevas
            {chosenTopicCount > 0 ? ` (ahora llevas ${chosenTopicCount})` : ""}, el
            doble de seguido en los últimos tres meses y el cuádruple en el
            último. El primer repaso de un tema nuevo llega siempre a la
            semana de estudiarlo.
          </p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {reviewStages.map((stage) => (
              <Input
                defaultValue={planSettings?.reviewDays[stage.field] ?? ""}
                id={`review_days_${stage.field}`}
                inputMode="numeric"
                key={stage.field}
                label={stage.label}
                max={365}
                min={1}
                name={`review_days_${stage.field}`}
                placeholder={`${automaticReviewDays[stage.field]} (automático)`}
                type="number"
              />
            ))}
          </div>
        </fieldset>
      ) : null}

      {state.error ? (
        <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
          {state.error}
        </p>
      ) : null}

      <div className="flex justify-end">
        <Button disabled={pending} type="submit">
          {pending
            ? "Guardando..."
            : mode === "settings"
              ? "Guardar cambios"
              : "Guardar y continuar"}
        </Button>
      </div>
    </form>
  );
}
