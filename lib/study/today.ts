import { addDays, getSessionKind, type SessionKind } from "./sessions";

// What the "Hoy" screen shows, worked out from the calendar sessions.
export type TodaySession = {
  id: string;
  title: string;
  description: string;
  taskDate: string;
  taskType: string;
  status: string;
  completedAt: string | null;
  userTopicId: string | null;
  userPracticalId: string | null;
  estimatedMinutes: number | null;
  /** Time of day it starts ("HH:MM"), when the plan was made from slots. */
  startTime?: string | null;
};

export type TodayView<T extends TodaySession> = {
  /** Today's sessions that count as work: pending first, then done. */
  today: T[];
  /** Rest sessions planned for today. They never count towards the total. */
  rest: T[];
  /** Pending work from earlier days, most recent first. */
  overdue: T[];
  tomorrow: T[];
  doneCount: number;
  totalCount: number;
  /** Planned minutes still pending today; null when no session has a duration. */
  minutesLeft: number | null;
};

const kindOrder: Record<SessionKind, number> = {
  study: 0,
  review: 1,
  practical: 2,
  simulation: 3,
  rest: 4,
};

function dayKey(session: TodaySession) {
  return session.taskDate.slice(0, 10);
}

export function buildTodayView<T extends TodaySession>(
  sessions: T[],
  todayKey: string,
): TodayView<T> {
  const tomorrowKey = addDays(todayKey, 1);
  const active = sessions.filter(
    (session) => session.status !== "cancelled" && dayKey(session) !== "",
  );
  const isRest = (session: T) =>
    getSessionKind(session.taskType, session.title) === "rest";
  // By time of day when they have one (untimed ones last), then by kind.
  const byKind = (a: T, b: T) =>
    (a.startTime || "99").localeCompare(b.startTime || "99") ||
    kindOrder[getSessionKind(a.taskType, a.title)] -
      kindOrder[getSessionKind(b.taskType, b.title)];

  const todays = active.filter((session) => dayKey(session) === todayKey);
  const work = todays.filter((session) => !isRest(session));
  const pending = work.filter((session) => session.status !== "completed").sort(byKind);
  const done = work.filter((session) => session.status === "completed").sort(byKind);
  const withMinutes = pending.filter((session) => (session.estimatedMinutes ?? 0) > 0);

  return {
    today: [...pending, ...done],
    rest: todays.filter(isRest),
    overdue: active
      .filter(
        (session) =>
          dayKey(session) < todayKey &&
          session.status !== "completed" &&
          !isRest(session),
      )
      .sort((a, b) => dayKey(b).localeCompare(dayKey(a)) || byKind(a, b)),
    tomorrow: active
      .filter(
        (session) => dayKey(session) === tomorrowKey && session.status !== "completed",
      )
      .sort(byKind),
    doneCount: done.length,
    totalCount: work.length,
    minutesLeft:
      withMinutes.length === 0
        ? null
        : withMinutes.reduce(
            (total, session) => total + (session.estimatedMinutes ?? 0),
            0,
          ),
  };
}

export function formatMinutes(minutes: number) {
  if (minutes < 60) return `${minutes} min`;

  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;

  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`;
}

export type WeekProgress = {
  /** Monday and Sunday of the week, as YYYY-MM-DD. */
  fromKey: string;
  toKey: string;
  done: number;
  total: number;
  /** 0 to 100, rounded; 0 when the week has nothing planned. */
  percent: number;
};

/**
 * How the week of `todayKey` is going: sessions done out of the ones planned
 * from Monday to Sunday. Rests and cancelled sessions do not count. This is
 * the percentage that means something (Silvia, 27 November): the whole
 * syllabus is reviewed until the exam, so it never reaches 100 %.
 */
export function buildWeekProgress(
  sessions: Array<{ taskDate: string | null; taskType: string | null; title: string | null; status: string | null }>,
  todayKey: string,
): WeekProgress {
  const [year, month, day] = todayKey.split("-").map(Number);
  const weekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  const fromKey = addDays(todayKey, -((weekday + 6) % 7));
  const toKey = addDays(fromKey, 6);
  const week = sessions.filter((session) => {
    const key = (session.taskDate ?? "").slice(0, 10);

    return (
      key >= fromKey &&
      key <= toKey &&
      session.status !== "cancelled" &&
      getSessionKind(session.taskType ?? "", session.title ?? "") !== "rest"
    );
  });
  const done = week.filter((session) => session.status === "completed").length;

  return {
    fromKey,
    toKey,
    done,
    total: week.length,
    percent: week.length > 0 ? Math.round((done / week.length) * 100) : 0,
  };
}
