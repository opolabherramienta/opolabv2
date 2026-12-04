import type { SupabaseClient } from "@supabase/supabase-js";
import { isMissingTable } from "@/lib/supabase/missing-column";

export type CheckInDays = {
  days: string[];
  /**
   * False while the database has no table for it yet (the SQL in
   * supabase/proposals/20261204_fase_e_notas_y_premios.sql has not been run).
   */
  available: boolean;
};

// Read apart from everything else: a database without the table answers with
// an error, and the rest of the screen must keep working.
export async function loadCheckInDays(
  supabase: SupabaseClient,
  userId: string,
): Promise<CheckInDays> {
  const result = await supabase
    .from("user_daily_checkins")
    .select("day")
    .eq("user_id", userId)
    .order("day", { ascending: true })
    .limit(5000);

  if (result.error) {
    if (!isMissingTable(result.error)) {
      console.error("Premio diario:", result.error.message);
    }

    return { days: [], available: !isMissingTable(result.error) };
  }

  return {
    days: ((result.data ?? []) as Array<{ day: string }>).map((row) => row.day.slice(0, 10)),
    available: true,
  };
}
