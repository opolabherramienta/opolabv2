// What a calendar session is for. The database only stores three task types,
// so reviews and mock exams are told apart by the title the planner gives them.
export type SessionKind = "study" | "review" | "simulation" | "practical" | "rest";

export const REVIEW_PREFIX = "Repaso: ";
export const SIMULATION_PREFIX = "Simulacro: ";
export const PRACTICAL_PREFIX = "Práctico: ";

/**
 * Title of a session put by hand and tied to a topic or practical. It starts
 * like the planner's, so getSessionKind reads the same kind back and
 * completing it moves the right counter.
 */
export function linkedSessionTitle(
  kind: "study" | "review" | "simulation" | "practical",
  item: { number?: number | null; title: string },
) {
  const clip = (text: string, max: number) => {
    const clean = text.trim().replace(/\s+/g, " ");
    return clean.length <= max ? clean : `${clean.slice(0, max - 1).trimEnd()}…`;
  };

  if (kind === "practical") return `${PRACTICAL_PREFIX}${clip(item.title, 70)}`;

  const label = item.number == null ? clip(item.title, 60) : `Tema ${item.number}`;

  if (kind === "review") return `${REVIEW_PREFIX}${label}`;
  if (kind === "simulation") return `${SIMULATION_PREFIX}${label}`;

  return clip(item.number == null ? item.title : `Tema ${item.number}: ${item.title}`, 90);
}

export function getSessionKind(
  taskType: string | null | undefined,
  title: string | null | undefined,
): SessionKind {
  if (taskType === "rest") return "rest";
  if (taskType === "practical") return "practical";

  const text = (title ?? "").trim().toLowerCase();

  if (text.startsWith("repaso")) return "review";
  if (text.startsWith("simulacro")) return "simulation";

  return "study";
}

export const sessionKindLabels: Record<SessionKind, string> = {
  study: "Tema nuevo",
  review: "Repaso",
  simulation: "Simulacro",
  practical: "Práctico",
  rest: "Descanso",
};

export function toDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

const madridFormat = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid" });

// The exam calendar is Spanish: every "which day is it" question is answered
// in mainland Spain time, on the server and in the browser alike.
export function madridDateKey(date: Date = new Date()) {
  return madridFormat.format(date);
}

export function dateFromKey(key: string) {
  const [year, month, day] = key.slice(0, 10).split("-").map(Number);

  return new Date(year, month - 1, day);
}

export function addDays(key: string, days: number) {
  const date = dateFromKey(key);
  date.setDate(date.getDate() + days);

  return toDateKey(date);
}

export function daysBetween(fromKey: string, toKey: string) {
  return Math.round(
    (dateFromKey(toKey).getTime() - dateFromKey(fromKey).getTime()) / 86400000,
  );
}
