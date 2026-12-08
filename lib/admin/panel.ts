// Small pieces of the admin panel that need no database: what counts as a
// visit and how a list of dates becomes one number per day. No imports, so
// the tests can load this file on its own.

const MAX_PATH = 120;
const MAX_SOURCE = 60;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

/** Screens whose visits say nothing about how OpoLab is doing. */
const UNCOUNTED = ["/admin", "/dev-preview", "/api", "/auth"];

/**
 * The page a visit is counted under, or null when it should not count.
 * Only the path: never the query. Numbers and ids inside it become "id",
 * so a visit never says which record somebody opened.
 */
export function normalizeVisitPath(value: unknown): string | null {
  if (typeof value !== "string") return null;

  const path = value.split(/[?#]/)[0].toLowerCase();

  if (!path.startsWith("/") || path.length > MAX_PATH) return null;

  const segments = path
    .split("/")
    .filter(Boolean)
    .map((segment) => (/^\d+$/.test(segment) || UUID.test(segment) ? "id" : segment));
  const clean = `/${segments.join("/")}`;

  if (!/^\/[a-z0-9/_-]*$/.test(clean)) return null;
  if (UNCOUNTED.some((prefix) => clean === prefix || clean.startsWith(`${prefix}/`))) return null;

  return clean;
}

/**
 * Where the visitor came from: the site that linked here ("google.com") or
 * the name a campaign link carries ("instagram"). Empty when unknown.
 */
export function normalizeVisitSource(value: unknown): string {
  if (typeof value !== "string") return "";

  const source = value
    .trim()
    .toLowerCase()
    .replace(/^www\./, "");

  return source.length <= MAX_SOURCE && /^[a-z0-9._-]+$/.test(source) ? source : "";
}

/** Crawlers and link previewers announce themselves; people do not. */
export function isBotUserAgent(userAgent: string | null | undefined): boolean {
  if (!userAgent) return true;

  return /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|headless|lighthouse|monitor|curl|wget|python|node-fetch/i.test(
    userAgent,
  );
}

const madridDay = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Europe/Madrid",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/** The calendar day in Spain ("2026-12-08") of a moment in time. */
export function dayKey(moment: Date | string): string {
  return madridDay.format(typeof moment === "string" ? new Date(moment) : moment);
}

export type DayCount = { day: string; count: number };

/**
 * One entry per day for the last `days` days ending today, oldest first,
 * with zero on the days nothing happened.
 */
export function dailySeries(counts: Map<string, number>, today: string, days = 30): DayCount[] {
  const [year, month, date] = today.split("-").map(Number);
  const series: DayCount[] = [];

  for (let back = days - 1; back >= 0; back -= 1) {
    const day = new Date(Date.UTC(year, month - 1, date - back)).toISOString().slice(0, 10);

    series.push({ day, count: counts.get(day) ?? 0 });
  }

  return series;
}

/** Counts moments (rows with a date) by their day in Spain. */
export function countByDay(moments: string[]): Map<string, number> {
  const counts = new Map<string, number>();

  for (const moment of moments) {
    const day = dayKey(moment);

    counts.set(day, (counts.get(day) ?? 0) + 1);
  }

  return counts;
}

/** Sum of the last `days` entries of a series. */
export function sumLast(series: DayCount[], days: number): number {
  return series.slice(-days).reduce((total, entry) => total + entry.count, 0);
}

/** The most frequent values, most common first; empty ones under `emptyLabel`. */
export function topValues(
  values: Array<string | null | undefined>,
  limit: number,
  emptyLabel: string,
): Array<[string, number]> {
  const counts = new Map<string, number>();

  for (const value of values) {
    const name = value?.trim() || emptyLabel;

    counts.set(name, (counts.get(name) ?? 0) + 1);
  }

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "es"))
    .slice(0, limit);
}
