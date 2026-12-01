import type { createClient } from "@/lib/supabase/server";
import type { ReviewDaysChoice } from "@/lib/study/planner";
import { parseWeekSlots, type WeekSlots } from "@/lib/study/slots";
import { isMissingColumn } from "@/lib/supabase/missing-column";

type ServerClient = Awaited<ReturnType<typeof createClient>>;

export type CatalogOption = {
  id: string;
  name: string;
  /** Specialty whose syllabus is not loaded yet. */
  comingSoon?: boolean;
};

/** A specialty with fewer topics than this only has placeholder ones. */
const MIN_TOPICS_TO_OFFER = 20;

export type UserOppositionProfile = {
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

/** Study slots and review days: what the plan is made with, beyond the basics. */
export type PlanSettings = {
  slots: WeekSlots | null;
  reviewDays: ReviewDaysChoice;
  /**
   * False while the database has no columns for them yet (the SQL in
   * supabase/proposals/20261201_franjas_y_repasos.sql has not been run).
   */
  available: boolean;
};

function asDays(value: unknown) {
  return typeof value === "number" && Number.isFinite(value) && value >= 1 ? value : null;
}

// Read apart from the rest of the profile: a database without these columns
// answers with an error, and everything else must keep working.
export async function loadPlanSettings(
  supabase: ServerClient,
  userId: string,
): Promise<PlanSettings> {
  const result = await supabase
    .from("user_opposition_profiles")
    .select("study_slots, review_days_far, review_days_mid, review_days_last")
    .eq("user_id", userId)
    .maybeSingle();

  if (result.error) {
    if (!isMissingColumn(result.error)) {
      console.error("Franjas y repasos:", result.error.message);
    }

    return { slots: null, reviewDays: {}, available: !isMissingColumn(result.error) };
  }

  const row = result.data as {
    study_slots: unknown;
    review_days_far: unknown;
    review_days_mid: unknown;
    review_days_last: unknown;
  } | null;

  return {
    slots: parseWeekSlots(row?.study_slots),
    reviewDays: {
      far: asDays(row?.review_days_far),
      mid: asDays(row?.review_days_mid),
      last: asDays(row?.review_days_last),
    },
    available: true,
  };
}

// Catalogs and the user's own study profile, shared by onboarding and settings.
export async function loadOnboardingData(supabase: ServerClient, userId: string) {
  const [
    educationStagesResult,
    specialtiesResult,
    autonomousCommunitiesResult,
    profileResult,
    topicsResult,
    planSettings,
    chosenTopicsResult,
  ] = await Promise.all([
    supabase
      .from("education_stages")
      .select("id, name")
      .eq("is_active", true)
      .order("name"),
    supabase
      .from("specialties")
      .select("id, name")
      .eq("is_active", true)
      .order("name"),
    supabase
      .from("autonomous_communities")
      .select("id, name")
      .eq("is_active", true)
      .order("name"),
    supabase
      .from("user_opposition_profiles")
      .select(
        [
          "education_stage_id",
          "specialty_id",
          "autonomous_community_id",
          "opposition_date",
          "weekly_available_hours",
          "available_days",
          "default_topic_duration_minutes",
          "default_practical_duration_minutes",
          "main_goal",
        ].join(", "),
      )
      .eq("user_id", userId)
      .maybeSingle(),
    supabase.from("base_topics").select("id, specialty_id").eq("is_active", true).limit(5000),
    loadPlanSettings(supabase, userId),
    supabase.from("user_topics").select("base_topic_id").eq("user_id", userId).eq("is_selected", true),
  ]);
  const error = [
    educationStagesResult.error,
    specialtiesResult.error,
    autonomousCommunitiesResult.error,
    profileResult.error,
  ].find(Boolean);

  const topicCounts = new Map<string, number>();
  const specialtyOfTopic = new Map<string, string>();

  for (const topic of (topicsResult.data ?? []) as Array<{
    id: string;
    specialty_id: string | null;
  }>) {
    if (topic.specialty_id) {
      topicCounts.set(topic.specialty_id, (topicCounts.get(topic.specialty_id) ?? 0) + 1);
      specialtyOfTopic.set(topic.id, topic.specialty_id);
    }
  }

  const profile = profileResult.data as unknown as UserOppositionProfile | null;
  // Topics the user prepares in the current specialty: the default gap
  // between reviews is as many days as this.
  const chosenTopicCount = (
    (chosenTopicsResult.data ?? []) as Array<{ base_topic_id: string | null }>
  ).filter(
    (topic) =>
      topic.base_topic_id !== null &&
      profile?.specialty_id != null &&
      specialtyOfTopic.get(topic.base_topic_id) === profile.specialty_id,
  ).length;

  return {
    autonomousCommunities: (autonomousCommunitiesResult.data ??
      []) as CatalogOption[],
    educationStages: (educationStagesResult.data ?? []) as CatalogOption[],
    errorMessage: error?.message ?? null,
    profile,
    planSettings,
    chosenTopicCount,
    specialties: ((specialtiesResult.data ?? []) as CatalogOption[]).map((specialty) => ({
      ...specialty,
      // If the count could not be read, nothing is hidden.
      comingSoon:
        !topicsResult.error && (topicCounts.get(specialty.id) ?? 0) < MIN_TOPICS_TO_OFFER,
    })),
  };
}
