import type { SupabaseClient } from "@supabase/supabase-js";
import { isMissingTable } from "@/lib/supabase/missing-column";

export type MonthNotes = {
  /** Note by month; the key is the first day of the month (2027-01-01). */
  notes: Record<string, string>;
  /**
   * False while the database has no table for them yet (the SQL in
   * supabase/proposals/20261204_fase_e_notas_y_premios.sql has not been run).
   */
  available: boolean;
};

export async function loadMonthNotes(
  supabase: SupabaseClient,
  userId: string,
): Promise<MonthNotes> {
  const result = await supabase
    .from("user_month_notes")
    .select("month, note")
    .eq("user_id", userId)
    .limit(500);

  if (result.error) {
    if (!isMissingTable(result.error)) {
      console.error("Notas por mes:", result.error.message);
    }

    return { notes: {}, available: !isMissingTable(result.error) };
  }

  const notes: Record<string, string> = {};

  for (const row of (result.data ?? []) as Array<{ month: string; note: string }>) {
    notes[row.month.slice(0, 10)] = row.note;
  }

  return { notes, available: true };
}
