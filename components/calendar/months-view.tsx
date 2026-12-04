"use client";

import { useState } from "react";
import { getSessionKind, toDateKey, daysBetween, type SessionKind } from "@/lib/study/sessions";
import { kindDotClasses, kindLegend, kindOrder } from "./kinds";

export type MonthsViewSession = {
  id: string;
  title: string;
  taskDate: string;
  taskType: string;
  status: string;
};

type MonthsViewProps = {
  sessions: MonthsViewSession[];
  firstMonth: Date;
  count: number;
  todayKey: string;
  examDateKey: string | null;
  notes: Record<string, string>;
  /** False while the table for the notes does not exist yet. */
  notesAvailable: boolean;
  onSaveNote: (monthKey: string, note: string) => Promise<boolean>;
  onPickDay: (dateKey: string) => void;
};

const weekLetters = ["L", "M", "X", "J", "V", "S", "D"];

export function monthKeyOf(date: Date) {
  return toDateKey(new Date(date.getFullYear(), date.getMonth(), 1));
}

function monthName(date: Date) {
  const text = new Intl.DateTimeFormat("es-ES", { month: "long", year: "numeric" }).format(date);

  return text.charAt(0).toUpperCase() + text.slice(1);
}

function MonthNote({
  monthKey,
  initial,
  onSave,
}: {
  monthKey: string;
  initial: string;
  onSave: (monthKey: string, note: string) => Promise<boolean>;
}) {
  const [value, setValue] = useState(initial);
  const [saved, setSaved] = useState(initial);
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");

  async function save() {
    const next = value.trim();

    if (next === saved.trim()) return;

    setStatus("saving");
    const ok = await onSave(monthKey, next);
    setStatus(ok ? "saved" : "error");
    if (ok) setSaved(next);
  }

  return (
    <label className="mt-3 grid gap-1 text-xs font-bold text-slate-600">
      Notas del mes
      <textarea
        className="min-h-16 w-full resize-y rounded-xl border-2 border-slate-200 bg-white px-2.5 py-2 text-sm font-normal text-slate-900 focus:border-violet-400"
        maxLength={1000}
        onBlur={() => void save()}
        onChange={(event) => {
          setValue(event.target.value);
          setStatus("idle");
        }}
        placeholder="Objetivos, fechas, lo que quieras tener presente"
        value={value}
      />
      <span aria-live="polite" className="h-4 font-semibold text-slate-400">
        {status === "saving"
          ? "Guardando…"
          : status === "saved"
            ? "Guardado"
            : status === "error"
              ? "No se pudo guardar. Inténtalo otra vez."
              : ""}
      </span>
    </label>
  );
}

/** A long view: several months at a glance, the exam day and a note per month. */
export function MonthsView({
  count,
  examDateKey,
  firstMonth,
  notes,
  notesAvailable,
  onPickDay,
  onSaveNote,
  sessions,
  todayKey,
}: MonthsViewProps) {
  const kindsByDay = new Map<string, Set<SessionKind>>();

  for (const session of sessions) {
    if (session.status === "cancelled") continue;
    const key = session.taskDate.slice(0, 10);
    const kinds = kindsByDay.get(key) ?? new Set<SessionKind>();
    kinds.add(getSessionKind(session.taskType, session.title));
    kindsByDay.set(key, kinds);
  }

  const months = Array.from(
    { length: count },
    (_, index) => new Date(firstMonth.getFullYear(), firstMonth.getMonth() + index, 1),
  );
  const daysLeft = examDateKey ? daysBetween(todayKey, examDateKey) : null;

  return (
    <div>
      <p className="mt-3 rounded-xl bg-violet-50 px-3 py-2 text-center text-sm font-bold text-violet-800">
        {daysLeft === null
          ? "Pon la fecha del examen en Ajustes para ver los días que quedan."
          : daysLeft > 0
            ? `Quedan ${daysLeft === 1 ? "1 día" : `${daysLeft} días`} para el examen`
            : daysLeft === 0
              ? "¡Hoy es el examen!"
              : "El examen ya pasó. Cambia la fecha en Ajustes si hay otro."}
      </p>

      {!notesAvailable ? (
        <p className="mt-2 text-center text-xs text-slate-500">
          Las notas por mes llegan muy pronto: todavía no se pueden guardar.
        </p>
      ) : null}

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {months.map((month) => {
          const year = month.getFullYear();
          const monthIndex = month.getMonth();
          const lead = (new Date(year, monthIndex, 1).getDay() + 6) % 7;
          const length = new Date(year, monthIndex + 1, 0).getDate();
          const monthKey = monthKeyOf(month);

          return (
            <section className="rounded-2xl border-2 border-slate-100 p-3" key={monthKey}>
              <h3 className="text-base font-extrabold text-slate-950">{monthName(month)}</h3>
              <div className="mt-2 grid grid-cols-7 gap-0.5 text-center text-[11px] font-bold text-slate-400">
                {weekLetters.map((letter, index) => (
                  <span aria-hidden key={`${letter}-${index}`}>
                    {letter}
                  </span>
                ))}
              </div>
              <div className="mt-0.5 grid grid-cols-7 gap-0.5">
                {Array.from({ length: lead }, (_, index) => (
                  <span key={`lead-${index}`} />
                ))}
                {Array.from({ length }, (_, index) => {
                  const key = toDateKey(new Date(year, monthIndex, index + 1));
                  const kinds = kindsByDay.get(key);
                  const isExam = key === examDateKey;
                  const isToday = key === todayKey;
                  const isPast = key < todayKey;
                  const dots = kinds ? kindOrder.filter((kind) => kinds.has(kind)) : [];

                  return (
                    <button
                      aria-label={`${index + 1} de ${monthName(month).toLowerCase()}${isExam ? ", día del examen" : ""}${
                        dots.length > 0 ? `, ${dots.length === 1 ? "1 tipo de sesión" : `${dots.length} tipos de sesión`}` : ""
                      }`}
                      className={[
                        "flex h-10 min-w-0 flex-col items-center justify-start rounded-lg pt-0.5 transition-colors hover:bg-slate-100",
                        isExam ? "bg-rojo/10 ring-2 ring-rojo" : "",
                        isPast && !isToday ? "opacity-55" : "",
                      ].join(" ")}
                      key={key}
                      onClick={() => onPickDay(key)}
                      type="button"
                    >
                      <span
                        className={[
                          "flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold tabular-nums",
                          isToday ? "bg-boli text-white" : isExam ? "text-rojo-edge" : "text-slate-700",
                        ].join(" ")}
                      >
                        {index + 1}
                      </span>
                      <span className="mt-0.5 flex h-1.5 gap-px">
                        {dots.map((kind) => (
                          <span className={["h-1.5 w-1.5 rounded-full", kindDotClasses[kind]].join(" ")} key={kind} />
                        ))}
                      </span>
                    </button>
                  );
                })}
              </div>
              {notesAvailable ? (
                <MonthNote initial={notes[monthKey] ?? ""} key={monthKey} monthKey={monthKey} onSave={onSaveNote} />
              ) : null}
            </section>
          );
        })}
      </div>

      <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 border-t-2 border-slate-100 pt-3 text-xs font-medium text-slate-500">
        {kindLegend.map((item) => (
          <li className="flex items-center gap-1.5" key={item.kind}>
            <span className={["h-2 w-2 rounded-full", kindDotClasses[item.kind]].join(" ")} />
            {item.label}
          </li>
        ))}
        <li className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm ring-2 ring-rojo" />
          Examen
        </li>
      </ul>
    </div>
  );
}
