import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import type { PrintRange, PrintView } from "@/lib/study/print-range";
import { addDays, dateFromKey, daysBetween, getSessionKind, sessionKindLabels } from "@/lib/study/sessions";
import { kindBorderClasses, kindDotClasses, kindLegend } from "./kinds";
import { PrintButton } from "./print-controls";

export type PrintSession = {
  id: string;
  title: string;
  taskDate: string;
  taskType: string;
  status: string;
  startTime: string | null;
  estimatedMinutes: number | null;
};

type PrintPageProps = {
  range: PrintRange;
  sessions: PrintSession[];
  notes: Record<string, string>;
  examDateKey: string | null;
  todayKey: string;
  specialtyName: string | null;
  /** This page's path, for the period links. */
  basePath: string;
  calendarHref: string;
};

const weekdayNames = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
const viewLabels: Record<PrintView, string> = { semana: "Semana", mes: "Mes", trimestre: "Trimestre" };

function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function formatDay(key: string, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("es-ES", options).format(dateFromKey(key));
}

function periodTitle(range: PrintRange) {
  if (range.view === "semana") {
    return `Semana del ${formatDay(range.fromKey, { day: "numeric", month: "long" })} al ${formatDay(range.toKey, {
      day: "numeric",
      month: "long",
      year: "numeric",
    })}`;
  }

  const first = capitalize(formatDay(range.months[0], { month: "long", year: "numeric" }));

  if (range.view === "mes") return first;

  const last = formatDay(range.months[range.months.length - 1], { month: "long", year: "numeric" });

  const sameYear = range.months[0].slice(0, 4) === range.months[range.months.length - 1].slice(0, 4);

  return `${capitalize(formatDay(range.months[0], sameYear ? { month: "long" } : { month: "long", year: "numeric" }))} a ${last}`;
}

function SessionLine({ session, compact }: { session: PrintSession; compact: boolean }) {
  const kind = getSessionKind(session.taskType, session.title);
  const isDone = session.status === "completed";

  return (
    <li
      className={[
        "border-l-[3px] pl-1.5 leading-tight break-inside-avoid",
        kindBorderClasses[kind],
        compact ? "text-[9px]" : "text-[11px]",
        isDone ? "text-slate-400 line-through" : "text-slate-900",
      ].join(" ")}
    >
      {session.startTime ? <span className="font-bold tabular-nums">{session.startTime.slice(0, 5)} </span> : null}
      {session.title || sessionKindLabels[kind]}
      {isDone ? " ✓" : ""}
    </li>
  );
}

function groupByDay(sessions: PrintSession[]) {
  const byDay = new Map<string, PrintSession[]>();

  for (const session of sessions) {
    if (session.status === "cancelled") continue;
    const key = session.taskDate.slice(0, 10);
    const list = byDay.get(key) ?? [];
    list.push(session);
    byDay.set(key, list);
  }

  for (const list of byDay.values()) {
    list.sort((a, b) => (a.startTime ?? "99").localeCompare(b.startTime ?? "99"));
  }

  return byDay;
}

function MonthGrid({
  monthKey,
  byDay,
  examDateKey,
  maxLines,
}: {
  monthKey: string;
  byDay: Map<string, PrintSession[]>;
  examDateKey: string | null;
  maxLines: number;
}) {
  const first = dateFromKey(monthKey);
  const lead = (first.getDay() + 6) % 7;
  const length = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  const cells = Math.ceil((lead + length) / 7) * 7;

  return (
    <div className="grid grid-cols-7 border-t border-l border-slate-300">
      {weekdayNames.map((name) => (
        <div className="border-r border-b border-slate-300 bg-violet-50 px-1.5 py-1 text-[10px] font-bold text-slate-700 uppercase" key={name}>
          {name}
        </div>
      ))}
      {Array.from({ length: cells }, (_, index) => {
        const dayNumber = index - lead + 1;
        const inMonth = dayNumber >= 1 && dayNumber <= length;
        const key = inMonth ? addDays(monthKey, dayNumber - 1) : null;
        const list = key ? (byDay.get(key) ?? []) : [];
        const isExam = key !== null && key === examDateKey;

        return (
          <div
            className={[
              "min-h-[2.6cm] border-r border-b border-slate-300 px-1 py-0.5",
              inMonth ? "" : "bg-slate-50",
              isExam ? "bg-red-50" : "",
            ].join(" ")}
            key={index}
          >
            {inMonth ? (
              <>
                <p className={["text-[11px] font-extrabold", isExam ? "text-rojo-edge" : "text-slate-800"].join(" ")}>
                  {dayNumber}
                  {isExam ? " · Examen" : ""}
                </p>
                <ul className="mt-0.5 grid gap-0.5">
                  {list.slice(0, maxLines).map((session) => (
                    <SessionLine compact key={session.id} session={session} />
                  ))}
                  {list.length > maxLines ? (
                    <li className="text-[9px] font-bold text-slate-500">+{list.length - maxLines} más</li>
                  ) : null}
                </ul>
              </>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

/** The printable planning, with its on-screen controls (not printed). */
export function PrintPage({
  basePath,
  calendarHref,
  examDateKey,
  notes,
  range,
  sessions,
  specialtyName,
  todayKey,
}: PrintPageProps) {
  const byDay = groupByDay(
    sessions.filter((session) => {
      const key = session.taskDate.slice(0, 10);
      return key >= range.fromKey && key <= range.toKey;
    }),
  );
  const daysLeft = examDateKey ? daysBetween(todayKey, examDateKey) : null;
  const title = periodTitle(range);
  const href = (view: PrintView, from: string) => `${basePath}?vista=${view}&desde=${from}`;
  const subtitle = [
    specialtyName,
    daysLeft !== null && daysLeft > 0 ? `Faltan ${daysLeft} días para el examen` : null,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className="space-y-6">
      <style>{`@media print { @page { size: A4 landscape; margin: 9mm; } html, body { background: white !important; } * { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }`}</style>

      <section className="edge space-y-4 p-5 sm:p-6 print:hidden">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link className="inline-flex items-center gap-1 text-sm font-bold text-violet-700 hover:underline" href={calendarHref}>
            <Icon name="chevron-left" size={18} />
            Volver al calendario
          </Link>
          <div aria-label="Qué sacar" className="inline-flex rounded-xl border-2 border-slate-200 bg-white p-1" role="group">
            {(Object.keys(viewLabels) as PrintView[]).map((view) => (
              <Link
                aria-current={view === range.view ? "page" : undefined}
                className={[
                  "flex h-10 items-center rounded-lg px-3 text-sm font-bold sm:px-4",
                  view === range.view ? "bg-boli text-white" : "text-slate-600 hover:bg-slate-100",
                ].join(" ")}
                href={href(view, range.fromKey)}
                key={view}
              >
                {viewLabels[view]}
              </Link>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between gap-2">
          <Link
            aria-label="Anterior"
            className="press flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-slate-200 bg-white text-slate-700 [--press-edge:var(--color-slate-200)]"
            href={href(range.view, range.previousKey)}
          >
            <Icon name="chevron-left" />
          </Link>
          <p className="min-w-0 text-center text-lg font-extrabold text-slate-950">{title}</p>
          <Link
            aria-label="Siguiente"
            className="press flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-slate-200 bg-white text-slate-700 [--press-edge:var(--color-slate-200)]"
            href={href(range.view, range.nextKey)}
          >
            <Icon name="chevron-right" />
          </Link>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <PrintButton />
          <p className="max-w-md text-sm text-slate-600">
            Se abre la ventana de imprimir: elige «Guardar como PDF». En el móvil, «Imprimir» y después guardar
            o compartir. Si cambias algo del plan, vuelve a sacarlo.
          </p>
        </div>
      </section>

      <div className="overflow-x-auto print:overflow-visible">
        <article className="min-w-[56rem] rounded-2xl bg-white p-6 text-slate-900 shadow-[0_0_0_2px_var(--color-slate-200)] print:min-w-0 print:rounded-none print:p-0 print:shadow-none">
          <header className="flex items-end justify-between gap-4 border-b-2 border-boli pb-2">
            <div>
              <p className="text-[11px] font-bold tracking-wide text-boli uppercase">Planning · OpoLab</p>
              <h1 className="font-display text-2xl font-extrabold">{title}</h1>
            </div>
            {subtitle ? <p className="text-right text-xs font-semibold text-slate-600">{subtitle}</p> : null}
          </header>

          {range.view === "semana" ? (
            <div className="mt-3 grid grid-cols-7 border-t border-l border-slate-300">
              {Array.from({ length: 7 }, (_, index) => {
                const key = addDays(range.fromKey, index);
                const list = byDay.get(key) ?? [];
                const isExam = key === examDateKey;

                return (
                  <div className={["min-h-[13cm] border-r border-b border-slate-300", isExam ? "bg-red-50" : ""].join(" ")} key={key}>
                    <p className="border-b border-slate-300 bg-violet-50 px-1.5 py-1 text-[11px] font-extrabold text-slate-800">
                      {weekdayNames[index]} {dateFromKey(key).getDate()}
                      {isExam ? " · Examen" : ""}
                    </p>
                    <ul className="grid gap-1.5 p-1.5">
                      {list.length === 0 ? <li className="text-[11px] text-slate-400">Libre</li> : null}
                      {list.map((session) => (
                        <SessionLine compact={false} key={session.id} session={session} />
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          ) : (
            range.months.map((monthKey, index) => (
              <section className={index > 0 ? "mt-6 break-before-page print:mt-0" : "mt-3"} key={monthKey}>
                {range.view === "trimestre" ? (
                  <h2 className={["mb-2 text-lg font-extrabold", index > 0 ? "print:pt-1" : ""].join(" ")}>
                    {capitalize(formatDay(monthKey, { month: "long", year: "numeric" }))}
                  </h2>
                ) : null}
                <MonthGrid byDay={byDay} examDateKey={examDateKey} maxLines={range.view === "mes" ? 5 : 4} monthKey={monthKey} />
                {notes[monthKey] ? (
                  <p className="mt-2 rounded-lg border border-slate-300 px-2 py-1.5 text-[11px] whitespace-pre-line">
                    <span className="font-bold">Notas del mes: </span>
                    {notes[monthKey]}
                  </p>
                ) : null}
              </section>
            ))
          )}

          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[10px] font-medium text-slate-600">
            {kindLegend.map((item) => (
              <li className="flex items-center gap-1" key={item.kind}>
                <span className={["h-2 w-2 rounded-full", kindDotClasses[item.kind]].join(" ")} />
                {item.label}
              </li>
            ))}
            <li>✓ Hecha</li>
          </ul>
        </article>
      </div>
    </div>
  );
}
