import type { DayCount } from "@/lib/admin/panel";

const shortDate = new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "short", timeZone: "UTC" });

function label(day: string) {
  return shortDate.format(new Date(`${day}T00:00:00Z`));
}

type DayBarsProps = {
  series: DayCount[];
  /** What is being counted, in plural: "visitas", "altas". */
  unit: string;
  tone?: "violet" | "green";
};

// One bar per day, oldest on the left. Plain boxes: no chart library.
export function DayBars({ series, unit, tone = "violet" }: DayBarsProps) {
  const max = Math.max(1, ...series.map((entry) => entry.count));
  const total = series.reduce((sum, entry) => sum + entry.count, 0);
  const color = tone === "green" ? "bg-aprobado" : "bg-violet-500";

  return (
    <figure className="m-0">
      <figcaption className="sr-only">
        {`${total} ${unit} en los últimos ${series.length} días. El día con más tuvo ${max}.`}
      </figcaption>
      <div aria-hidden className="flex h-24 items-end gap-[3px]">
        {series.map((entry) => (
          <div
            className="flex h-full min-w-0 flex-1 items-end rounded-sm bg-slate-100"
            key={entry.day}
            title={`${label(entry.day)}: ${entry.count} ${unit}`}
          >
            {entry.count > 0 ? (
              <div
                className={`w-full rounded-sm ${color}`}
                style={{ height: `${Math.max(6, Math.round((entry.count / max) * 100))}%` }}
              />
            ) : null}
          </div>
        ))}
      </div>
      <div aria-hidden className="mt-1.5 flex justify-between text-xs font-medium text-slate-500">
        <span>{label(series[0].day)}</span>
        <span>{`Máximo en un día: ${max}`}</span>
        <span>hoy</span>
      </div>
    </figure>
  );
}
