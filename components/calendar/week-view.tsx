"use client";

import { Icon } from "@/components/ui/Icon";
import { ProgressBar } from "@/components/ui/Progress";
import { addDays, dateFromKey, getSessionKind, sessionKindLabels } from "@/lib/study/sessions";
import { kindBorderClasses } from "./kinds";

export type WeekViewSession = {
  id: string;
  title: string;
  taskDate: string;
  taskType: string;
  status: string;
  startTime?: string | null;
};

type WeekViewProps = {
  sessions: WeekViewSession[];
  /** Any day of the week to show. */
  dayKey: string;
  todayKey: string;
  selectedDateKey: string;
  onSelectDay: (dateKey: string) => void;
};

export function weekStartOf(dayKey: string) {
  return addDays(dayKey, -((dateFromKey(dayKey).getDay() + 6) % 7));
}

function formatRange(fromKey: string, toKey: string) {
  const from = dateFromKey(fromKey);
  const to = dateFromKey(toKey);
  const sameMonth = from.getMonth() === to.getMonth();
  const day = new Intl.DateTimeFormat("es-ES", { day: "numeric" });
  const dayMonth = new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "short" });

  return sameMonth
    ? `${day.format(from)} – ${dayMonth.format(to)}`
    : `${dayMonth.format(from)} – ${dayMonth.format(to)}`;
}

function weekdayName(dayKey: string) {
  const text = new Intl.DateTimeFormat("es-ES", { weekday: "long" }).format(dateFromKey(dayKey));

  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Week planning: one row per day, with its sessions, and the week's percentage. */
export function WeekView({ dayKey, onSelectDay, selectedDateKey, sessions, todayKey }: WeekViewProps) {
  const fromKey = weekStartOf(dayKey);
  const toKey = addDays(fromKey, 6);
  const days = Array.from({ length: 7 }, (_, index) => addDays(fromKey, index));
  const byDay = new Map<string, WeekViewSession[]>();

  for (const session of sessions) {
    const key = session.taskDate.slice(0, 10);
    if (key < fromKey || key > toKey) continue;
    const list = byDay.get(key) ?? [];
    list.push(session);
    byDay.set(key, list);
  }

  for (const list of byDay.values()) {
    list.sort((a, b) => (a.startTime ?? "99").localeCompare(b.startTime ?? "99"));
  }

  const counted = [...byDay.values()]
    .flat()
    .filter(
      (session) =>
        session.status !== "cancelled" && getSessionKind(session.taskType, session.title) !== "rest",
    );
  const done = counted.filter((session) => session.status === "completed").length;
  const percent = counted.length > 0 ? Math.round((done / counted.length) * 100) : 0;

  return (
    <div>
      <p className="mt-1 text-center text-sm font-semibold text-slate-500">{formatRange(fromKey, toKey)}</p>

      <div className="mt-4">
        <ProgressBar
          detail={counted.length === 0 ? "Sin sesiones" : `${done} de ${counted.length} · ${percent} %`}
          label="Esta semana"
          tone="aprobado"
          value={percent}
        />
      </div>

      <ol className="mt-4 grid grid-cols-1 gap-2">
        {days.map((key) => {
          const list = byDay.get(key) ?? [];
          const isSelected = key === selectedDateKey;
          const isToday = key === todayKey;

          return (
            <li key={key}>
              <button
                aria-pressed={isSelected}
                className={[
                  "flex w-full items-start gap-3 rounded-xl border-2 px-2.5 py-2 text-left transition-colors",
                  isSelected ? "border-violet-500 bg-violet-50" : "border-slate-100 hover:bg-slate-50",
                ].join(" ")}
                onClick={() => onSelectDay(key)}
                type="button"
              >
                <span className="flex w-12 shrink-0 flex-col items-center pt-0.5">
                  <span className="text-xs font-bold text-slate-500 uppercase">
                    {weekdayName(key).slice(0, 3)}
                  </span>
                  <span
                    className={[
                      "mt-0.5 flex h-8 w-8 items-center justify-center rounded-full text-base font-extrabold tabular-nums",
                      isToday
                        ? "bg-boli text-white shadow-[inset_0_-2px_0_var(--color-boli-edge)]"
                        : "text-slate-900",
                    ].join(" ")}
                  >
                    {dateFromKey(key).getDate()}
                  </span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="sr-only">{weekdayName(key)}. </span>
                  {list.length === 0 ? (
                    <span className="block py-2 text-sm text-slate-400">Día libre</span>
                  ) : (
                    <span className="grid grid-cols-[minmax(0,1fr)] gap-1.5">
                      {list.map((session) => {
                        const kind = getSessionKind(session.taskType, session.title);
                        const isDone = session.status === "completed";
                        const isCancelled = session.status === "cancelled";

                        return (
                          <span
                            className={[
                              "flex min-w-0 items-center gap-2 rounded-lg border-l-4 bg-white px-2 py-1.5 text-sm shadow-[0_1px_0_var(--color-slate-200)]",
                              kindBorderClasses[kind],
                              isCancelled ? "opacity-50" : "",
                            ].join(" ")}
                            key={session.id}
                          >
                            {session.startTime ? (
                              <span className="shrink-0 font-bold text-slate-700 tabular-nums">
                                {session.startTime.slice(0, 5)}
                              </span>
                            ) : null}
                            <span
                              className={[
                                "min-w-0 flex-1 truncate font-semibold",
                                isDone ? "text-slate-400 line-through" : "text-slate-900",
                              ].join(" ")}
                            >
                              {session.title || sessionKindLabels[kind]}
                            </span>
                            {isDone ? (
                              <>
                                <Icon className="shrink-0 text-aprobado" name="check" size={18} strokeWidth={3} />
                                <span className="sr-only">Hecha</span>
                              </>
                            ) : null}
                          </span>
                        );
                      })}
                    </span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
