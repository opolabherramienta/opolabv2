import type { SupabaseClient } from "@supabase/supabase-js";
import { isMissingTable } from "@/lib/supabase/missing-column";
import {
  autoNickname,
  LEADERBOARD_LIMIT,
  shapeLeaderboard,
  type LeaderboardScope,
  type LeaderboardTable,
  type LeaderboardWeek,
} from "./nickname";

export type LeaderboardProfile = { nickname: string; isVisible: boolean };

export type LeaderboardProfileResult = {
  profile: LeaderboardProfile | null;
  /**
   * False while the database has no table for it yet (the SQL in
   * supabase/proposals/20261208_fase_f_clasificacion_temarios_parte_b.sql
   * has not been run).
   */
  available: boolean;
};

// A function the code calls and the database does not have yet.
function isMissingFunction(error: unknown) {
  if (!error || typeof error !== "object") return false;

  const { code, message } = error as { code?: unknown; message?: unknown };

  return (
    code === "PGRST202" ||
    code === "42883" ||
    (typeof message === "string" && /could not find the function|function .* does not exist/i.test(message))
  );
}

type ProfileRow = { nickname: string; is_visible: boolean | null };

function toProfile(row: ProfileRow): LeaderboardProfile {
  return { nickname: row.nickname, isVisible: row.is_visible !== false };
}

/**
 * The user's nickname, made up the first time. Everybody who uses the app
 * ends up with one (the daily check-in calls this), so the ranking has them.
 */
export async function ensureLeaderboardProfile(
  supabase: SupabaseClient,
  userId: string,
): Promise<LeaderboardProfileResult> {
  const read = () =>
    supabase
      .from("leaderboard_profiles")
      .select("nickname, is_visible")
      .eq("user_id", userId)
      .maybeSingle();
  const existing = await read();

  if (existing.error) {
    if (!isMissingTable(existing.error)) {
      console.error("Clasificación:", existing.error.message);
    }

    return { profile: null, available: !isMissingTable(existing.error) };
  }

  if (existing.data) {
    return { profile: toProfile(existing.data as ProfileRow), available: true };
  }

  // A made-up nickname can be taken: try a few.
  for (let attempt = 0; attempt < 6; attempt++) {
    const nickname = autoNickname();
    const insert = await supabase.from("leaderboard_profiles").insert({ nickname });

    if (!insert.error) {
      return { profile: { nickname, isVisible: true }, available: true };
    }

    if (insert.error.code !== "23505") {
      console.error("Clasificación:", insert.error.message);

      return { profile: null, available: true };
    }

    // 23505: the nickname was taken, or another tab made the row first.
    const again = await read();

    if (again.data) {
      return { profile: toProfile(again.data as ProfileRow), available: true };
    }
  }

  return { profile: null, available: true };
}

export type LeaderboardResult = LeaderboardTable & { available: boolean; failed: boolean };

export async function loadLeaderboard(
  supabase: SupabaseClient,
  scope: LeaderboardScope,
  week: LeaderboardWeek,
): Promise<LeaderboardResult> {
  const result = await supabase.rpc("get_weekly_leaderboard", {
    p_scope: scope,
    p_week: week,
    p_limit: LEADERBOARD_LIMIT,
  });

  if (result.error) {
    const missing = isMissingFunction(result.error);

    if (!missing) console.error("Clasificación:", result.error.message);

    return { ...shapeLeaderboard([]), available: !missing, failed: !missing };
  }

  return { ...shapeLeaderboard(result.data), available: true, failed: false };
}
