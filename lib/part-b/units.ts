// Parte B (fase F, 8 de diciembre de 2026): the second test of the exam as
// Silvia tells it for Castilla-La Mancha. A teaching programme ("programación
// didáctica", 60 pages at most) defended in half an hour, and a teaching unit
// ("unidad didáctica"): of your 12 units 3 balls come out, you pick one and
// present it in half an hour. The numbers can be changed: other communities
// may use others.

export type PartBStatus = "todo" | "doing" | "done";

export const PART_B_STATUSES: PartBStatus[] = ["todo", "doing", "done"];

export const unitStatusLabels: Record<PartBStatus, string> = {
  todo: "Sin empezar",
  doing: "En marcha",
  done: "Lista",
};

export const programmingStatusLabels: Record<PartBStatus, string> = {
  todo: "Sin empezar",
  doing: "En marcha",
  done: "Terminada",
};

export const DEFAULT_UNITS_TOTAL = 12;
export const MIN_UNITS_TOTAL = 1;
export const MAX_UNITS_TOTAL = 30;
export const DEFAULT_UNITS_DRAWN = 3;
export const MAX_UNITS_DRAWN = 10;
export const DEFAULT_MAX_PAGES = 60;
export const UNIT_TITLE_MAX = 200;
export const PART_B_NOTES_MAX = 2000;

export type DidacticUnit = {
  number: number;
  title: string;
  status: PartBStatus;
  rehearsalCount: number;
  lastRehearsedOn: string | null;
};

export type PartBSettings = {
  programmingStatus: PartBStatus;
  programmingPages: number | null;
  programmingMaxPages: number;
  deliveryDate: string | null;
  notes: string;
  unitsTotal: number;
  unitsDrawn: number;
  defenseRehearsals: number;
};

export const defaultPartBSettings: PartBSettings = {
  programmingStatus: "todo",
  programmingPages: null,
  programmingMaxPages: DEFAULT_MAX_PAGES,
  deliveryDate: null,
  notes: "",
  unitsTotal: DEFAULT_UNITS_TOTAL,
  unitsDrawn: DEFAULT_UNITS_DRAWN,
  defenseRehearsals: 0,
};

function toStatus(value: unknown): PartBStatus {
  return value === "doing" || value === "done" ? value : "todo";
}

function toInt(value: unknown, min: number, max: number, fallback: number) {
  const number = typeof value === "number" ? value : typeof value === "string" && value.trim() ? Number(value) : NaN;

  return Number.isFinite(number) ? Math.min(max, Math.max(min, Math.round(number))) : fallback;
}

function toDateKey(value: unknown) {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}/.test(value) ? value.slice(0, 10) : null;
}

/** A row of user_part_b (or nothing) as the settings the screen uses. */
export function parsePartBSettings(row: Record<string, unknown> | null | undefined): PartBSettings {
  if (!row) return { ...defaultPartBSettings };

  const unitsTotal = toInt(row.units_total, MIN_UNITS_TOTAL, MAX_UNITS_TOTAL, DEFAULT_UNITS_TOTAL);

  return {
    programmingStatus: toStatus(row.programming_status),
    programmingPages:
      row.programming_pages === null || row.programming_pages === undefined || row.programming_pages === ""
        ? null
        : toInt(row.programming_pages, 0, 500, 0),
    programmingMaxPages: toInt(row.programming_max_pages, 1, 500, DEFAULT_MAX_PAGES),
    deliveryDate: toDateKey(row.delivery_date),
    notes: typeof row.notes === "string" ? row.notes.slice(0, PART_B_NOTES_MAX) : "",
    unitsTotal,
    unitsDrawn: clampDrawn(toInt(row.units_drawn, 1, MAX_UNITS_DRAWN, DEFAULT_UNITS_DRAWN), unitsTotal),
    defenseRehearsals: toInt(row.defense_rehearsals, 0, 100000, 0),
  };
}

/** Balls that come out can never be more than the units there are. */
export function clampDrawn(drawn: number, unitsTotal: number) {
  return Math.max(1, Math.min(drawn, MAX_UNITS_DRAWN, unitsTotal));
}

/**
 * The units 1 to `total`, with what is saved for each and an empty one where
 * nothing is saved yet. Saved units beyond `total` are left out (and kept in
 * the database, in case the total goes up again).
 */
export function buildUnits(rows: Array<Record<string, unknown>> | null | undefined, total: number): DidacticUnit[] {
  const byNumber = new Map<number, Record<string, unknown>>();

  for (const row of rows ?? []) {
    const number = toInt(row.unit_number, 1, MAX_UNITS_TOTAL, 0);

    if (number > 0) byNumber.set(number, row);
  }

  return Array.from({ length: total }, (_, index) => {
    const number = index + 1;
    const row = byNumber.get(number);

    return {
      number,
      title: typeof row?.title === "string" ? row.title.slice(0, UNIT_TITLE_MAX) : "",
      status: toStatus(row?.status),
      rehearsalCount: toInt(row?.rehearsal_count, 0, 100000, 0),
      lastRehearsedOn: toDateKey(row?.last_rehearsed_on),
    };
  });
}

export function unitName(unit: Pick<DidacticUnit, "number" | "title">) {
  return unit.title.trim() ? `Unidad ${unit.number}: ${unit.title.trim()}` : `Unidad ${unit.number}`;
}

export type PartBSummary = {
  total: number;
  ready: number;
  doing: number;
  named: number;
  rehearsals: number;
  /** Units never rehearsed, lowest number first. */
  neverRehearsed: number[];
};

export function summarizeUnits(units: DidacticUnit[]): PartBSummary {
  return {
    total: units.length,
    ready: units.filter((unit) => unit.status === "done").length,
    doing: units.filter((unit) => unit.status === "doing").length,
    named: units.filter((unit) => unit.title.trim()).length,
    rehearsals: units.reduce((sum, unit) => sum + unit.rehearsalCount, 0),
    neverRehearsed: units.filter((unit) => unit.rehearsalCount === 0).map((unit) => unit.number),
  };
}

// --- Ensayo con cuenta atrás -------------------------------------------------

export const REHEARSAL_MINUTES = [15, 20, 30, 45, 60];
export const DEFAULT_REHEARSAL_MINUTES = 30;
/** The warning comes when this much is left. */
export const REHEARSAL_WARNING_MS = 5 * 60 * 1000;

export type RehearsalState = {
  /** A unit number, or "defense" for the defence of the programme. */
  target: number | "defense";
  minutes: number;
  startedAt: number;
  pausedAt: number | null;
  /** Time spent paused before the current pause. */
  pausedMs: number;
};

/** Running time left, without pauses. `speed` makes it run faster in previews. */
export function rehearsalRemainingMs(state: RehearsalState, now: number, speed = 1) {
  const end = state.pausedAt ?? now;
  const elapsed = Math.max(0, (end - state.startedAt - state.pausedMs) * speed);

  return Math.max(0, state.minutes * 60000 - elapsed);
}

export function parseRehearsalState(raw: string | null): RehearsalState | null {
  if (!raw) return null;

  try {
    const value = JSON.parse(raw) as Partial<RehearsalState>;
    const targetOk =
      value.target === "defense" ||
      (typeof value.target === "number" &&
        Number.isInteger(value.target) &&
        value.target >= 1 &&
        value.target <= MAX_UNITS_TOTAL);

    if (
      targetOk &&
      typeof value.minutes === "number" &&
      value.minutes >= 1 &&
      value.minutes <= 180 &&
      typeof value.startedAt === "number" &&
      typeof value.pausedMs === "number"
    ) {
      return {
        target: value.target as RehearsalState["target"],
        minutes: value.minutes,
        startedAt: value.startedAt,
        pausedAt: typeof value.pausedAt === "number" ? value.pausedAt : null,
        pausedMs: value.pausedMs,
      };
    }
  } catch {
    // A broken saved state is the same as none.
  }

  return null;
}
