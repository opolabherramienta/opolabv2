// Study slots: when, each day of the week, the user sits down to study
// ("de 16:00 a 19:00", and more than one a day). Pure helpers, shared by the
// planner, the settings form and the screens that show the time of a session.

export const WEEK_DAYS = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const;

export type WeekDay = (typeof WEEK_DAYS)[number];

/** Start and end as "HH:MM", 24 hours. */
export type DaySlot = { start: string; end: string };

export type WeekSlots = Partial<Record<WeekDay, DaySlot[]>>;

export const weekDayLabels: Record<WeekDay, string> = {
  monday: "Lunes",
  tuesday: "Martes",
  wednesday: "Miércoles",
  thursday: "Jueves",
  friday: "Viernes",
  saturday: "Sábado",
  sunday: "Domingo",
};

/** A slot shorter than this is not worth a session. */
export const MIN_SLOT_MINUTES = 15;
export const MAX_SLOTS_PER_DAY = 6;

/** "16:30" or "16:30:00" → 990. Null when it is not a time of day. */
export function minutesFromClock(value: unknown): number | null {
  if (typeof value !== "string") return null;

  const match = /^(\d{1,2}):(\d{2})(?::\d{2}(?:\.\d+)?)?$/.exec(value.trim());

  if (!match) return null;

  const hours = Number(match[1]);
  const minutes = Number(match[2]);

  // 24:00 is accepted as the end of the day.
  if (hours > 24 || minutes > 59 || (hours === 24 && minutes > 0)) return null;

  return hours * 60 + minutes;
}

/** 990 → "16:30". */
export function clockFromMinutes(total: number) {
  const safe = Math.min(24 * 60, Math.max(0, Math.round(total)));
  const hours = Math.floor(safe / 60);
  const minutes = safe % 60;

  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

/** Slots of one day as [start, end] minutes: valid, in order and merged. */
export function dayIntervals(slots: DaySlot[] | null | undefined): Array<[number, number]> {
  const intervals: Array<[number, number]> = [];

  for (const slot of slots ?? []) {
    const start = minutesFromClock(slot?.start);
    const end = minutesFromClock(slot?.end);

    if (start !== null && end !== null && end - start >= MIN_SLOT_MINUTES) {
      intervals.push([start, end]);
    }
  }

  intervals.sort((a, b) => a[0] - b[0] || a[1] - b[1]);

  const merged: Array<[number, number]> = [];

  for (const interval of intervals) {
    const last = merged[merged.length - 1];

    if (last && interval[0] <= last[1]) {
      last[1] = Math.max(last[1], interval[1]);
    } else {
      merged.push([interval[0], interval[1]]);
    }
  }

  return merged;
}

/**
 * Reads slots from anything (a form field, a database column): only real
 * days and times survive, in order and without overlaps. Null when nothing
 * usable is left.
 */
export function parseWeekSlots(value: unknown): WeekSlots | null {
  let raw: unknown = value;

  if (typeof raw === "string") {
    try {
      raw = JSON.parse(raw);
    } catch {
      return null;
    }
  }

  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;

  const result: WeekSlots = {};

  for (const day of WEEK_DAYS) {
    const list = (raw as Record<string, unknown>)[day];

    if (!Array.isArray(list)) continue;

    const intervals = dayIntervals(
      list.slice(0, 24).map((item) => ({
        start: (item as DaySlot | null)?.start,
        end: (item as DaySlot | null)?.end,
      })) as DaySlot[],
    ).slice(0, MAX_SLOTS_PER_DAY);

    if (intervals.length > 0) {
      result[day] = intervals.map(([start, end]) => ({
        start: clockFromMinutes(start),
        end: clockFromMinutes(end),
      }));
    }
  }

  return Object.keys(result).length > 0 ? result : null;
}

export function dayMinutes(slots: DaySlot[] | null | undefined) {
  return dayIntervals(slots).reduce((total, [start, end]) => total + (end - start), 0);
}

export function weekMinutes(slots: WeekSlots | null | undefined) {
  return WEEK_DAYS.reduce((total, day) => total + dayMinutes(slots?.[day]), 0);
}

export function daysWithSlots(slots: WeekSlots | null | undefined): WeekDay[] {
  return WEEK_DAYS.filter((day) => dayMinutes(slots?.[day]) > 0);
}

/**
 * Slots to offer someone who only said "so many hours a week, these days":
 * the same time every day, from four in the afternoon. A starting point to
 * edit, never saved on its own.
 */
export function slotsFromWeeklyHours(
  days: string[] | null | undefined,
  weeklyHours: number | null | undefined,
): WeekSlots {
  const chosen = WEEK_DAYS.filter((day) => (days ?? []).includes(day));
  const result: WeekSlots = {};

  if (chosen.length === 0) return result;

  // To the quarter of an hour: slots people would actually write.
  const perDay = Math.round(((weeklyHours ?? 0) * 60) / chosen.length / 15) * 15;
  const minutes = Math.min(8 * 60, Math.max(30, perDay));

  for (const day of chosen) {
    result[day] = [{ start: "16:00", end: clockFromMinutes(16 * 60 + minutes) }];
  }

  return result;
}

/** "16:00–17:30" for a session that starts at 16:00 and lasts 90 minutes. */
export function formatSessionTime(
  startTime: string | null | undefined,
  minutes?: number | null,
) {
  const start = minutesFromClock(startTime);

  if (start === null) return "";

  const from = clockFromMinutes(start);

  if (!minutes || minutes <= 0) return from;

  return `${from}–${clockFromMinutes(Math.min(24 * 60, start + minutes))}`;
}
