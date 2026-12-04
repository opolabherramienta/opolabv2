"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { friendlyError } from "@/lib/errors";
import { syncSessionProgress } from "@/lib/study/progress-sync";
import { madridDateKey } from "@/lib/study/sessions";
import {
  elapsedMs,
  formatCountdown,
  getPosition,
  parseSimulacroState,
  SIMULACRO_MODES,
  simulacroSessionTitle,
  totalMs,
  WARNING_MS,
  type SimulacroMode,
  type SimulacroState,
} from "@/lib/study/simulacro";
import { createClient } from "@/lib/supabase/client";

export type SimulacroSessionOption = {
  id: string;
  title: string;
  taskDate: string;
  taskType: string;
  userTopicId: string | null;
  userPracticalId: string | null;
};

type SimulacroClientProps = {
  userId: string;
  sessions: SimulacroSessionOption[];
  initialSessionId: string | null;
  todayKey: string;
  /** Design preview: nothing is saved. */
  preview?: boolean;
  /** Preview only: how much faster the clock runs. */
  speed?: number;
  /** Where "Ir a Hoy" goes. */
  todayHref?: string;
};

const storageKey = "opolab:simulacro";
const modeOrder: SimulacroMode[] = ["theory", "practical", "full"];

type WakeLockSentinelLike = { release: () => Promise<void> };

function formatDay(dateKey: string, todayKey: string) {
  if (dateKey === todayKey) return "hoy";

  const [year, month, day] = dateKey.split("-").map(Number);
  const text = new Intl.DateTimeFormat("es-ES", { weekday: "long", day: "numeric", month: "long" }).format(
    new Date(year, month - 1, day),
  );

  return dateKey < todayKey ? `${text} (atrasada)` : text;
}

function formatDuration(mode: SimulacroMode) {
  const minutes = totalMs(mode) / 60000;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;

  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`;
}

// A short triple beep, made on the spot: no sound files to load.
function beep(context: AudioContext | null, times = 3) {
  if (!context) return;

  try {
    for (let index = 0; index < times; index++) {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      const start = context.currentTime + index * 0.35;

      oscillator.frequency.value = 880;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.25, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.25);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start(start);
      oscillator.stop(start + 0.3);
    }
  } catch {
    // Sound is a nice extra; the screen already says it.
  }

  try {
    navigator.vibrate?.([200, 120, 200, 120, 200]);
  } catch {
    // Same.
  }
}

function saveState(state: SimulacroState | null) {
  try {
    if (state) window.localStorage.setItem(storageKey, JSON.stringify(state));
    else window.localStorage.removeItem(storageKey);
  } catch {
    // Without storage, a reload loses the countdown; nothing else breaks.
  }
}

export function SimulacroClient({
  initialSessionId,
  preview = false,
  sessions,
  speed = 1,
  todayHref = "/hoy",
  todayKey,
  userId,
}: SimulacroClientProps) {
  const supabase = useMemo(() => (preview ? null : createClient()), [preview]);
  const [mode, setMode] = useState<SimulacroMode>("theory");
  const [sessionId, setSessionId] = useState<string>(
    initialSessionId && sessions.some((session) => session.id === initialSessionId)
      ? initialSessionId
      : (sessions.find((session) => session.taskDate === todayKey)?.id ?? ""),
  );
  const [state, setState] = useState<SimulacroState | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const [endedEarly, setEndedEarly] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const audio = useRef<AudioContext | null>(null);
  const wakeLock = useRef<WakeLockSentinelLike | null>(null);
  const fired = useRef<Set<string>>(new Set());
  const noticeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // A simulacro left running (a reload, the phone locked) picks up where it is.
  useEffect(() => {
    const restored = parseSimulacroState(window.localStorage.getItem(storageKey));

    if (restored) {
      // Warnings already past are not sounded again.
      const position = getPosition(restored.mode, elapsedMs(restored, Date.now(), speed));
      for (let index = 0; index < position.phaseIndex; index++) {
        fired.current.add(`${index}-warn`);
        fired.current.add(`${index}-end`);
      }
      if (position.phaseRemainingMs <= WARNING_MS) fired.current.add(`${position.phaseIndex}-warn`);

      // Restoring saved state after mount: the server cannot know it.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setState(restored);
      setMode(restored.mode);
      if (restored.sessionId) setSessionId(restored.sessionId);
    }
  }, [speed]);

  const elapsed = state ? elapsedMs(state, now, speed) : 0;
  const position = state ? getPosition(state.mode, elapsed) : null;
  const running = Boolean(state && position && !position.done && !endedEarly);
  const finished = Boolean(state && position && (position.done || endedEarly));
  const paused = Boolean(state?.pausedAt);

  const requestWakeLock = useCallback(async () => {
    try {
      const nav = navigator as Navigator & {
        wakeLock?: { request: (type: "screen") => Promise<WakeLockSentinelLike> };
      };

      if (nav.wakeLock && document.visibilityState === "visible") {
        wakeLock.current = await nav.wakeLock.request("screen");
      }
    } catch {
      // Some browsers do not allow it; the screen may then turn off.
    }
  }, []);

  const releaseWakeLock = useCallback(() => {
    void wakeLock.current?.release().catch(() => undefined);
    wakeLock.current = null;
  }, []);

  // The clock.
  useEffect(() => {
    if (!running) return;

    const timer = setInterval(() => setNow(Date.now()), 250);

    return () => clearInterval(timer);
  }, [running]);

  // Keep the screen on while it runs, and take it back after the phone wakes.
  useEffect(() => {
    if (!running) return;

    void requestWakeLock();

    function onVisible() {
      if (document.visibilityState === "visible") {
        void requestWakeLock();
        setNow(Date.now());
      }
    }

    document.addEventListener("visibilitychange", onVisible);

    return () => {
      document.removeEventListener("visibilitychange", onVisible);
      releaseWakeLock();
    };
  }, [running, requestWakeLock, releaseWakeLock]);

  useEffect(() => {
    function onChange() {
      setIsFullscreen(Boolean(document.fullscreenElement));
    }

    document.addEventListener("fullscreenchange", onChange);

    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const showNotice = useCallback((text: string) => {
    setNotice(text);
    if (noticeTimer.current) clearTimeout(noticeTimer.current);
    noticeTimer.current = setTimeout(() => setNotice(null), 12000);
  }, []);

  // Warnings: 15 minutes left of an exam part, and each part's end.
  useEffect(() => {
    if (!state || !position || paused) return;

    const phases = SIMULACRO_MODES[state.mode].phases;

    for (let index = 0; index < position.phaseIndex; index++) {
      const key = `${index}-end`;

      if (!fired.current.has(key)) {
        fired.current.add(key);
        fired.current.add(`${index}-warn`);
        beep(audio.current);
        const next = phases[index + 1];
        // Announcing what comes next, the moment the clock passes into it.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        if (next) showNotice(`Tiempo. Empieza: ${next.label.toLowerCase()}.`);
      }
    }

    const warnKey = `${position.phaseIndex}-warn`;

    if (
      !position.done &&
      position.phase.kind === "exam" &&
      position.phaseRemainingMs <= WARNING_MS &&
      !fired.current.has(warnKey)
    ) {
      fired.current.add(warnKey);
      beep(audio.current);
      showNotice("Quedan 15 minutos.");
    }

    const endKey = `${position.phaseIndex}-end`;

    if (position.done && !fired.current.has(endKey)) {
      fired.current.add(endKey);
      beep(audio.current, 4);
    }
  }, [state, position, paused, showNotice]);

  // Leaving full screen when it is over.
  useEffect(() => {
    if (finished && document.fullscreenElement) {
      void document.exitFullscreen().catch(() => undefined);
    }
  }, [finished]);

  async function enterFullscreen() {
    try {
      if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
    } catch {
      // iPhone Safari has no full screen for pages: the purple screen covers it.
    }
  }

  function start() {
    const AudioCtor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

    try {
      if (!audio.current && AudioCtor) audio.current = new AudioCtor();
      void audio.current?.resume();
    } catch {
      audio.current = null;
    }

    const next: SimulacroState = {
      mode,
      sessionId: sessionId || null,
      startedAt: Date.now(),
      pausedAt: null,
      pausedMs: 0,
    };

    fired.current = new Set();
    setEndedEarly(false);
    setSaved(false);
    setError("");
    setNotice(null);
    setState(next);
    setNow(Date.now());
    saveState(next);
    void enterFullscreen();
  }

  function togglePause() {
    if (!state) return;

    const current = Date.now();
    const next: SimulacroState = state.pausedAt
      ? { ...state, pausedAt: null, pausedMs: state.pausedMs + (current - state.pausedAt) }
      : { ...state, pausedAt: current };

    setState(next);
    setNow(current);
    saveState(next);
  }

  function finishEarly() {
    if (!window.confirm("¿Terminar el simulacro ahora? La cuenta atrás se para.")) return;

    if (state && !state.pausedAt) {
      const next = { ...state, pausedAt: Date.now() };
      setState(next);
    }
    setEndedEarly(true);
    saveState(null);
  }

  function leave() {
    setState(null);
    setEndedEarly(false);
    setSaved(false);
    setError("");
    saveState(null);
  }

  const linkedSession = sessions.find((session) => session.id === (state?.sessionId ?? sessionId));

  async function record() {
    if (!state || saving || saved) return;

    setSaving(true);
    setError("");

    try {
      if (supabase) {
        const completedAt = new Date().toISOString();
        const today = madridDateKey();

        if (linkedSession) {
          const update = await supabase
            .from("calendar_tasks")
            .update({ status: "completed", completed_at: completedAt, task_date: today })
            .eq("id", linkedSession.id)
            .eq("user_id", userId)
            .eq("status", "pending")
            .select("id")
            .maybeSingle();

          if (update.error) throw update.error;

          // Already completed somewhere else: nothing more to add.
          if (update.data) {
            await syncSessionProgress(
              supabase,
              userId,
              {
                taskType: linkedSession.taskType,
                title: linkedSession.title,
                userTopicId: linkedSession.userTopicId,
                userPracticalId: linkedSession.userPracticalId,
              },
              1,
            );
          }
        } else {
          const insert = await supabase.from("calendar_tasks").insert({
            user_id: userId,
            title: simulacroSessionTitle(state.mode),
            description: "Hecho con la cuenta atrás de Simulacro.",
            task_date: today,
            task_type: "study_topic",
            status: "completed",
            completed_at: completedAt,
            estimated_duration_minutes: Math.round(totalMs(state.mode) / 60000),
            is_auto_generated: false,
          });

          if (insert.error) throw insert.error;
        }
      }

      setSaved(true);
      saveState(null);
    } catch (saveError) {
      setError(`No se pudo apuntar. ${friendlyError(saveError)}`);
    } finally {
      setSaving(false);
    }
  }

  if (state && position) {
    const phases = SIMULACRO_MODES[state.mode].phases;
    const isBreak = position.phase.kind === "break";
    const warning = !finished && !isBreak && position.phaseRemainingMs <= WARNING_MS;
    const phasePercent = finished
      ? 100
      : Math.min(100, ((position.phaseTotalMs - position.phaseRemainingMs) / position.phaseTotalMs) * 100);
    const doneMinutes = Math.round(elapsed / 60000);

    return (
      <div
        aria-live="polite"
        key="simulacro-en-curso"
        className={[
          "fixed inset-0 z-[60] flex flex-col overflow-y-auto text-white transition-colors duration-700",
          isBreak && !finished ? "bg-violet-400" : "bg-boli",
        ].join(" ")}
        role="region"
        aria-label="Simulacro en curso"
      >
        <div className="flex items-center justify-between gap-3 px-4 pt-[max(1rem,env(safe-area-inset-top))] sm:px-8">
          <p className="text-sm font-bold tracking-wide text-white/80 uppercase">
            Simulacro · {SIMULACRO_MODES[state.mode].label}
          </p>
          {!finished && !isFullscreen ? (
            <button
              className="rounded-xl border-2 border-white/40 px-3 py-1.5 text-sm font-bold text-white hover:bg-white/10"
              onClick={() => void enterFullscreen()}
              type="button"
            >
              Pantalla completa
            </button>
          ) : null}
        </div>

        <div className="flex flex-1 flex-col items-center justify-center px-4 py-8 text-center">
          {finished ? (
            <div className="w-full max-w-md">
              <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white text-boli shadow-[inset_0_-5px_0_var(--color-slate-200)]">
                <Icon name="check" size={44} strokeWidth={3} />
              </span>
              <h1 className="font-display mt-6 text-4xl font-extrabold sm:text-5xl">
                {endedEarly ? "Simulacro terminado" : "¡Tiempo!"}
              </h1>
              <p className="mt-3 text-lg text-white/85">
                {endedEarly
                  ? `Lo has dejado a los ${doneMinutes} minutos.`
                  : `Has completado ${formatDuration(state.mode)} de simulacro.`}
              </p>

              {saved ? (
                <div className="mt-8 grid gap-3">
                  <p className="rounded-2xl bg-white/15 px-4 py-3 font-bold">
                    {linkedSession ? "Sesión marcada como hecha." : "Apuntado en tu calendario de hoy."} Suma a tu
                    experiencia y a tus simulacros.
                  </p>
                  <Button href={todayHref} onClick={leave} size="lg" variant="light">
                    Ir a Hoy
                  </Button>
                  <Button onClick={leave} size="lg" variant="glass">
                    Otro simulacro
                  </Button>
                </div>
              ) : (
                <div className="mt-8 grid gap-3">
                  <Button disabled={saving} onClick={() => void record()} size="lg" variant="light">
                    {saving
                      ? "Apuntando…"
                      : linkedSession
                        ? "Marcar la sesión como hecha"
                        : "Apuntarlo en el calendario"}
                  </Button>
                  {linkedSession ? (
                    <p className="text-sm text-white/80">{linkedSession.title}</p>
                  ) : null}
                  <Button disabled={saving} onClick={leave} size="lg" variant="glass">
                    Salir sin apuntarlo
                  </Button>
                  {error ? (
                    <p className="rounded-xl bg-white px-3 py-2 text-sm font-semibold text-rojo-edge">{error}</p>
                  ) : null}
                </div>
              )}
            </div>
          ) : (
            <>
              {phases.length > 1 ? (
                <ol className="mb-6 flex flex-wrap justify-center gap-2" aria-label="Partes">
                  {phases.map((phase, index) => (
                    <li
                      className={[
                        "rounded-full px-3 py-1 text-sm font-bold",
                        index === position.phaseIndex
                          ? "bg-white text-boli"
                          : index < position.phaseIndex
                            ? "bg-white/25 text-white line-through"
                            : "border-2 border-white/40 text-white/80",
                      ].join(" ")}
                      key={`${phase.label}-${index}`}
                    >
                      {phase.label}
                    </li>
                  ))}
                </ol>
              ) : null}

              <p className="font-display text-2xl font-extrabold sm:text-3xl">{position.phase.label}</p>
              <p
                className={[
                  "font-display mt-2 text-[22vw] leading-none font-extrabold tabular-nums sm:text-[9rem]",
                  warning ? "text-subrayador" : "",
                  paused ? "opacity-60" : "",
                ].join(" ")}
                role="timer"
              >
                {formatCountdown(position.phaseRemainingMs)}
              </p>

              <div className="mt-6 h-3 w-full max-w-md overflow-hidden rounded-full bg-white/20">
                <div
                  className={["h-full rounded-full", warning ? "bg-subrayador" : "bg-white"].join(" ")}
                  style={{ width: `${phasePercent}%` }}
                />
              </div>

              <p className="mt-5 max-w-md text-base text-white/85">
                {paused ? "En pausa. El tiempo no corre." : position.phase.hint}
              </p>
              {phases.length > 1 ? (
                <p className="mt-1 text-sm text-white/70 tabular-nums">
                  Quedan {formatCountdown(position.totalRemainingMs)} en total
                </p>
              ) : null}

              {notice ? (
                <p
                  className="animate-rise mt-6 rounded-2xl bg-subrayador px-5 py-3 font-display text-xl font-extrabold text-slate-900 shadow-[0_4px_0_var(--color-subrayador-edge)]"
                  role="alert"
                >
                  {notice}
                </p>
              ) : null}
            </>
          )}
        </div>

        {!finished ? (
          <div className="grid grid-cols-2 gap-3 px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:mx-auto sm:w-full sm:max-w-md">
            <Button onClick={togglePause} size="lg" variant="glass">
              {paused ? "Seguir" : "Pausar"}
            </Button>
            <Button onClick={finishEarly} size="lg" variant="light">
              Terminar
            </Button>
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="edge p-5 sm:p-6">
        <h2 className="text-xl font-extrabold text-slate-950">¿Qué parte del examen?</h2>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {modeOrder.map((option) => {
            const isActive = option === mode;

            return (
              <button
                aria-pressed={isActive}
                className={[
                  "flex min-h-28 flex-col items-start rounded-2xl border-2 p-4 text-left transition-colors",
                  isActive
                    ? "border-violet-500 bg-violet-50"
                    : "border-slate-200 bg-white hover:border-slate-300",
                ].join(" ")}
                key={option}
                onClick={() => setMode(option)}
                type="button"
              >
                <span className="flex w-full items-center justify-between gap-2">
                  <span className="font-display text-lg font-extrabold text-slate-950">
                    {SIMULACRO_MODES[option].label}
                  </span>
                  <span className="shrink-0 rounded-full bg-violet-100 px-2.5 py-0.5 text-sm font-bold whitespace-nowrap text-violet-700 tabular-nums">
                    {formatDuration(option)}
                  </span>
                </span>
                <span className="mt-1.5 text-sm text-slate-600">{SIMULACRO_MODES[option].summary}</span>
              </button>
            );
          })}
        </div>

        {sessions.length > 0 ? (
          <label className="mt-5 grid grid-cols-1 gap-2 text-sm font-semibold text-slate-700">
            ¿Es una sesión de tu plan?
            <select
              className="h-12 w-full min-w-0 rounded-xl border-2 border-slate-200 bg-white px-3 text-base font-medium text-slate-900"
              onChange={(event) => setSessionId(event.target.value)}
              value={sessionId}
            >
              <option value="">No, es un simulacro aparte</option>
              {sessions.map((session) => (
                <option key={session.id} value={session.id}>
                  {session.title} · {formatDay(session.taskDate, todayKey)}
                </option>
              ))}
            </select>
            <span className="text-xs font-normal text-slate-500">
              Al terminar, la marcas como hecha. Si no es de tu plan, se apunta en el calendario de hoy.
            </span>
          </label>
        ) : null}

        <ul className="mt-5 grid gap-1.5 text-sm text-slate-600">
          <li className="flex gap-2">
            <Icon className="mt-0.5 shrink-0 text-violet-600" name="clock" size={18} />
            La pantalla se pone en morado con la cuenta atrás y avisa cuando quedan 15 minutos.
          </li>
          <li className="flex gap-2">
            <Icon className="mt-0.5 shrink-0 text-violet-600" name="shield" size={18} />
            Deja el móvil sin tocar: la pantalla no se apaga mientras dura. Si sales, el tiempo sigue.
          </li>
        </ul>

        <Button className="mt-6 w-full sm:w-auto" onClick={start} size="lg">
          <Icon name="target" />
          Empezar simulacro
        </Button>
        {preview && speed > 1 ? (
          <p className="mt-3 text-xs font-semibold text-slate-500">
            Muestra: el reloj va {speed} veces más rápido.
          </p>
        ) : null}
      </section>

      <p className="text-center text-sm text-slate-500">
        ¿Quieres sacar las bolas antes de empezar?{" "}
        <Link className="font-bold text-violet-700 hover:underline" href={preview ? "/dev-preview/sorteo" : "/sorteo"}>
          Gira el bombo en Sorteo
        </Link>
        .
      </p>
    </div>
  );
}
