"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { friendlyError } from "@/lib/errors";
import { daysWithSlots, parseWeekSlots, weekMinutes } from "@/lib/study/slots";
import { isMissingColumn } from "@/lib/supabase/missing-column";
import { MAX_EXAM_BALLS, MIN_EXAM_BALLS, parseExamBalls } from "@/lib/exam/draw";
import { specialtyAvailableIn } from "@/lib/specialties/groups";

type OnboardingActionState = {
  error: string;
};

// "Today" is the date in mainland Spain, whatever the server clock says.
function madridDateKey() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid" }).format(new Date());
}

function getRequiredString(formData: FormData, field: string) {
  const value = formData.get(field);

  if (typeof value !== "string") {
    return "";
  }

  return value.trim();
}

function getRequiredNumber(formData: FormData, field: string) {
  const rawValue = getRequiredString(formData, field);
  const value = Number(rawValue);

  if (!rawValue || !Number.isFinite(value)) {
    return null;
  }

  return value;
}

/** Days between reviews: empty means "the default", otherwise 1 to 365. */
function getReviewDays(formData: FormData, field: string) {
  const value = getRequiredNumber(formData, field);

  if (value === null || value < 1) {
    return null;
  }

  return Math.min(365, Math.round(value));
}

async function saveOppositionProfile(formData: FormData, destination: string) {
  const supabase = await createClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError) {
    return { error: `No se pudo comprobar tu sesión. ${friendlyError(userError)}` };
  }

  if (!user) {
    redirect("/login");
  }

  const educationStageId = getRequiredString(formData, "education_stage_id");
  const specialtyId = getRequiredString(formData, "specialty_id");
  const autonomousCommunityId = getRequiredString(
    formData,
    "autonomous_community_id",
  );
  const oppositionDate = getRequiredString(formData, "opposition_date");
  // Study slots say both when and how much: the hours a week and the study
  // days are worked out from them, and stay saved for what still reads them.
  // A form without slots (the old one) sends hours and days as before.
  const sendsSlots = formData.has("study_slots");
  const studySlots = sendsSlots ? parseWeekSlots(formData.get("study_slots")) : null;

  if (sendsSlots && !studySlots) {
    return {
      error:
        "Añade al menos una franja de estudio: un día con su hora de inicio y de fin (un cuarto de hora como mínimo).",
    };
  }

  const weeklyAvailableHours = studySlots
    ? Math.max(1, Math.round(weekMinutes(studySlots) / 60))
    : getRequiredNumber(formData, "weekly_available_hours");
  const defaultTopicDurationMinutes = getRequiredNumber(
    formData,
    "default_topic_duration_minutes",
  );
  const defaultPracticalDurationMinutes = getRequiredNumber(
    formData,
    "default_practical_duration_minutes",
  );
  const mainGoal = getRequiredString(formData, "main_goal");
  const availableDays: string[] = studySlots
    ? daysWithSlots(studySlots)
    : formData
        .getAll("available_days")
        .filter((value): value is string => typeof value === "string");

  if (
    !educationStageId ||
    !specialtyId ||
    !autonomousCommunityId ||
    weeklyAvailableHours === null ||
    defaultTopicDurationMinutes === null ||
    defaultPracticalDurationMinutes === null ||
    !mainGoal ||
    availableDays.length === 0
  ) {
    return { error: "Completa todos los campos y elige al menos un día de estudio." };
  }

  // The exam date is optional: many people do not know it until the call is
  // published. When given, it must be a real day from today on.
  if (oppositionDate) {
    const parsed = new Date(`${oppositionDate}T12:00:00Z`);

    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(oppositionDate) ||
      Number.isNaN(parsed.getTime()) ||
      parsed.toISOString().slice(0, 10) !== oppositionDate
    ) {
      return { error: "La fecha del examen no es válida." };
    }

    if (oppositionDate < madridDateKey()) {
      return {
        error:
          "La fecha del examen ya ha pasado. Pon la de tu próxima convocatoria o déjala vacía si aún no la sabes.",
      };
    }
  }

  // Empty means "the ones of my community".
  const examBallsText = String(formData.get("exam_balls") ?? "").trim();
  const examBalls = examBallsText ? parseExamBalls(examBallsText) : null;

  if (examBallsText && examBalls === null) {
    return {
      error: `Las bolas del sorteo tienen que ser un número entre ${MIN_EXAM_BALLS} y ${MAX_EXAM_BALLS}, o déjalo vacío.`,
    };
  }

  if (
    weeklyAvailableHours <= 0 ||
    defaultTopicDurationMinutes <= 0 ||
    defaultPracticalDurationMinutes <= 0
  ) {
    return { error: "Las horas y duraciones deben ser mayores que cero." };
  }

  // A community's own language (Galician, Catalan, Valencian, Basque) is
  // only for whoever sits the exam in that community.
  const [specialtyResult, communityResult] = await Promise.all([
    supabase.from("specialties").select("slug").eq("id", specialtyId).maybeSingle(),
    supabase
      .from("autonomous_communities")
      .select("slug")
      .eq("id", autonomousCommunityId)
      .maybeSingle(),
  ]);

  if (
    specialtyResult.data &&
    communityResult.data &&
    !specialtyAvailableIn(specialtyResult.data.slug, communityResult.data.slug)
  ) {
    return {
      error:
        "Esa especialidad es la lengua propia de otra comunidad. Revisa la comunidad o elige otra especialidad.",
    };
  }

  const base = {
    user_id: user.id,
    education_stage_id: educationStageId,
    specialty_id: specialtyId,
    autonomous_community_id: autonomousCommunityId,
    opposition_date: oppositionDate || null,
    weekly_available_hours: weeklyAvailableHours,
    available_days: availableDays,
    default_topic_duration_minutes: defaultTopicDurationMinutes,
    default_practical_duration_minutes: defaultPracticalDurationMinutes,
    main_goal: mainGoal,
    onboarding_completed: true,
  };
  // Slots and review days live in columns added by
  // supabase/proposals/20261201_franjas_y_repasos.sql. Only the form that
  // shows them sends them, so the old form never wipes them.
  const extra: Record<string, unknown> = {};

  if (studySlots) {
    extra.study_slots = studySlots;
  }

  if (formData.has("review_days_far")) {
    extra.review_days_far = getReviewDays(formData, "review_days_far");
    extra.review_days_mid = getReviewDays(formData, "review_days_mid");
    extra.review_days_last = getReviewDays(formData, "review_days_last");
  }

  // The balls of the draw live in a column added by
  // supabase/proposals/20261204_bolas_del_sorteo.sql; only the form that
  // shows the field sends it.
  const balls: Record<string, unknown> = formData.has("exam_balls")
    ? { exam_balls: examBalls }
    : {};

  const hasExtra = Object.keys(extra).length > 0;
  const hasBalls = Object.keys(balls).length > 0;
  const pendingNotes: string[] = [];
  let { error } = await supabase
    .from("user_opposition_profiles")
    .upsert({ ...base, ...extra, ...balls }, { onConflict: "user_id" });

  if (error && hasBalls && isMissingColumn(error)) {
    // The balls SQL has not been run yet: save the rest.
    console.error("Configuración: falta la columna de las bolas del sorteo.");
    pendingNotes.push("bolas=pendiente");
    ({ error } = await supabase
      .from("user_opposition_profiles")
      .upsert({ ...base, ...extra }, { onConflict: "user_id" }));
  }

  if (error && hasExtra && isMissingColumn(error)) {
    // The SQL has not been run yet: keep what the database can hold (hours
    // and days, worked out from the slots) and say so.
    console.error("Configuración: faltan las columnas de franjas y repasos.");
    pendingNotes.push("franjas=pendiente");
    ({ error } = await supabase
      .from("user_opposition_profiles")
      .upsert(base, { onConflict: "user_id" }));
  }

  if (!error && pendingNotes.length > 0) {
    redirect(`${destination}${destination.includes("?") ? "&" : "?"}${pendingNotes.join("&")}`);
  }

  if (error) {
    console.error("Configuración:", error.message);

    return { error: `No se pudo guardar tu configuración. ${friendlyError(error)}` };
  }

  redirect(destination);
}

export async function saveOnboardingAction(
  _prevState: OnboardingActionState,
  formData: FormData,
) {
  return saveOppositionProfile(formData, "/dashboard");
}

export async function saveSettingsAction(
  _prevState: OnboardingActionState,
  formData: FormData,
) {
  return saveOppositionProfile(formData, "/ajustes?guardado=1");
}
