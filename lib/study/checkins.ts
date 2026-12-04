import { addDays, dateFromKey, daysBetween } from "./sessions";

// Premio por entrar cada día (fase E, 4 de diciembre de 2026). Everything is
// derived from the days the user opened the app, so there is nothing else to
// keep in sync.

/** XP for opening the app on a new day. */
export const CHECKIN_XP = 5;
/** Extra XP per day once this many days in a row are reached. */
export const CHECKIN_STREAK_BONUS = 5;
export const CHECKIN_STREAK_BONUS_FROM = 7;
/** Every this many days in a row earns a free day that protects the streak. */
export const FREE_DAY_EVERY = 7;
export const MAX_FREE_DAYS = 2;

export type CheckInSummary = {
  /** XP from opening the app, all time and since Monday. */
  xpTotal: number;
  xpThisWeek: number;
  /** Days in a row opening the app, alive today. 0 when it broke. */
  streak: number;
  bestStreak: number;
  /** Free days saved, ready to cover a day without opening the app. */
  freeDays: number;
  /** Days a free day covered, oldest first. */
  protectedDays: string[];
  checkedInToday: boolean;
  /** XP the check-in of `todayKey` gave (0 if there is none). */
  todayXp: number;
  /** Days in a row still needed for the next free day (null at the top). */
  daysToFreeDay: number | null;
};

function getWeekStartKey(todayKey: string) {
  return addDays(todayKey, -((dateFromKey(todayKey).getDay() + 6) % 7));
}

/** XP one check-in day gives at a given streak (the streak counting that day). */
export function checkInXp(streak: number) {
  return CHECKIN_XP + (streak >= CHECKIN_STREAK_BONUS_FROM ? CHECKIN_STREAK_BONUS : 0);
}

export function summarizeCheckIns(days: string[], todayKey: string): CheckInSummary {
  const sorted = [...new Set(days.map((day) => day.slice(0, 10)))]
    .filter((day) => day <= todayKey)
    .sort();
  const weekStartKey = getWeekStartKey(todayKey);

  let xpTotal = 0;
  let xpThisWeek = 0;
  let streak = 0;
  let bestStreak = 0;
  let freeDays = 0;
  let todayXp = 0;
  const protectedDays: string[] = [];
  let previous: string | null = null;

  for (const day of sorted) {
    if (previous === null) {
      streak = 1;
    } else {
      const missed = daysBetween(previous, day) - 1;

      if (missed === 0) {
        streak += 1;
      } else if (missed <= freeDays) {
        // The free days cover the gap: the streak goes on.
        freeDays -= missed;
        for (let index = 1; index <= missed; index++) {
          protectedDays.push(addDays(previous, index));
        }
        streak += 1;
      } else {
        streak = 1;
      }
    }

    if (streak % FREE_DAY_EVERY === 0) {
      freeDays = Math.min(MAX_FREE_DAYS, freeDays + 1);
    }

    bestStreak = Math.max(bestStreak, streak);

    const xp = checkInXp(streak);
    xpTotal += xp;
    if (day >= weekStartKey) xpThisWeek += xp;
    if (day === todayKey) todayXp = xp;

    previous = day;
  }

  const checkedInToday = previous === todayKey;

  // Not opened today yet: today does not break anything. Days missed before
  // it break the streak unless the free days saved can cover them.
  if (previous !== null && !checkedInToday) {
    const missed = daysBetween(previous, todayKey) - 1;

    if (missed > freeDays) streak = 0;
  }

  const nextFreeIn = FREE_DAY_EVERY - (streak % FREE_DAY_EVERY);

  return {
    xpTotal,
    xpThisWeek,
    streak,
    bestStreak,
    freeDays,
    protectedDays,
    checkedInToday,
    todayXp,
    daysToFreeDay: freeDays >= MAX_FREE_DAYS ? null : nextFreeIn,
  };
}
