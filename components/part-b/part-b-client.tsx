"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Ball, type BallState } from "@/components/ui/Ball";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { fieldClasses } from "@/components/ui/Input";
import { chanceOfOwnTopic, drawBalls, formatChance } from "@/lib/exam/draw";
import {
  clampDrawn,
  DEFAULT_REHEARSAL_MINUTES,
  MAX_UNITS_TOTAL,
  MIN_UNITS_TOTAL,
  PART_B_NOTES_MAX,
  PART_B_STATUSES,
  parseRehearsalState,
  programmingStatusLabels,
  REHEARSAL_MINUTES,
  REHEARSAL_WARNING_MS,
  rehearsalRemainingMs,
  summarizeUnits,
  UNIT_TITLE_MAX,
  unitName,
  unitStatusLabels,
  type DidacticUnit,
  type PartBSettings,
  type PartBStatus,
  type RehearsalState,
} from "@/lib/part-b/units";
import { daysBetween } from "@/lib/study/sessions";
import { formatCountdown } from "@/lib/study/simulacro";
import { createClient } from "@/lib/supabase/client";
import { beep, openAudio } from "@/lib/ui/beep";

type PartBClientProps = {
  userId: string;
  initialSettings: PartBSettings;
  initialUnits: DidacticUnit[];
  todayKey: string;
  /** Design preview: nothing is saved. */
  preview?: boolean;
  /** Preview only: how much faster the rehearsal clock runs. */
  speed?: number;
};

const storageKey = "opolab:ensayo";

const ballByStatus: Record<PartBStatus, BallState> = {
  todo: "selected",
  doing: "started",
  done: "mastered",
};

type WakeLockSentinelLike = { release: () => Promise<void> };

function saveRehearsal(state: RehearsalState | null) {
  try {
    if (state) window.localStorage.setItem(storageKey, JSON.stringify(state));
    else window.localStorage.removeItem(storageKey);
  } catch {
    // Without storage, a reload loses the countdown; nothing else breaks.
  }
}

function formatDate(dateKey: string) {
  const [year, month, day] = dateKey.split("-").map(Number);

  return new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "long" }).format(
    new Date(year, month - 1, day),
  );
}

function StatusButtons({
  label,
  labels,
  onChange,
  value,
}: {
  label: string;
  labels: Record<PartBStatus, string>;
  onChange: (status: PartBStatus) => void;
  value: PartBStatus;
}) {
  return (
    <div aria-label={label} className="inline-flex rounded-xl border-2 border-slate-200 bg-white p-1" role="group">
      {PART_B_STATUSES.map((status) => (
        <button
          aria-pressed={value === status}
          className={[
            "rounded-lg px-2.5 py-1.5 text-xs font-bold whitespace-nowrap transition-colors sm:text-sm",
            value === status
              ? status === "done"
                ? "bg-aprobado text-white"
                : status === "doing"
                  ? "bg-subrayador text-slate-900"
                  : "bg-slate-200 text-slate-800"
              : "text-slate-500 hover:bg-slate-50",
          ].join(" ")}
          key={status}
          onClick={() => onChange(status)}
          type="button"
        >
          {labels[status]}
        </button>
      ))}
    </div>
  );
}

function Stepper({
  disabled = false,
  label,
  max,
  min,
  onChange,
  text,
  value,
}: {
  disabled?: boolean;
  label: string;
  max: number;
  min: number;
  onChange: (value: number) => void;
  text: string;
  value: number;
}) {
  const buttonClasses =
    "h-9 w-9 rounded-lg border-2 border-slate-200 bg-white text-lg font-bold text-violet-700 disabled:opacity-40";

  return (
    <div aria-label={label} className="flex items-center gap-2" role="group">
      <button
        aria-label="Una menos"
        className={buttonClasses}
        disabled={disabled || value <= min}
        onClick={() => onChange(value - 1)}
        type="button"
      >
        −
      </button>
      <span aria-live="polite" className="min-w-[6.5rem] text-center text-sm font-bold text-slate-700">
        {text}
      </span>
      <button
        aria-label="Una más"
        className={buttonClasses}
        disabled={disabled || value >= max}
        onClick={() => onChange(value + 1)}
        type="button"
      >
        +
      </button>
    </div>
  );
}

export function PartBClient({
  initialSettings,
  initialUnits,
  preview = false,
  speed = 1,
  todayKey,
  userId,
}: PartBClientProps) {
  const supabase = useMemo(() => (preview ? null : createClient()), [preview]);
  const [settings, setSettings] = useState(initialSettings);
  const [units, setUnits] = useState(initialUnits);
  const [saveError, setSaveError] = useState("");
  const [minutes, setMinutes] = useState(DEFAULT_REHEARSAL_MINUTES);

  // The draw of the units.
  const [drawResult, setDrawResult] = useState<DidacticUnit[]>([]);
  const [revealed, setRevealed] = useState(0);
  const [drawing, setDrawing] = useState(false);
  const drawTimers = useRef<number[]>([]);

  // The rehearsal countdown.
  const [rehearsal, setRehearsal] = useState<RehearsalState | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const [endedEarly, setEndedEarly] = useState(false);
  const [recorded, setRecorded] = useState(false);
  const [recording, setRecording] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  const wakeLock = useRef<WakeLockSentinelLike | null>(null);
  const fired = useRef<Set<string>>(new Set());

  useEffect(() => () => drawTimers.current.forEach((id) => window.clearTimeout(id)), []);

  // A rehearsal left running (a reload, the phone locked) picks up where it is.
  useEffect(() => {
    const restored = parseRehearsalState(window.localStorage.getItem(storageKey));

    if (restored) {
      if (rehearsalRemainingMs(restored, Date.now(), speed) <= REHEARSAL_WARNING_MS) {
        fired.current.add("warn");
      }

      // Restoring saved state after mount: the server cannot know it.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setRehearsal(restored);
    }
  }, [speed]);

  const remaining = rehearsal ? rehearsalRemainingMs(rehearsal, now, speed) : 0;
  const timeUp = Boolean(rehearsal && remaining <= 0);
  const finished = Boolean(rehearsal && (timeUp || endedEarly));
  const running = Boolean(rehearsal && !finished);
  const paused = Boolean(rehearsal?.pausedAt);
  const warning = running && remaining <= REHEARSAL_WARNING_MS;

  // The clock, and the screen kept on while it runs.
  useEffect(() => {
    if (!running) return;

    const timer = setInterval(() => setNow(Date.now()), 250);

    async function keepAwake() {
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
    }

    function onVisible() {
      if (document.visibilityState === "visible") {
        void keepAwake();
        setNow(Date.now());
      }
    }

    void keepAwake();
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
      void wakeLock.current?.release().catch(() => undefined);
      wakeLock.current = null;
    };
  }, [running]);

  // Sounds: five minutes left, and the end.
  useEffect(() => {
    if (!rehearsal || paused) return;

    if (warning && !fired.current.has("warn")) {
      fired.current.add("warn");
      beep(audio.current);
    }

    if (timeUp && !fired.current.has("end")) {
      fired.current.add("end");
      fired.current.add("warn");
      beep(audio.current, 4);
    }
  }, [rehearsal, paused, warning, timeUp]);

  const summary = summarizeUnits(units);
  const drawn = clampDrawn(settings.unitsDrawn, units.length);
  const chance = chanceOfOwnTopic(units.length, summary.ready, drawn);
  const daysToDelivery = settings.deliveryDate ? daysBetween(todayKey, settings.deliveryDate) : null;
  const pagesOver =
    settings.programmingPages !== null && settings.programmingPages > settings.programmingMaxPages;

  async function persistSettings(next: PartBSettings) {
    if (!supabase) return;

    const { error } = await supabase.from("user_part_b").upsert(
      {
        user_id: userId,
        programming_status: next.programmingStatus,
        programming_pages: next.programmingPages,
        programming_max_pages: next.programmingMaxPages,
        delivery_date: next.deliveryDate,
        notes: next.notes.trim() ? next.notes : null,
        units_total: next.unitsTotal,
        units_drawn: next.unitsDrawn,
        defense_rehearsals: next.defenseRehearsals,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id" },
    );

    if (error) console.error("Parte B:", error.message);
    setSaveError(error ? "No se pudo guardar el último cambio. Comprueba tu conexión y vuelve a probar." : "");
  }

  async function persistUnit(unit: DidacticUnit) {
    if (!supabase) return;

    const { error } = await supabase.from("user_didactic_units").upsert(
      {
        user_id: userId,
        unit_number: unit.number,
        title: unit.title.trim().slice(0, UNIT_TITLE_MAX),
        status: unit.status,
        rehearsal_count: unit.rehearsalCount,
        last_rehearsed_on: unit.lastRehearsedOn,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id,unit_number" },
    );

    if (error) console.error("Parte B:", error.message);
    setSaveError(error ? "No se pudo guardar el último cambio. Comprueba tu conexión y vuelve a probar." : "");
  }

  /** Changes the settings on screen; `save` also writes them. */
  function changeSettings(patch: Partial<PartBSettings>, save = true) {
    const next = { ...settings, ...patch };

    setSettings(next);
    if (save) void persistSettings(next);

    return next;
  }

  function changeUnit(number: number, patch: Partial<DidacticUnit>, save = true) {
    const current = units.find((unit) => unit.number === number);

    if (!current) return;

    const next = { ...current, ...patch };

    setUnits(units.map((unit) => (unit.number === number ? next : unit)));
    if (save) void persistUnit(next);
  }

  function changeTotal(total: number) {
    const safe = Math.min(MAX_UNITS_TOTAL, Math.max(MIN_UNITS_TOTAL, total));

    if (safe < units.length) {
      const last = units[units.length - 1];

      if (
        (last.title.trim() || last.rehearsalCount > 0 || last.status !== "todo") &&
        !window.confirm(`¿Quitar la unidad ${last.number} de la lista? Lo que tenías apuntado en ella se conserva por si la vuelves a añadir.`)
      ) {
        return;
      }

      setUnits(units.slice(0, safe));
    } else if (safe > units.length) {
      setUnits([
        ...units,
        ...Array.from({ length: safe - units.length }, (_, index) => ({
          number: units.length + index + 1,
          title: "",
          status: "todo" as PartBStatus,
          rehearsalCount: 0,
          lastRehearsedOn: null,
        })),
      ]);
    }

    resetDraw();
    changeSettings({ unitsTotal: safe, unitsDrawn: clampDrawn(settings.unitsDrawn, safe) });
  }

  function resetDraw() {
    drawTimers.current.forEach((id) => window.clearTimeout(id));
    drawTimers.current = [];
    setDrawResult([]);
    setRevealed(0);
    setDrawing(false);
  }

  function draw() {
    if (drawing || units.length === 0) return;

    resetDraw();

    const picked = drawBalls(units, drawn).map((unit) => unit.number);
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true;

    setDrawResult(units.filter((unit) => picked.includes(unit.number)).sort(
      (a, b) => picked.indexOf(a.number) - picked.indexOf(b.number),
    ));

    if (reducedMotion) {
      setRevealed(picked.length);
      return;
    }

    setDrawing(true);
    picked.forEach((_, index) => {
      drawTimers.current.push(window.setTimeout(() => setRevealed(index + 1), 500 + 550 * index));
    });
    drawTimers.current.push(window.setTimeout(() => setDrawing(false), 500 + 550 * picked.length));
  }

  function startRehearsal(target: RehearsalState["target"]) {
    audio.current = openAudio(audio.current);

    const next: RehearsalState = {
      target,
      minutes,
      startedAt: Date.now(),
      pausedAt: null,
      pausedMs: 0,
    };

    fired.current = new Set();
    setEndedEarly(false);
    setRecorded(false);
    setRehearsal(next);
    setNow(Date.now());
    saveRehearsal(next);
  }

  function togglePause() {
    if (!rehearsal) return;

    const current = Date.now();
    const next: RehearsalState = rehearsal.pausedAt
      ? { ...rehearsal, pausedAt: null, pausedMs: rehearsal.pausedMs + (current - rehearsal.pausedAt) }
      : { ...rehearsal, pausedAt: current };

    setRehearsal(next);
    setNow(current);
    saveRehearsal(next);
  }

  function finishEarly() {
    if (!rehearsal || !window.confirm("¿Terminar el ensayo ahora? La cuenta atrás se para.")) return;

    const current = Date.now();
    // Frozen where it was, so the time done does not keep growing.
    const next: RehearsalState = rehearsal.pausedAt ? rehearsal : { ...rehearsal, pausedAt: current };

    setRehearsal(next);
    setNow(current);
    setEndedEarly(true);
    saveRehearsal(null);
  }

  function leaveRehearsal() {
    setRehearsal(null);
    setEndedEarly(false);
    setRecorded(false);
    saveRehearsal(null);
  }

  async function recordRehearsal() {
    if (!rehearsal) return;

    setRecording(true);

    if (rehearsal.target === "defense") {
      await persistSettings(changeSettings({ defenseRehearsals: settings.defenseRehearsals + 1 }, false));
    } else {
      const unit = units.find((item) => item.number === rehearsal.target);

      if (unit) {
        const next: DidacticUnit = {
          ...unit,
          rehearsalCount: unit.rehearsalCount + 1,
          lastRehearsedOn: todayKey,
          status: unit.status === "todo" ? "doing" : unit.status,
        };

        setUnits(units.map((item) => (item.number === unit.number ? next : item)));
        await persistUnit(next);
      }
    }

    setRecording(false);
    setRecorded(true);
    saveRehearsal(null);
  }

  if (rehearsal) {
    const unit = rehearsal.target === "defense" ? null : units.find((item) => item.number === rehearsal.target);
    const title = rehearsal.target === "defense" ? "Defensa de la programación" : unit ? unitName(unit) : `Unidad ${rehearsal.target}`;
    const totalMs = rehearsal.minutes * 60000;
    const doneMinutes = Math.round((totalMs - remaining) / 60000);
    const percent = Math.min(100, Math.max(0, ((totalMs - remaining) / totalMs) * 100));

    return (
      <div
        aria-label="Ensayo en curso"
        className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-boli text-white"
        role="region"
      >
        <p className="px-4 pt-[max(1rem,env(safe-area-inset-top))] text-sm font-bold tracking-wide text-white/80 uppercase sm:px-8">
          Ensayo · Parte B
        </p>

        <div className="flex flex-1 flex-col items-center justify-center px-4 py-8 text-center">
          {finished ? (
            <div className="w-full max-w-md">
              <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white text-boli shadow-[inset_0_-5px_0_var(--color-slate-200)]">
                <Icon name="check" size={44} strokeWidth={3} />
              </span>
              <h1 className="font-display mt-6 text-4xl font-extrabold sm:text-5xl">
                {endedEarly ? "Ensayo terminado" : "¡Tiempo!"}
              </h1>
              <p className="mt-3 text-lg text-white/85">
                {endedEarly
                  ? `Lo has dejado a los ${doneMinutes} minutos.`
                  : `Se han cumplido los ${rehearsal.minutes} minutos.`}
              </p>
              <p className="mt-1 text-base text-white/75">{title}</p>

              {recorded ? (
                <div className="mt-8 grid gap-3">
                  <p className="rounded-2xl bg-white/15 px-4 py-3 font-bold">
                    {saveError ? saveError : "Ensayo apuntado."}
                  </p>
                  <Button onClick={leaveRehearsal} size="lg" variant="light">
                    Volver a la Parte B
                  </Button>
                </div>
              ) : (
                <div className="mt-8 grid gap-3">
                  <Button disabled={recording} onClick={() => void recordRehearsal()} size="lg" variant="light">
                    {recording ? "Apuntando…" : "Apuntar el ensayo"}
                  </Button>
                  <Button disabled={recording} onClick={leaveRehearsal} size="lg" variant="glass">
                    Salir sin apuntarlo
                  </Button>
                </div>
              )}
            </div>
          ) : (
            <>
              <p className="font-display max-w-2xl text-2xl font-extrabold sm:text-3xl">{title}</p>
              <p
                className={[
                  "font-display mt-2 text-[22vw] leading-none font-extrabold tabular-nums sm:text-[9rem]",
                  warning ? "text-subrayador" : "",
                  paused ? "opacity-60" : "",
                ].join(" ")}
                role="timer"
              >
                {formatCountdown(remaining)}
              </p>
              <div className="mt-6 h-3 w-full max-w-md overflow-hidden rounded-full bg-white/20">
                <div
                  className={["h-full rounded-full", warning ? "bg-subrayador" : "bg-white"].join(" ")}
                  style={{ width: `${percent}%` }}
                />
              </div>
              <p className="mt-5 max-w-md text-base text-white/85">
                {paused
                  ? "En pausa. El tiempo no corre."
                  : rehearsal.target === "defense"
                    ? "Defiéndela en voz alta, como ante el tribunal."
                    : "Exponla en voz alta, de pie si puedes, como ante el tribunal."}
              </p>
              {warning && !paused ? (
                <p
                  className="animate-rise mt-6 rounded-2xl bg-subrayador px-5 py-3 font-display text-xl font-extrabold text-slate-900 shadow-[0_4px_0_var(--color-subrayador-edge)]"
                  role="alert"
                >
                  Quedan menos de 5 minutos: ve cerrando.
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

  const shownDraw = drawResult.slice(0, revealed);
  const drawDone = drawResult.length > 0 && revealed >= drawResult.length && !drawing;

  return (
    <div className="space-y-6">
      {saveError ? (
        <p className="rounded-xl bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-700" role="alert">
          {saveError}
        </p>
      ) : null}

      <Card>
        <h2 className="text-xl font-extrabold text-slate-950">Cómo es la segunda prueba</h2>
        <ul className="mt-3 space-y-1.5 text-sm leading-6 text-slate-600">
          <li>
            <strong className="text-slate-900">Programación didáctica:</strong> la entregas impresa (
            {settings.programmingMaxPages} páginas como máximo, con anexos) y la defiendes ante el
            tribunal en media hora.
          </li>
          <li>
            <strong className="text-slate-900">Unidad didáctica:</strong> de tus {units.length}{" "}
            {units.length === 1 ? "unidad sale" : "unidades salen"} {drawn === 1 ? "1 bola" : `${drawn} bolas`},
            eliges una y la expones en media hora.
          </li>
        </ul>
        <p className="mt-3 text-xs leading-5 text-slate-500">
          Así es en Castilla-La Mancha. Si en tu convocatoria cambian las páginas, las unidades o las
          bolas, cámbialos aquí abajo. Solo se llega a esta prueba aprobando la primera.
        </p>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.2fr]">
        {/* The programme */}
        <Card className="min-w-0">
          <h2 className="text-xl font-extrabold text-slate-950">Tu programación</h2>
          <div className="mt-4">
            <StatusButtons
              label="Cómo llevas la programación"
              labels={programmingStatusLabels}
              onChange={(status) => changeSettings({ programmingStatus: status })}
              value={settings.programmingStatus}
            />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <label className="grid grid-cols-1 gap-2 text-sm font-semibold text-slate-700">
              Páginas escritas
              <input
                className={fieldClasses}
                inputMode="numeric"
                max={500}
                min={0}
                onBlur={() => void persistSettings(settings)}
                onChange={(event) =>
                  changeSettings(
                    {
                      programmingPages:
                        event.target.value === ""
                          ? null
                          : Math.min(500, Math.max(0, Math.round(Number(event.target.value) || 0))),
                    },
                    false,
                  )
                }
                type="number"
                value={settings.programmingPages ?? ""}
              />
            </label>
            <label className="grid grid-cols-1 gap-2 text-sm font-semibold text-slate-700">
              Máximo
              <input
                className={fieldClasses}
                inputMode="numeric"
                max={500}
                min={1}
                onBlur={() => void persistSettings(settings)}
                onChange={(event) =>
                  changeSettings(
                    { programmingMaxPages: Math.min(500, Math.max(1, Math.round(Number(event.target.value) || 1))) },
                    false,
                  )
                }
                type="number"
                value={settings.programmingMaxPages}
              />
            </label>
          </div>
          {settings.programmingPages !== null ? (
            <>
              <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-100">
                <div
                  className={["h-full rounded-full", pagesOver ? "bg-rojo" : "bg-boli"].join(" ")}
                  style={{
                    width: `${Math.min(100, (settings.programmingPages / settings.programmingMaxPages) * 100)}%`,
                  }}
                />
              </div>
              <p className={["mt-1.5 text-sm font-semibold", pagesOver ? "text-rojo-edge" : "text-slate-500"].join(" ")}>
                {pagesOver
                  ? `Te pasas ${settings.programmingPages - settings.programmingMaxPages} páginas del máximo.`
                  : `${settings.programmingPages} de ${settings.programmingMaxPages} páginas.`}
              </p>
            </>
          ) : null}

          <label className="mt-5 grid grid-cols-1 gap-2 text-sm font-semibold text-slate-700">
            Fecha de entrega (si la sabes)
            <input
              className={fieldClasses}
              onChange={(event) => changeSettings({ deliveryDate: event.target.value || null })}
              type="date"
              value={settings.deliveryDate ?? ""}
            />
          </label>
          {settings.deliveryDate && daysToDelivery !== null ? (
            <p className="mt-1.5 text-sm font-semibold text-slate-500">
              {daysToDelivery > 1
                ? `Faltan ${daysToDelivery} días (${formatDate(settings.deliveryDate)}).`
                : daysToDelivery === 1
                  ? "Es mañana."
                  : daysToDelivery === 0
                    ? "Es hoy."
                    : `Fue el ${formatDate(settings.deliveryDate)}.`}
            </p>
          ) : null}

          <label className="mt-5 grid grid-cols-1 gap-2 text-sm font-semibold text-slate-700">
            Notas
            <textarea
              className={`${fieldClasses} h-auto min-h-24 py-3`}
              maxLength={PART_B_NOTES_MAX}
              onBlur={() => void persistSettings(settings)}
              onChange={(event) => changeSettings({ notes: event.target.value }, false)}
              placeholder="Lo que te falta, lo que te ha dicho tu preparador…"
              value={settings.notes}
            />
          </label>

          <div className="mt-6 border-t-2 border-slate-100 pt-5">
            <h3 className="text-base font-extrabold text-slate-950">Ensayar la defensa</h3>
            <p className="mt-1 text-sm text-slate-600">
              {settings.defenseRehearsals === 0
                ? "Todavía no la has ensayado con reloj."
                : settings.defenseRehearsals === 1
                  ? "La has ensayado 1 vez."
                  : `La has ensayado ${settings.defenseRehearsals} veces.`}
            </p>
            <Button className="mt-3" onClick={() => startRehearsal("defense")} variant="secondary">
              <Icon name="clock" size={18} />
              Ensayar la defensa ({minutes} min)
            </Button>
          </div>
        </Card>

        {/* The draw of the units */}
        <Card className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-extrabold text-slate-950">El sorteo de la unidad</h2>
            <Stepper
              disabled={drawing}
              label="Bolas que salen"
              max={Math.min(10, units.length)}
              min={1}
              onChange={(value) => {
                resetDraw();
                changeSettings({ unitsDrawn: clampDrawn(value, units.length) });
              }}
              text={drawn === 1 ? "Sale 1 bola" : `Salen ${drawn} bolas`}
              value={drawn}
            />
          </div>

          <p className="mt-4 font-display text-5xl font-extrabold text-violet-700 tabular-nums">
            {formatChance(chance)}
          </p>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            de que salga al menos una unidad que tienes lista. Tienes {summary.ready} de {units.length}{" "}
            {summary.ready === 1 ? "lista" : "listas"}.
          </p>

          <div className="mt-5">
            <Button disabled={drawing} onClick={draw} size="lg">
              {drawing ? "Sacando bolas..." : drawResult.length > 0 ? "Otra vez" : "Sacar las bolas"}
            </Button>
          </div>

          <ul aria-label="Unidades que han salido" className="mt-5 grid min-h-[4rem] grid-cols-1 gap-2">
            {shownDraw.map((unit) => (
              <li className="flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-2.5" key={unit.number}>
                <Ball className="animate-drop" number={unit.number} size="lg" state={ballByStatus[unit.status]} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15px] font-bold text-slate-950">
                    {unit.title.trim() || `Unidad ${unit.number}`}
                  </span>
                  <span className="block text-xs font-semibold text-slate-500">
                    {unitStatusLabels[unit.status]}
                    {unit.rehearsalCount > 0
                      ? ` · ${unit.rehearsalCount === 1 ? "1 ensayo" : `${unit.rehearsalCount} ensayos`}`
                      : " · sin ensayar"}
                  </span>
                </span>
                {drawDone ? (
                  <Button onClick={() => startRehearsal(unit.number)} size="sm" variant="secondary">
                    Ensayar
                  </Button>
                ) : null}
              </li>
            ))}
          </ul>
          {drawDone ? (
            <p aria-live="polite" className="mt-3 text-sm font-semibold text-slate-600">
              {drawResult.some((unit) => unit.status === "done")
                ? "Ha salido al menos una que tienes lista. Elige y ensáyala."
                : "Esta vez no ha salido ninguna de las que tienes listas: buen momento para ensayar una de estas."}
            </p>
          ) : null}

          <label className="mt-5 flex flex-wrap items-center gap-2 border-t-2 border-slate-100 pt-4 text-sm font-semibold text-slate-700">
            Duración del ensayo
            <select
              className="h-10 rounded-xl border-2 border-slate-200 bg-white px-2.5 text-sm font-bold text-slate-900"
              onChange={(event) => setMinutes(Number(event.target.value))}
              value={minutes}
            >
              {REHEARSAL_MINUTES.map((option) => (
                <option key={option} value={option}>
                  {option} minutos
                </option>
              ))}
            </select>
            {preview && speed > 1 ? (
              <span className="text-xs font-semibold text-slate-500">Muestra: el reloj va {speed} veces más rápido.</span>
            ) : null}
          </label>
        </Card>
      </div>

      {/* The units */}
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-slate-950">Tus unidades didácticas</h2>
            <p className="mt-1 text-sm text-slate-600">
              {summary.ready} {summary.ready === 1 ? "lista" : "listas"}, {summary.doing} en marcha ·{" "}
              {summary.rehearsals === 1 ? "1 ensayo" : `${summary.rehearsals} ensayos`} en total
            </p>
          </div>
          <Stepper
            label="Cuántas unidades llevas"
            max={MAX_UNITS_TOTAL}
            min={MIN_UNITS_TOTAL}
            onChange={changeTotal}
            text={units.length === 1 ? "1 unidad" : `${units.length} unidades`}
            value={units.length}
          />
        </div>

        <ul className="mt-5 grid grid-cols-1 gap-3">
          {units.map((unit) => (
            <li
              className="grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2.5 rounded-2xl border-2 border-slate-100 p-3"
              key={unit.number}
            >
              <Ball number={unit.number} state={ballByStatus[unit.status]} />
              <input
                aria-label={`Título de la unidad ${unit.number}`}
                className={`${fieldClasses} h-11 min-w-0`}
                maxLength={UNIT_TITLE_MAX}
                onBlur={() => void persistUnit(unit)}
                onChange={(event) => changeUnit(unit.number, { title: event.target.value }, false)}
                placeholder={`Título de la unidad ${unit.number}`}
                value={unit.title}
              />
              <div className="col-span-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                <StatusButtons
                  label={`Cómo llevas la unidad ${unit.number}`}
                  labels={unitStatusLabels}
                  onChange={(status) => changeUnit(unit.number, { status })}
                  value={unit.status}
                />
                <span className="flex items-center gap-3">
                <span className="text-xs font-semibold whitespace-nowrap text-slate-500">
                  {unit.rehearsalCount === 0
                    ? "Sin ensayar"
                    : `${unit.rehearsalCount === 1 ? "1 ensayo" : `${unit.rehearsalCount} ensayos`}${
                        unit.lastRehearsedOn ? ` · ${formatDate(unit.lastRehearsedOn)}` : ""
                      }`}
                </span>
                <Button onClick={() => startRehearsal(unit.number)} size="sm" variant="secondary">
                  Ensayar
                </Button>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
