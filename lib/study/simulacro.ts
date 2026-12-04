// Simulacro con cuenta atrás (fase E, 4 de diciembre de 2026). The exam as
// Silvia tells it: a written topic in 2 hours, the practical in 2 hours, and
// on the real day both, with half an hour between them and no phone.

export type SimulacroMode = "theory" | "practical" | "full";

export type SimulacroPhase = {
  label: string;
  kind: "exam" | "break";
  minutes: number;
  hint: string;
};

export const SIMULACRO_MODES: Record<
  SimulacroMode,
  { label: string; summary: string; phases: SimulacroPhase[] }
> = {
  theory: {
    label: "Teoría",
    summary: "2 horas para desarrollar un tema por escrito.",
    phases: [
      {
        label: "Teoría",
        kind: "exam",
        minutes: 120,
        hint: "Elige una de las bolas y desarrolla el tema por escrito.",
      },
    ],
  },
  practical: {
    label: "Práctico",
    summary: "2 horas de práctico, como en el examen.",
    phases: [
      { label: "Práctico", kind: "exam", minutes: 120, hint: "Resuelve el práctico como en el examen." },
    ],
  },
  full: {
    label: "Día completo",
    summary: "Teoría (2 h), media hora de descanso y práctico (2 h).",
    phases: [
      {
        label: "Teoría",
        kind: "exam",
        minutes: 120,
        hint: "Elige una de las bolas y desarrolla el tema por escrito.",
      },
      { label: "Descanso", kind: "break", minutes: 30, hint: "Media hora, sin móvil, como el día del examen." },
      { label: "Práctico", kind: "exam", minutes: 120, hint: "Resuelve el práctico como en el examen." },
    ],
  },
};

/** The warning comes when this much is left of an exam part. */
export const WARNING_MS = 15 * 60 * 1000;

export type SimulacroState = {
  mode: SimulacroMode;
  /** Calendar session it was started from, if any. */
  sessionId: string | null;
  startedAt: number;
  pausedAt: number | null;
  /** Time spent paused before the current pause. */
  pausedMs: number;
};

export type SimulacroPosition = {
  phaseIndex: number;
  phase: SimulacroPhase;
  phaseRemainingMs: number;
  phaseTotalMs: number;
  totalRemainingMs: number;
  done: boolean;
};

export function totalMs(mode: SimulacroMode) {
  return SIMULACRO_MODES[mode].phases.reduce((sum, phase) => sum + phase.minutes * 60000, 0);
}

/** Running time, without pauses. `speed` makes it run faster in previews. */
export function elapsedMs(state: SimulacroState, now: number, speed = 1) {
  const end = state.pausedAt ?? now;

  return Math.max(0, (end - state.startedAt - state.pausedMs) * speed);
}

export function getPosition(mode: SimulacroMode, elapsed: number): SimulacroPosition {
  const phases = SIMULACRO_MODES[mode].phases;
  let start = 0;

  for (let index = 0; index < phases.length; index++) {
    const length = phases[index].minutes * 60000;

    if (elapsed < start + length) {
      return {
        phaseIndex: index,
        phase: phases[index],
        phaseRemainingMs: start + length - elapsed,
        phaseTotalMs: length,
        totalRemainingMs: totalMs(mode) - elapsed,
        done: false,
      };
    }

    start += length;
  }

  const last = phases[phases.length - 1];

  return {
    phaseIndex: phases.length - 1,
    phase: last,
    phaseRemainingMs: 0,
    phaseTotalMs: last.minutes * 60000,
    totalRemainingMs: 0,
    done: true,
  };
}

/** "1:59:58", or "14:05" under an hour. */
export function formatCountdown(ms: number) {
  const total = Math.ceil(Math.max(0, ms) / 1000);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  const two = (value: number) => String(value).padStart(2, "0");

  return hours > 0 ? `${hours}:${two(minutes)}:${two(seconds)}` : `${minutes}:${two(seconds)}`;
}

/** Title of the session written when a simulacro started on its own is saved. */
export function simulacroSessionTitle(mode: SimulacroMode) {
  return mode === "full"
    ? "Simulacro: día completo (teoría y práctico)"
    : mode === "practical"
      ? "Simulacro: práctico (2 h)"
      : "Simulacro: teoría (2 h)";
}

export function parseSimulacroState(raw: string | null): SimulacroState | null {
  if (!raw) return null;

  try {
    const value = JSON.parse(raw) as Partial<SimulacroState>;

    if (
      (value.mode === "theory" || value.mode === "practical" || value.mode === "full") &&
      typeof value.startedAt === "number" &&
      typeof value.pausedMs === "number"
    ) {
      return {
        mode: value.mode,
        sessionId: typeof value.sessionId === "string" ? value.sessionId : null,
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
