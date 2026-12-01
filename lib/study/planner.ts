import {
  addDays,
  dateFromKey,
  daysBetween,
  PRACTICAL_PREFIX,
  REVIEW_PREFIX,
  SIMULATION_PREFIX,
  type SessionKind,
} from "./sessions";
import { clockFromMinutes, dayIntervals, minutesFromClock, type WeekSlots } from "./slots";

// Builds a study calendar from the exam date, the weekly time available and
// the chosen topics. Pure and deterministic: same input, same plan.

/**
 * A topic comes back for the first time a week after studying it, and from
 * then on every so many days, until the exam. How many days is up to the
 * user and changes as the exam gets closer (Silvia, 27 November): spaced out
 * at first, closer together at the end.
 */
export const FIRST_REVIEW_DAYS = 7;

/** Days left to the exam at which the last two stages begin. */
export const REVIEW_STAGE_DAYS = { mid: 90, last: 30 };

/** Days between two reviews of the same topic, by stage. */
export type ReviewDays = {
  /** More than three months to the exam, or no exam date. */
  far: number;
  /** The last three months. */
  mid: number;
  /** The last month. */
  last: number;
};

export type ReviewDaysChoice = Partial<Record<keyof ReviewDays, number | null>>;

const MAX_REVIEW_DAYS = 365;

/**
 * Silvia's rule: each topic comes back every as many days as topics you
 * prepare (20 topics, every 20 days), which is one review a day. Twice as
 * often in the last three months and four times as often in the last one.
 */
export function defaultReviewDays(topicCount: number): ReviewDays {
  const far = Math.min(90, Math.max(FIRST_REVIEW_DAYS, Math.round(topicCount) || 0));

  return {
    far,
    mid: Math.max(4, Math.round(far / 2)),
    last: Math.max(3, Math.round(far / 4)),
  };
}

/** What the user chose, and the default for whatever was left empty. */
export function resolveReviewDays(
  topicCount: number,
  choice?: ReviewDaysChoice | null,
): ReviewDays {
  const defaults = defaultReviewDays(topicCount);
  const pick = (value: number | null | undefined, fallback: number) =>
    typeof value === "number" && Number.isFinite(value) && value >= 1
      ? Math.min(MAX_REVIEW_DAYS, Math.round(value))
      : fallback;

  return {
    far: pick(choice?.far, defaults.far),
    mid: pick(choice?.mid, defaults.mid),
    last: pick(choice?.last, defaults.last),
  };
}

/** Share of the time left reserved for the first pass through the syllabus. */
const FIRST_PASS_SHARE = 0.75;
const DEFAULT_MAX_WEEKS = 40;
const dayNames = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

export type PlanTopic = {
  baseTopicId: string;
  userTopicId: string | null;
  number: number | null;
  title: string;
  studied: boolean;
  priority: "low" | "medium" | "high";
  mastery: "low" | "medium" | "high";
  /** Day the topic was studied in the calendar, when known. */
  studiedOnKey?: string | null;
  /** Reviews already completed since that day. */
  reviewsDone?: number;
  /**
   * Day of the last completed review, when known. A late review covers every
   * review that was due up to that day, so they are not planned again.
   */
  lastReviewOnKey?: string | null;
  /** Mock exams already done: the ones with fewer go first. */
  simulationCount?: number;
};

/** Time already taken by sessions the plan must leave alone. */
export type PlanBusySlot = {
  dateKey: string;
  minutes: number;
  /** Time of day it starts ("HH:MM"), when it has one: nothing else goes there. */
  startTime?: string | null;
};

export type PlanPractical = {
  id: string;
  name: string;
  status: "not_started" | "worked" | "mastered";
  /** Last day it was worked on, when known: the longest untouched goes first. */
  lastWorkedOnKey?: string | null;
  timesWorked?: number;
};

export type PlanInput = {
  todayKey: string;
  examDateKey: string | null;
  availableDays: string[];
  weeklyHours: number;
  /**
   * Study slots by day of the week. When given, they replace `availableDays`
   * and `weeklyHours`: each day has the time of its slots, and every session
   * gets a time of day inside one.
   */
  slots?: WeekSlots | null;
  /** Days between reviews chosen by the user; empty stages use the default. */
  reviewDays?: ReviewDaysChoice | null;
  topicMinutes: number;
  practicalMinutes: number;
  /** Only the topics the user has chosen to prepare. */
  topics: PlanTopic[];
  practicals: PlanPractical[];
  /** Completed and hand-written sessions from today on: the plan fits around them. */
  busy?: PlanBusySlot[];
  maxWeeks?: number;
};

export type PlannedTask = {
  kind: SessionKind;
  title: string;
  description: string;
  task_date: string;
  task_type: "study_topic" | "practical";
  estimated_duration_minutes: number;
  /** "HH:MM" inside one of the day's slots; null when the plan has no slots. */
  start_time: string | null;
  base_topic_id: string | null;
  user_topic_id: string | null;
  user_practical_id: string | null;
};

export type PlanSummary = {
  sessions: number;
  newTopics: number;
  reviews: number;
  practicals: number;
  simulations: number;
  firstDateKey: string | null;
  lastDateKey: string | null;
  /** Day the last new topic is studied within this plan. */
  firstPassEndKey: string | null;
  newTopicsPerWeek: number;
  /** New topics that do not fit in the calendar generated now. */
  topicsLeftForLater: number;
  /** True when there are practicals to work on and no week had room for one. */
  practicalsLeftOut: boolean;
  /** False when the pace needed to finish before the exam exceeds the time given. */
  reachesExam: boolean;
  /** Weekly hours that would be needed to finish the first pass in time. */
  hoursPerWeekNeeded: number | null;
  /** Days between reviews this plan was made with. */
  reviewDays: ReviewDays;
  /** True when the sessions carry a time of day (the plan was made from slots). */
  timed: boolean;
  reason: "ok" | "no-topics" | "no-days" | "exam-passed";
};

export type PlanResult = {
  tasks: PlannedTask[];
  summary: PlanSummary;
};

const priorityOrder = { high: 0, medium: 1, low: 2 };
const masteryOrder = { low: 0, medium: 1, high: 2 };
const kindOrder: Record<SessionKind, number> = {
  study: 0,
  review: 1,
  practical: 2,
  simulation: 3,
  rest: 4,
};

function shorten(text: string, max = 90) {
  const clean = text.trim().replace(/\s+/g, " ");

  return clean.length <= max ? clean : `${clean.slice(0, max - 1).trimEnd()}…`;
}

function topicLabel(topic: PlanTopic) {
  return topic.number === null ? shorten(topic.title, 60) : `Tema ${topic.number}`;
}

function emptyResult(reason: PlanSummary["reason"], reviewDays: ReviewDays): PlanResult {
  return {
    tasks: [],
    summary: {
      sessions: 0,
      newTopics: 0,
      reviews: 0,
      practicals: 0,
      simulations: 0,
      firstDateKey: null,
      lastDateKey: null,
      firstPassEndKey: null,
      newTopicsPerWeek: 0,
      topicsLeftForLater: 0,
      practicalsLeftOut: false,
      reachesExam: true,
      hoursPerWeekNeeded: null,
      reviewDays,
      timed: false,
      reason,
    },
  };
}

export function generateStudyPlan(input: PlanInput): PlanResult {
  const { todayKey } = input;
  const topicMinutes = Math.max(15, Math.round(input.topicMinutes));
  const practicalMinutes = Math.max(15, Math.round(input.practicalMinutes));
  const reviewMinutes = Math.max(20, Math.round(topicMinutes / 2));
  const simulationMinutes = Math.min(120, Math.max(60, topicMinutes));
  const reviewDays = resolveReviewDays(input.topics.length, input.reviewDays);

  // With slots, each day of the week has its own time; without them, the
  // weekly hours are shared out equally among the chosen days.
  const slotIntervals = new Map<string, Array<[number, number]>>();

  for (const day of dayNames) {
    const intervals = dayIntervals(input.slots?.[day as keyof WeekSlots]);

    if (intervals.length > 0) {
      slotIntervals.set(day, intervals);
    }
  }

  const useSlots = slotIntervals.size > 0;
  const slotMinutes = (day: string) =>
    (slotIntervals.get(day) ?? []).reduce((total, [start, end]) => total + (end - start), 0);
  const availableDays = useSlots
    ? dayNames.filter((day) => slotIntervals.has(day))
    : input.availableDays.filter((day) => dayNames.includes(day));
  const weeklyMinutes = useSlots
    ? availableDays.reduce((total, day) => total + slotMinutes(day), 0)
    : Math.max(30, Math.round(input.weeklyHours * 60));

  if (input.topics.length === 0 && input.practicals.length === 0) {
    return emptyResult("no-topics", reviewDays);
  }

  if (availableDays.length === 0) {
    return emptyResult("no-days", reviewDays);
  }

  // The day before the exam is the last study day.
  const examEndKey = input.examDateKey ? addDays(input.examDateKey, -1) : null;

  if (examEndKey && examEndKey < todayKey) {
    return emptyResult("exam-passed", reviewDays);
  }

  const horizonKey = addDays(todayKey, (input.maxWeeks ?? DEFAULT_MAX_WEEKS) * 7 - 1);
  const endKey = examEndKey && examEndKey < horizonKey ? examEndKey : horizonKey;
  const dayNameOf = (key: string) => dayNames[dateFromKey(key).getDay()];

  const days: string[] = [];

  for (let key = todayKey; key <= endKey; key = addDays(key, 1)) {
    if (availableDays.includes(dayNameOf(key))) {
      days.push(key);
    }
  }

  if (days.length === 0) {
    return emptyResult("no-days", reviewDays);
  }

  const evenDayCapacity = Math.max(30, Math.round(weeklyMinutes / availableDays.length));
  const capacityOf = (key: string) => (useSlots ? slotMinutes(dayNameOf(key)) : evenDayCapacity);
  const remaining = new Map(days.map((key) => [key, capacityOf(key)]));
  const used = new Map(days.map((key) => [key, 0]));
  const tasks: PlannedTask[] = [];

  // Weeks run Monday to Sunday, counted from the week of today.
  const today = dateFromKey(todayKey);
  const firstMondayKey = addDays(todayKey, -((today.getDay() + 6) % 7));
  const weekOf = (key: string) => Math.floor(daysBetween(firstMondayKey, key) / 7);
  const daysByWeek = new Map<number, string[]>();

  for (const key of days) {
    const week = weekOf(key);
    daysByWeek.set(week, [...(daysByWeek.get(week) ?? []), key]);
  }

  // Each week has the weekly time and no more. The week of today and the
  // week of the exam are usually shorter: they get their share of it.
  const weekRemaining = new Map<number, number>();
  const weekUsed = new Map<number, number>();

  for (const [week, weekDays] of daysByWeek) {
    weekRemaining.set(
      week,
      useSlots
        ? weekDays.reduce((total, key) => total + capacityOf(key), 0)
        : Math.round(weeklyMinutes * Math.min(1, weekDays.length / availableDays.length)),
    );
    weekUsed.set(week, 0);
  }

  const take = (key: string, minutes: number, sessions: number) => {
    const week = weekOf(key);

    remaining.set(key, (remaining.get(key) ?? 0) - minutes);
    used.set(key, (used.get(key) ?? 0) + sessions);
    weekRemaining.set(week, (weekRemaining.get(week) ?? 0) - minutes);
    weekUsed.set(week, (weekUsed.get(week) ?? 0) + sessions);
  };

  for (const slot of input.busy ?? []) {
    if (remaining.has(slot.dateKey)) {
      take(slot.dateKey, Math.max(0, slot.minutes), 1);
    }
  }

  // A session fits in a day when there is time left, or when the day is
  // still empty: a day too short for a whole topic must not block the plan.
  const fitsDay = (key: string, minutes: number) =>
    (remaining.get(key) ?? 0) >= minutes || used.get(key) === 0;
  const weekRoom = (key: string) => weekRemaining.get(weekOf(key)) ?? 0;

  // The same goes for the week: within its time, or as the only session of
  // a week too short for it. An empty day alone is not enough.
  const fits = (key: string, minutes: number) =>
    fitsDay(key, minutes) && (weekRoom(key) >= minutes || weekUsed.get(weekOf(key)) === 0);

  const place = (key: string, task: Omit<PlannedTask, "task_date" | "start_time">) => {
    take(key, task.estimated_duration_minutes, 1);
    tasks.push({ ...task, task_date: key, start_time: null });
  };

  const reviewTask = (topic: PlanTopic, description: string) => ({
    kind: "review" as const,
    title: `${REVIEW_PREFIX}${topicLabel(topic)}`,
    description,
    task_type: "study_topic" as const,
    estimated_duration_minutes: reviewMinutes,
    base_topic_id: topic.baseTopicId,
    user_topic_id: topic.userTopicId,
    user_practical_id: null,
  });

  // How often a topic comes back depends on how far the exam is that day.
  const reviewEvery = (key: string) => {
    if (!input.examDateKey) return reviewDays.far;

    const daysLeft = daysBetween(key, input.examDateKey);

    if (daysLeft <= REVIEW_STAGE_DAYS.last) return reviewDays.last;
    if (daysLeft <= REVIEW_STAGE_DAYS.mid) return reviewDays.mid;

    return reviewDays.far;
  };

  // The first day a topic seen on `fromKey` is due again. The gap is judged
  // on the day it lands, so a topic reviewed just before the last months
  // does not wait a whole far-from-the-exam gap.
  const nextReviewKey = (fromKey: string) => {
    for (let gap = 1; gap < MAX_REVIEW_DAYS; gap++) {
      const key = addDays(fromKey, gap);

      if (gap >= reviewEvery(key)) return key;
    }

    return addDays(fromKey, MAX_REVIEW_DAYS);
  };

  const firstReviewKey = (studiedKey: string) =>
    addDays(studiedKey, Math.min(FIRST_REVIEW_DAYS, reviewEvery(studiedKey)));

  // Pace of new topics.
  const newQueue = input.topics
    .filter((topic) => !topic.studied)
    .sort(
      (a, b) =>
        priorityOrder[a.priority] - priorityOrder[b.priority] ||
        (a.number ?? Number.MAX_SAFE_INTEGER) - (b.number ?? Number.MAX_SAFE_INTEGER),
    );
  // The rotation picks up where the user left it: the practical untouched
  // for longest first, so recalculating does not always start with the same.
  const pendingPracticals = input.practicals
    .filter((practical) => practical.status !== "mastered")
    .sort(
      (a, b) =>
        (a.lastWorkedOnKey ?? "").localeCompare(b.lastWorkedOnKey ?? "") ||
        (a.timesWorked ?? 0) - (b.timesWorked ?? 0),
    );
  const studiedPool = input.topics.filter((topic) => topic.studied);
  // Each new topic brings its first review. The rounds that follow take, in
  // a week, seven days' worth of the topics studied so far: on average over
  // the first pass, half way between what is studied today and everything.
  const minutesPerNewTopic = topicMinutes + reviewMinutes;
  const studiedOnAverage = (studiedPool.length + input.topics.length) / 2;
  const weeklyRoundMinutes = Math.round(((7 * studiedOnAverage) / reviewDays.far) * reviewMinutes);
  // The exam has both parts, so even with little time the practical and the
  // mock exam keep their place (Silvia, 27 November): new topics share what
  // is left of the week.
  const wantedPracticalMinutes = pendingPracticals.length > 0 ? practicalMinutes : 0;
  // A mock exam every other week: half of one, on average, each week.
  const weeklySimulationMinutes = Math.round(simulationMinutes / 2);
  const paceByTime = Math.max(
    1,
    Math.floor(
      (weeklyMinutes - wantedPracticalMinutes - weeklySimulationMinutes - weeklyRoundMinutes) /
        minutesPerNewTopic,
    ),
  );
  let newTopicsPerWeek = paceByTime;
  let reachesExam = true;
  let hoursPerWeekNeeded: number | null = null;
  let hoursForPace = 0;

  if (examEndKey && newQueue.length > 0) {
    const weeksToExam = Math.max(1, Math.ceil((daysBetween(todayKey, examEndKey) + 1) / 7));
    const firstPassWeeks = Math.max(1, Math.floor(weeksToExam * FIRST_PASS_SHARE));
    const paceNeeded = Math.ceil(newQueue.length / firstPassWeeks);

    // Counts the weekly practical even when it does not fit today, so the
    // figure does not grow once the user gives the plan more hours.
    hoursForPace = Math.ceil(
      (paceNeeded * minutesPerNewTopic + wantedPracticalMinutes + weeklyRoundMinutes) / 60,
    );

    if (paceNeeded > paceByTime) {
      reachesExam = false;
      hoursPerWeekNeeded = hoursForPace;
    } else {
      // No need to rush: spread the first pass over the time reserved for it.
      newTopicsPerWeek = paceNeeded;
    }
  }

  const initialTopicCount = newQueue.length;
  const simulationPool: PlanTopic[] = [...studiedPool];
  const newPerWeek = new Map<number, number>();

  // Topics already studied this week count towards this week's pace, so
  // recalculating does not pile a second new topic on top of them.
  for (const topic of studiedPool) {
    if (topic.studiedOnKey && topic.studiedOnKey >= firstMondayKey && topic.studiedOnKey <= todayKey) {
      newPerWeek.set(0, (newPerWeek.get(0) ?? 0) + 1);
    }
  }
  let practicalIndex = 0;
  // Mock exams done so far, plus the ones this plan hands out.
  const simulationsDone = new Map(
    input.topics.map((topic) => [topic.baseTopicId, Math.max(0, topic.simulationCount ?? 0)]),
  );
  let firstPassEndKey: string | null = null;

  // Practicals and mock exams take their place first, so the reviews cannot
  // crowd them out.
  const simulationHold = new Set<string>();

  for (const [week, weekDays] of daysByWeek) {
    const lastDay = weekDays[weekDays.length - 1];
    const practicalDay = weekDays.length > 1 ? weekDays[weekDays.length - 2] : lastDay;

    // One practical a week, on the day before the last one when it fits
    // there. A week without room for it goes without.
    const practicalKey =
      pendingPracticals.length > 0
        ? ([practicalDay, ...[...weekDays].reverse()].find(
            (key) => fitsDay(key, practicalMinutes) && weekRoom(key) >= practicalMinutes,
          ) ?? null)
        : null;

    if (practicalKey) {
      const practical = pendingPracticals[practicalIndex % pendingPracticals.length];
      practicalIndex++;
      place(practicalKey, {
        kind: "practical",
        title: `${PRACTICAL_PREFIX}${shorten(practical.name, 70)}`,
        description: "Resuélvelo sin mirar la solución y apunta dónde te atascas.",
        task_type: "practical",
        estimated_duration_minutes: practicalMinutes,
        base_topic_id: null,
        user_topic_id: null,
        user_practical_id: practical.id,
      });
    }

    // A timed mock exam every other week: hold the time until we know
    // which topics are already studied by then.
    if (week % 2 === 1 && fitsDay(lastDay, simulationMinutes) && weekRoom(lastDay) >= simulationMinutes) {
      simulationHold.add(lastDay);
      // Counted as a session, so the week is no longer "empty" for others.
      take(lastDay, simulationMinutes, 1);
    }
  }

  // Every studied topic keeps coming back until the exam. Each one carries
  // the day it is next due; a day without room just makes it wait.
  type ReviewTurn = { topic: PlanTopic; dueKey: string; first: boolean };
  const reviewTurns: ReviewTurn[] = [];
  const undated: PlanTopic[] = [];

  for (const topic of studiedPool) {
    const studiedOnKey = topic.studiedOnKey
      ? topic.studiedOnKey > todayKey
        ? todayKey
        : topic.studiedOnKey
      : null;
    const lastReviewOnKey = topic.lastReviewOnKey ?? null;
    const reviewedSince =
      (topic.reviewsDone ?? 0) > 0 ||
      (lastReviewOnKey !== null && studiedOnKey !== null && lastReviewOnKey >= studiedOnKey);

    if (studiedOnKey && !reviewedSince) {
      // Studied through the calendar and not seen again yet.
      reviewTurns.push({ topic, dueKey: firstReviewKey(studiedOnKey), first: true });
    } else if (studiedOnKey || lastReviewOnKey) {
      const lastSeenKey =
        lastReviewOnKey && (!studiedOnKey || lastReviewOnKey > studiedOnKey)
          ? lastReviewOnKey
          : (studiedOnKey as string);

      reviewTurns.push({ topic, dueKey: nextReviewKey(lastSeenKey), first: false });
    } else {
      undated.push(topic);
    }
  }

  // Topics marked as studied by hand, with no date: instead of all at once
  // today, they are spread over the first round, the weakest first.
  undated.sort(
    (a, b) =>
      masteryOrder[a.mastery] - masteryOrder[b.mastery] ||
      (a.number ?? Number.MAX_SAFE_INTEGER) - (b.number ?? Number.MAX_SAFE_INTEGER),
  );
  undated.forEach((topic, index) => {
    reviewTurns.push({
      topic,
      dueKey: addDays(todayKey, Math.floor((index * reviewEvery(todayKey)) / undated.length)),
      first: false,
    });
  });

  for (const key of days) {
    const week = weekOf(key);

    if (simulationHold.has(key)) {
      take(key, -simulationMinutes, -1);

      if (simulationPool.length > 0) {
        // The topic with fewest mock exams; on a tie, the one studied first.
        const topic = simulationPool.reduce((best, candidate) =>
          (simulationsDone.get(candidate.baseTopicId) ?? 0) <
          (simulationsDone.get(best.baseTopicId) ?? 0)
            ? candidate
            : best,
        );
        simulationsDone.set(topic.baseTopicId, (simulationsDone.get(topic.baseTopicId) ?? 0) + 1);
        place(key, {
          kind: "simulation",
          title: `${SIMULATION_PREFIX}${topicLabel(topic)}`,
          description:
            "Escribe o canta el tema completo con el tiempo del examen, sin apuntes.",
          task_type: "study_topic",
          estimated_duration_minutes: simulationMinutes,
          base_topic_id: topic.baseTopicId,
          user_topic_id: topic.userTopicId,
          user_practical_id: null,
        });
      }
    }

    // New topics go first: seeing the whole syllabus once comes before
    // seeing part of it twice.
    while (
      newQueue.length > 0 &&
      (newPerWeek.get(week) ?? 0) < newTopicsPerWeek &&
      fits(key, topicMinutes)
    ) {
      const topic = newQueue.shift() as PlanTopic;
      newPerWeek.set(week, (newPerWeek.get(week) ?? 0) + 1);
      firstPassEndKey = key;
      place(key, {
        kind: "study",
        title:
          topic.number === null
            ? shorten(topic.title)
            : shorten(`Tema ${topic.number}: ${topic.title}`),
        description: "Estudia el tema, haz tu esquema y apunta las dudas.",
        task_type: "study_topic",
        estimated_duration_minutes: topicMinutes,
        base_topic_id: topic.baseTopicId,
        user_topic_id: topic.userTopicId,
        user_practical_id: null,
      });
      simulationPool.push(topic);
      reviewTurns.push({ topic, dueKey: firstReviewKey(key), first: true });
    }

    // Then the reviews that are due, the longest overdue first. On a tie,
    // the topic the user knows worst.
    const due = reviewTurns
      .filter((turn) => turn.dueKey <= key)
      .sort(
        (a, b) =>
          a.dueKey.localeCompare(b.dueKey) ||
          masteryOrder[a.topic.mastery] - masteryOrder[b.topic.mastery] ||
          (a.topic.number ?? Number.MAX_SAFE_INTEGER) - (b.topic.number ?? Number.MAX_SAFE_INTEGER),
      );

    for (const turn of due) {
      if (!fits(key, reviewMinutes)) break;

      place(
        key,
        reviewTask(
          turn.topic,
          turn.first
            ? "Primer repaso: recita el índice sin mirar y comprueba."
            : "Repaso: recita el índice sin mirar y repasa lo que falle.",
        ),
      );
      turn.first = false;
      turn.dueKey = nextReviewKey(key);
    }
  }

  // Topics that found no room before the exam: the plan does not reach it,
  // whatever the pace said. Beyond the horizon they are just left for later.
  if (reachesExam && examEndKey === endKey && newQueue.length > 0) {
    reachesExam = false;
    hoursPerWeekNeeded = Math.max(hoursForPace, Math.floor(weeklyMinutes / 60) + 1);
  }

  const byDayAndKind = (a: PlannedTask, b: PlannedTask) =>
    a.task_date.localeCompare(b.task_date) || kindOrder[a.kind] - kindOrder[b.kind];

  tasks.sort(byDayAndKind);

  if (useSlots) {
    // Give every session a time of day: the first slot of its day where it
    // fits whole, leaving out what timed sessions kept by the plan occupy.
    const freeByDay = new Map<string, Array<[number, number]>>();

    const freeOf = (key: string) => {
      const known = freeByDay.get(key);

      if (known) return known;

      let free = (slotIntervals.get(dayNameOf(key)) ?? []).map(
        ([start, end]) => [start, end] as [number, number],
      );

      for (const slot of input.busy ?? []) {
        if (slot.dateKey !== key || !slot.startTime) continue;

        const busyStart = minutesFromClock(slot.startTime);

        if (busyStart === null) continue;

        const busyEnd = busyStart + Math.max(0, slot.minutes);

        free = free.flatMap(([start, end]): Array<[number, number]> => {
          if (busyEnd <= start || busyStart >= end) return [[start, end]];

          const parts: Array<[number, number]> = [];

          if (busyStart > start) parts.push([start, busyStart]);
          if (busyEnd < end) parts.push([busyEnd, end]);

          return parts;
        });
      }

      freeByDay.set(key, free);

      return free;
    };

    for (const task of tasks) {
      const free = freeOf(task.task_date);
      const minutes = task.estimated_duration_minutes;
      let index = free.findIndex(([start, end]) => end - start >= minutes);

      if (index === -1) {
        // Longer than any gap left (a day shorter than the session): it
        // starts where there is most room.
        free.forEach(([start, end], candidate) => {
          if (end > start && (index === -1 || end - start > free[index][1] - free[index][0])) {
            index = candidate;
          }
        });
      }

      if (index === -1) continue;

      task.start_time = clockFromMinutes(free[index][0]);
      free[index][0] = Math.min(free[index][1], free[index][0] + minutes);
    }

    tasks.sort(
      (a, b) =>
        a.task_date.localeCompare(b.task_date) ||
        (a.start_time ?? "99").localeCompare(b.start_time ?? "99") ||
        kindOrder[a.kind] - kindOrder[b.kind],
    );
  }

  const count = (kind: SessionKind) => tasks.filter((task) => task.kind === kind).length;

  return {
    tasks,
    summary: {
      sessions: tasks.length,
      newTopics: count("study"),
      reviews: count("review"),
      practicals: count("practical"),
      simulations: count("simulation"),
      firstDateKey: tasks[0]?.task_date ?? null,
      lastDateKey: tasks[tasks.length - 1]?.task_date ?? null,
      firstPassEndKey,
      newTopicsPerWeek: initialTopicCount === 0 ? 0 : newTopicsPerWeek,
      topicsLeftForLater: newQueue.length,
      practicalsLeftOut: pendingPracticals.length > 0 && count("practical") === 0,
      reachesExam,
      hoursPerWeekNeeded,
      reviewDays,
      timed: useSlots,
      reason: tasks.length === 0 ? "no-topics" : "ok",
    },
  };
}
