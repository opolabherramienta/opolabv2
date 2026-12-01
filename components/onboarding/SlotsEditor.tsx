"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { formatMinutes } from "@/lib/study/today";
import {
  MAX_SLOTS_PER_DAY,
  MIN_SLOT_MINUTES,
  WEEK_DAYS,
  clockFromMinutes,
  dayMinutes,
  daysWithSlots,
  minutesFromClock,
  weekDayLabels,
  weekMinutes,
  type DaySlot,
  type WeekDay,
  type WeekSlots,
} from "@/lib/study/slots";

type SlotsEditorProps = {
  initialSlots: WeekSlots;
  /** Name of the hidden field the form sends, as JSON. */
  name: string;
};

const timeClasses =
  "h-11 w-full min-w-0 rounded-xl border-2 border-slate-200 bg-white px-2.5 text-base text-slate-950 tabular-nums outline-none transition-colors hover:border-slate-300 focus:border-violet-500 focus:ring-4 focus:ring-violet-100";

/** A slot the plan cannot use: no times, upside down or too short. */
function slotProblem(slot: DaySlot) {
  const start = minutesFromClock(slot.start);
  const end = minutesFromClock(slot.end);

  if (start === null || end === null) return "Pon la hora de inicio y la de fin.";
  if (end <= start) return "La hora de fin tiene que ser posterior a la de inicio.";
  if (end - start < MIN_SLOT_MINUTES) return "Una franja dura al menos un cuarto de hora.";

  return "";
}

/** The next slot to offer in a day: after the last one, or the afternoon. */
function nextSlot(slots: DaySlot[]): DaySlot {
  const lastEnd = slots.reduce(
    (latest, slot) => Math.max(latest, minutesFromClock(slot.end) ?? 0),
    0,
  );
  const start = slots.length === 0 ? 16 * 60 : Math.min(22 * 60, lastEnd + 60);

  return { start: clockFromMinutes(start), end: clockFromMinutes(Math.min(24 * 60 - 15, start + 120)) };
}

// Study slots by day of the week: "de 16:00 a 19:00", and as many as you
// have in a day. They tell the plan when you study and for how long.
export function SlotsEditor({ initialSlots, name }: SlotsEditorProps) {
  const [slots, setSlots] = useState<WeekSlots>(initialSlots);
  const totalMinutes = weekMinutes(slots);
  const studyDays = daysWithSlots(slots).length;

  function setDay(day: WeekDay, next: DaySlot[]) {
    setSlots((current) => {
      const updated = { ...current };

      if (next.length === 0) {
        delete updated[day];
      } else {
        updated[day] = next;
      }

      return updated;
    });
  }

  return (
    <fieldset className="grid grid-cols-1 gap-3">
      <legend className="text-sm font-semibold text-slate-700">
        Tus franjas de estudio
      </legend>
      <p className="text-sm leading-6 text-slate-600">
        Di a qué horas estudias cada día. Puedes poner varias en el mismo día
        (de 13:00 a 14:00 y de 16:00 a 19:00). El plan pone cada sesión dentro
        de una franja.
      </p>
      <input name={name} type="hidden" value={JSON.stringify(slots)} />

      <ul className="grid grid-cols-1 gap-2">
        {WEEK_DAYS.map((day) => {
          const daySlots = slots[day] ?? [];
          const minutes = dayMinutes(daySlots);

          return (
            <li
              className="rounded-xl border-2 border-slate-200 bg-white px-3 py-2.5 sm:px-4"
              key={day}
            >
              <div className="flex min-h-9 items-center justify-between gap-3">
                <p className="text-sm font-bold text-slate-900">
                  {weekDayLabels[day]}
                  <span className="ml-2 font-medium text-slate-500">
                    {daySlots.length === 0
                      ? "No estudio"
                      : minutes > 0
                        ? formatMinutes(minutes)
                        : ""}
                  </span>
                </p>
                {daySlots.length < MAX_SLOTS_PER_DAY ? (
                  <button
                    aria-label={`Añadir franja el ${weekDayLabels[day].toLowerCase()}`}
                    className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg px-2.5 text-sm font-bold text-violet-700 transition-colors hover:bg-violet-50"
                    onClick={() => setDay(day, [...daySlots, nextSlot(daySlots)])}
                    type="button"
                  >
                    <Icon name="plus" size={16} />
                    Añadir franja
                  </button>
                ) : null}
              </div>

              {daySlots.length > 0 ? (
                <ul className="mt-2 grid grid-cols-1 gap-2">
                  {daySlots.map((slot, index) => {
                    const problem = slotProblem(slot);
                    const label = `${weekDayLabels[day]}, franja ${index + 1}`;
                    const change = (patch: Partial<DaySlot>) =>
                      setDay(
                        day,
                        daySlots.map((item, position) =>
                          position === index ? { ...item, ...patch } : item,
                        ),
                      );

                    return (
                      <li key={index}>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-slate-500">De</span>
                          <input
                            aria-label={`${label}: hora de inicio`}
                            className={timeClasses}
                            onChange={(event) => change({ start: event.target.value })}
                            step={300}
                            type="time"
                            value={slot.start}
                          />
                          <span className="text-sm text-slate-500">a</span>
                          <input
                            aria-label={`${label}: hora de fin`}
                            className={timeClasses}
                            onChange={(event) => change({ end: event.target.value })}
                            step={300}
                            type="time"
                            value={slot.end}
                          />
                          <button
                            aria-label={`Quitar ${label.toLowerCase()}`}
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-red-50 hover:text-red-700"
                            onClick={() =>
                              setDay(
                                day,
                                daySlots.filter((_, position) => position !== index),
                              )
                            }
                            type="button"
                          >
                            <Icon name="trash" size={18} />
                          </button>
                        </div>
                        {problem ? (
                          <p className="mt-1 text-sm font-medium text-red-700" role="alert">
                            {problem}
                          </p>
                        ) : null}
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </li>
          );
        })}
      </ul>

      <p aria-live="polite" className="text-sm font-semibold text-slate-700">
        {totalMinutes > 0
          ? `En total, ${formatMinutes(totalMinutes)} a la semana en ${studyDays === 1 ? "1 día" : `${studyDays} días`}.`
          : "Añade al menos una franja para poder hacerte el plan."}
      </p>
    </fieldset>
  );
}
