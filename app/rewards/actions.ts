"use server";

import { ensureLeaderboardProfile } from "@/lib/leaderboard/data";
import { summarizeCheckIns } from "@/lib/study/checkins";
import { loadCheckInDays } from "@/lib/study/checkins-data";
import { madridDateKey } from "@/lib/study/sessions";
import { createClient } from "@/lib/supabase/server";
import { isMissingTable } from "@/lib/supabase/missing-column";

export type CheckInResult =
  | {
      ok: true;
      /** True the first time today: the reward is new. */
      isNew: boolean;
      xp: number;
      streak: number;
      freeDays: number;
      /** True when a free day covered the gap just now. */
      usedFreeDay: boolean;
      day: string;
    }
  | { ok: false };

/**
 * Notes that the user opened the app today (Spain time) and tells what that
 * gave. Opening it again the same day changes nothing.
 */
export async function checkInTodayAction(): Promise<CheckInResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { ok: false };

  // Everybody who opens the app gets their nickname for the ranking here
  // (fase F). It never stops the daily reward.
  try {
    await ensureLeaderboardProfile(supabase, user.id);
  } catch {
    // The ranking can wait.
  }

  const todayKey = madridDateKey();
  const before = await loadCheckInDays(supabase, user.id);

  if (!before.available) return { ok: false };

  const isNew = !before.days.includes(todayKey);

  if (isNew) {
    const insert = await supabase
      .from("user_daily_checkins")
      .insert({ user_id: user.id, day: todayKey });

    // 23505: another tab got there first. It is still today's reward.
    if (insert.error && insert.error.code !== "23505") {
      if (!isMissingTable(insert.error)) {
        console.error("Premio diario:", insert.error.message);
      }

      return { ok: false };
    }
  }

  const days = isNew ? [...before.days, todayKey] : before.days;
  const previous = summarizeCheckIns(before.days, todayKey);
  const summary = summarizeCheckIns(days, todayKey);

  return {
    ok: true,
    isNew,
    xp: summary.todayXp,
    streak: summary.streak,
    freeDays: summary.freeDays,
    usedFreeDay: isNew && summary.protectedDays.length > previous.protectedDays.length,
    day: todayKey,
  };
}
