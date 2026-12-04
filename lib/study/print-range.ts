import { addDays, dateFromKey, toDateKey } from "./sessions";

// Planning en PDF (fase E, 4 de diciembre de 2026): which days a printed
// planning covers.

export type PrintView = "semana" | "mes" | "trimestre";

export type PrintRange = {
  view: PrintView;
  /** First and last day printed. */
  fromKey: string;
  toKey: string;
  /** First day of each month printed (month and quarter). */
  months: string[];
  /** Same view, one period before and after. */
  previousKey: string;
  nextKey: string;
};

function monthStart(key: string, offset = 0) {
  const date = dateFromKey(key);

  return toDateKey(new Date(date.getFullYear(), date.getMonth() + offset, 1));
}

function monthEnd(key: string) {
  const date = dateFromKey(key);

  return toDateKey(new Date(date.getFullYear(), date.getMonth() + 1, 0));
}

export function getPrintRange(
  rawView: string | undefined,
  rawFrom: string | undefined,
  todayKey: string,
): PrintRange {
  const view: PrintView = rawView === "mes" || rawView === "trimestre" ? rawView : "semana";
  const from = rawFrom && /^\d{4}-\d{2}-\d{2}$/.test(rawFrom) && !Number.isNaN(dateFromKey(rawFrom).getTime())
    ? rawFrom
    : todayKey;

  if (view === "semana") {
    const monday = addDays(from, -((dateFromKey(from).getDay() + 6) % 7));

    return {
      view,
      fromKey: monday,
      toKey: addDays(monday, 6),
      months: [],
      previousKey: addDays(monday, -7),
      nextKey: addDays(monday, 7),
    };
  }

  const count = view === "mes" ? 1 : 3;
  const first = monthStart(from);
  const months = Array.from({ length: count }, (_, index) => monthStart(first, index));

  return {
    view,
    fromKey: first,
    toKey: monthEnd(months[months.length - 1]),
    months,
    previousKey: monthStart(first, -count),
    nextKey: monthStart(first, count),
  };
}
