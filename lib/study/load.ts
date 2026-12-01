import type { SupabaseClient } from "@supabase/supabase-js";
import { fetchAll } from "@/lib/supabase/fetch-all";
import { isMissingColumn } from "@/lib/supabase/missing-column";

// Every calendar session of a user, oldest first. A full plan is several
// hundred rows, so this reads in pages instead of trusting a single request.
// `hasStartTime` says whether the time of day of each session could be read:
// until the SQL that adds `start_time` is run, the rest still loads.
export async function loadCalendarTasks<T>(
  supabase: SupabaseClient,
  userId: string,
  columns: string,
) {
  const read = (wanted: string) =>
    fetchAll<T>(
      (from, to) =>
        supabase
          .from("calendar_tasks")
          .select(wanted)
          .eq("user_id", userId)
          .order("task_date", { ascending: true })
          .order("id", { ascending: true })
          .range(from, to) as unknown as PromiseLike<{
          data: T[] | null;
          error: { message: string } | null;
        }>,
    );
  const names = columns.split(",").map((name) => name.trim());
  const wantsStartTime = names.includes("start_time");
  const result = await read(columns);

  if (wantsStartTime && result.error && isMissingColumn(result.error)) {
    const retry = await read(names.filter((name) => name !== "start_time").join(", "));

    return { ...retry, hasStartTime: false };
  }

  return { ...result, hasStartTime: wantsStartTime && !result.error };
}

type OnboardingCheck = {
  data: { onboarding_completed?: boolean | null } | null;
  error: unknown;
};

/**
 * True when the user still has to go through onboarding. A failed read is
 * not proof of that: the page shows its load error instead of redirecting.
 */
export function needsOnboarding(result: OnboardingCheck) {
  if (result.error) return false;

  return !result.data || result.data.onboarding_completed === false;
}
