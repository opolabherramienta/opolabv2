import { Icon } from "@/components/ui/Icon";
import type { Medal } from "@/lib/study/medals";

export type RewardsSummary = {
  /** False while the SQL of the daily reward has not been run. */
  available: boolean;
  streak: number;
  bestStreak: number;
  freeDays: number;
  daysToFreeDay: number | null;
  xpTotal: number;
};

function daysText(count: number) {
  return count === 1 ? "1 día" : `${count} días`;
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-2xl bg-white/70 px-3.5 py-3">
      <dd className="font-display text-2xl leading-tight font-extrabold text-slate-950 tabular-nums">
        {value}
      </dd>
      <dt className="text-sm font-medium text-slate-600">{label}</dt>
    </div>
  );
}

export function RewardsSection({ medals, rewards }: { medals: Medal[]; rewards: RewardsSummary }) {
  const earned = medals.filter((medal) => medal.earned).length;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
      <section className="rounded-[1.375rem] border-2 border-b-[5px] border-subrayador-edge/50 bg-amber-50 p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-subrayador text-slate-900 shadow-[inset_0_-3px_0_var(--color-subrayador-edge)]">
            <Icon name="star" />
          </span>
          <h2 className="text-xl font-extrabold text-slate-950">Premio por entrar</h2>
        </div>
        {rewards.available ? (
          <>
            <p className="mt-3 text-sm leading-6 text-slate-700">
              Cada día que abres OpoLab ganas 5 XP; desde 7 días seguidos, 10. Cada 7 días seguidos
              guardas un día libre (hasta 2) que salva tu racha si un día no entras.
            </p>
            <dl className="mt-4 grid grid-cols-2 gap-2.5">
              <Stat label="Días seguidos" value={rewards.streak} />
              <Stat label="Tu mejor racha" value={rewards.bestStreak} />
              <Stat label="Días libres" value={rewards.freeDays} />
              <Stat label="XP ganada" value={rewards.xpTotal} />
            </dl>
            <p className="mt-3 text-sm font-semibold text-slate-700">
              {rewards.daysToFreeDay === null
                ? "Tienes los 2 días libres guardados."
                : `Te faltan ${daysText(rewards.daysToFreeDay)} seguidos para el próximo día libre.`}
            </p>
          </>
        ) : (
          <p className="mt-3 text-sm leading-6 text-slate-700">
            Muy pronto: cada día que abras OpoLab sumarás experiencia y días libres para tu racha.
          </p>
        )}
      </section>

      <section className="edge p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
          <h2 className="text-xl font-extrabold text-slate-950">Medallas</h2>
          <p className="text-sm font-semibold text-slate-500 tabular-nums">
            {earned} de {medals.length}
          </p>
        </div>
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
          {medals.map((medal) => (
            <li
              className={[
                "flex flex-col items-center rounded-2xl border-2 px-2 py-3.5 text-center",
                medal.earned ? "border-subrayador-edge/60 bg-amber-50" : "border-slate-100 bg-slate-50",
              ].join(" ")}
              key={medal.id}
            >
              <span
                className={[
                  "flex h-14 w-14 items-center justify-center rounded-full",
                  medal.earned
                    ? "bg-subrayador text-slate-900 shadow-[inset_0_-4px_0_var(--color-subrayador-edge)]"
                    : "bg-slate-200 text-slate-400",
                ].join(" ")}
              >
                <Icon name={medal.icon} size={26} />
              </span>
              <p
                className={[
                  "mt-2 text-sm leading-tight font-extrabold",
                  medal.earned ? "text-slate-950" : "text-slate-500",
                ].join(" ")}
              >
                {medal.name}
              </p>
              <p className="mt-1 text-xs leading-snug text-slate-500">{medal.description}</p>
              {medal.earned ? (
                <p className="mt-1.5 text-xs font-bold text-aprobado-edge">Conseguida</p>
              ) : (
                <p className="mt-1.5 text-xs font-bold text-slate-500 tabular-nums">
                  {medal.current} de {medal.target}
                </p>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
