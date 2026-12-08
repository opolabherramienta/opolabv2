import Link from "next/link";
import { Ball, type BallState } from "@/components/ui/Ball";
import { Card } from "@/components/ui/Card";
import {
  CHECKIN_POINTS,
  DAILY_POINTS_CAP,
  type LeaderboardRow,
  type LeaderboardScope,
  type LeaderboardTable,
  type LeaderboardWeek,
} from "@/lib/leaderboard/nickname";
import { XP_BY_KIND } from "@/lib/study/gamification";

type LeaderboardViewProps = {
  table: LeaderboardTable;
  scope: LeaderboardScope;
  week: LeaderboardWeek;
  /** Null when the nickname could not be read. */
  nickname: string | null;
  isVisible: boolean;
  specialtyName: string | null;
  /** False while the SQL of fase F has not been run. */
  available: boolean;
  failed?: boolean;
  /** Where the tabs link to ("/clasificacion", or its preview). */
  basePath: string;
  settingsHref?: string;
};

const podiumStates: BallState[] = ["started", "studied", "mastered"];

function hrefFor(basePath: string, scope: LeaderboardScope, week: LeaderboardWeek) {
  const params = new URLSearchParams();

  if (scope === "all") params.set("ambito", "general");
  if (week === -1) params.set("semana", "pasada");

  const query = params.toString();

  return query ? `${basePath}?${query}` : basePath;
}

function points(value: number) {
  return value === 1 ? "1 punto" : `${value.toLocaleString("es-ES")} puntos`;
}

function days(value: number) {
  return value === 1 ? "1 día" : `${value} días`;
}

function Tabs({
  label,
  options,
}: {
  label: string;
  options: Array<{ href: string; text: string; active: boolean }>;
}) {
  return (
    <nav aria-label={label} className="inline-flex rounded-xl border-2 border-slate-200 bg-white p-1">
      {options.map((option) => (
        <Link
          aria-current={option.active ? "page" : undefined}
          className={[
            "rounded-lg px-3 py-1.5 text-sm font-bold transition-colors",
            option.active ? "bg-boli text-white" : "text-slate-600 hover:bg-violet-50",
          ].join(" ")}
          href={option.href}
          key={option.href}
          scroll={false}
        >
          {option.text}
        </Link>
      ))}
    </nav>
  );
}

function Row({ row, showSpecialty }: { row: LeaderboardRow; showSpecialty: boolean }) {
  return (
    <li
      className={[
        "flex items-center gap-3 rounded-xl px-3 py-2.5",
        row.isMe ? "bg-violet-100 ring-2 ring-violet-300 ring-inset" : "",
      ].join(" ")}
    >
      <span className="w-8 shrink-0 text-center font-display text-lg font-extrabold text-slate-500 tabular-nums">
        {row.pos ?? "–"}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[15px] font-bold text-slate-950">
          {row.nickname}
          {row.isMe ? <span className="ml-2 text-xs font-extrabold text-violet-700 uppercase">Tú</span> : null}
        </span>
        <span className="block truncate text-xs font-medium text-slate-500">
          {showSpecialty && row.specialty ? `${row.specialty} · ` : ""}
          {days(row.activeDays)} con estudio
        </span>
      </span>
      <span className="shrink-0 text-right text-[15px] font-extrabold text-violet-700 tabular-nums">
        {row.points.toLocaleString("es-ES")}
        <span className="ml-1 text-xs font-bold text-slate-500">pts</span>
      </span>
    </li>
  );
}

export function LeaderboardView({
  available,
  basePath,
  failed = false,
  isVisible,
  nickname,
  scope,
  settingsHref = "/ajustes#clasificacion",
  specialtyName,
  table,
  week,
}: LeaderboardViewProps) {
  if (!available) {
    return (
      <Card>
        <p className="font-semibold text-slate-700">
          La clasificación todavía no está disponible. Estará en cuanto la
          activemos; mientras tanto, tus puntos se siguen contando.
        </p>
      </Card>
    );
  }

  const showSpecialty = scope === "all";
  const me = table.me;
  const empty = table.podium.length === 0;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
      <Card className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Tabs
            label="Con quién te comparas"
            options={[
              { href: hrefFor(basePath, "specialty", week), text: "Mi especialidad", active: scope === "specialty" },
              { href: hrefFor(basePath, "all", week), text: "General", active: scope === "all" },
            ]}
          />
          <Tabs
            label="Semana"
            options={[
              { href: hrefFor(basePath, scope, 0), text: "Esta semana", active: week === 0 },
              { href: hrefFor(basePath, scope, -1), text: "La pasada", active: week === -1 },
            ]}
          />
        </div>
        <p className="mt-3 text-sm text-slate-500">
          {scope === "specialty"
            ? specialtyName
              ? `Opositores de ${specialtyName}.`
              : "Opositores de tu especialidad."
            : "Opositores de todas las especialidades."}{" "}
          {table.participants === 1
            ? "1 persona con puntos."
            : `${table.participants} personas con puntos.`}
        </p>

        {failed ? (
          <p className="mt-6 rounded-xl bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-700" role="alert">
            No se pudo cargar la clasificación. Inténtalo de nuevo en un momento.
          </p>
        ) : empty ? (
          <p className="mt-6 rounded-xl bg-slate-50 px-4 py-6 text-center text-[15px] font-semibold text-slate-600">
            {week === 0
              ? "Todavía no hay nadie con puntos esta semana. Completa una sesión y estrena la tabla."
              : "La semana pasada nadie sumó puntos aquí."}
          </p>
        ) : (
          <>
            <ol aria-label="Podio" className="mt-6 grid grid-cols-3 items-end gap-2 sm:gap-4">
              {[1, 0, 2].map((index) => {
                const row = table.podium[index];

                if (!row) return <li aria-hidden key={index} />;

                return (
                  <li
                    className={[
                      "flex min-w-0 flex-col items-center gap-1.5 rounded-2xl px-1.5 pt-4 pb-3 text-center",
                      index === 0 ? "bg-amber-50 sm:pt-6" : "bg-slate-50",
                      row.isMe ? "ring-2 ring-violet-300 ring-inset" : "",
                    ].join(" ")}
                    key={index}
                  >
                    <Ball number={row.pos ?? index + 1} size={index === 0 ? "xl" : "lg"} state={podiumStates[index]} />
                    <span className="max-w-full truncate text-sm font-extrabold text-slate-950">
                      {row.nickname}
                    </span>
                    {row.isMe ? (
                      <span className="text-[11px] font-extrabold text-violet-700 uppercase">Tú</span>
                    ) : null}
                    <span className="text-sm font-bold text-violet-700 tabular-nums">{points(row.points)}</span>
                    {showSpecialty && row.specialty ? (
                      <span className="max-w-full truncate text-[11px] font-medium text-slate-500">
                        {row.specialty}
                      </span>
                    ) : null}
                  </li>
                );
              })}
            </ol>
            {table.rest.length > 0 ? (
              <ol aria-label="Resto de la clasificación" className="mt-4 grid grid-cols-1 gap-1">
                {table.rest.map((row) => (
                  <Row key={`${row.pos}-${row.nickname}`} row={row} showSpecialty={showSpecialty} />
                ))}
              </ol>
            ) : null}
            {table.meBelow && me ? (
              <ol aria-label="Tu puesto" className="mt-3 border-t-2 border-dashed border-slate-200 pt-3">
                <Row row={me} showSpecialty={showSpecialty} />
              </ol>
            ) : null}
          </>
        )}
      </Card>

      <div className="grid min-w-0 grid-cols-1 content-start gap-6">
        <Card>
          <h2 className="text-xl font-extrabold text-slate-950">Tú, {week === 0 ? "esta semana" : "la semana pasada"}</h2>
          {me ? (
            <>
              <p className="mt-3 font-display text-5xl font-extrabold text-violet-700 tabular-nums">
                {me.points.toLocaleString("es-ES")}
                <span className="ml-2 text-base font-bold text-slate-500">puntos</span>
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {!isVisible
                  ? "Ahora no sales en la clasificación: solo tú ves tus puntos."
                  : me.pos !== null
                    ? `Vas en el puesto ${me.pos} de ${table.participants}.`
                    : week === 0
                      ? "Aún no tienes puntos esta semana. Con la primera sesión completada entras en la tabla."
                      : "No sumaste puntos esa semana."}
              </p>
            </>
          ) : (
            <p className="mt-3 text-sm leading-6 text-slate-600">
              No hemos podido leer tus puntos. Vuelve a entrar en un momento.
            </p>
          )}
          <p className="mt-4 text-sm leading-6 text-slate-600">
            {nickname && !isVisible ? (
              <>
                Tu apodo es <strong className="text-slate-950">{nickname}</strong>.{" "}
              </>
            ) : nickname ? (
              <>
                Los demás te ven como <strong className="text-slate-950">{nickname}</strong>, nunca con tu
                nombre ni tu correo.{" "}
              </>
            ) : null}
            <Link className="font-bold text-violet-700 underline" href={settingsHref}>
              {isVisible ? "Cambiar el apodo o dejar de salir" : "Volver a salir o cambiar el apodo"}
            </Link>
            .
          </p>
        </Card>

        <Card>
          <h2 className="text-xl font-extrabold text-slate-950">Cómo se cuentan los puntos</h2>
          <ul className="mt-3 space-y-1.5 text-sm leading-6 text-slate-600">
            <li>
              Cada sesión completada: tema nuevo {XP_BY_KIND.study}, repaso {XP_BY_KIND.review}, práctico{" "}
              {XP_BY_KIND.practical} y simulacro {XP_BY_KIND.simulation}.
            </li>
            <li>Cada día que abres la app: {CHECKIN_POINTS}.</li>
            <li>
              Como mucho {DAILY_POINTS_CAP} puntos de sesiones al día: aquí gana la constancia, no un
              atracón.
            </li>
            <li>La semana va de lunes a domingo y el lunes todos vuelven a cero.</li>
          </ul>
          <p className="mt-3 text-xs leading-5 text-slate-500">
            No es lo mismo que tu experiencia: el extra por racha no cuenta aquí, para que quien empieza
            hoy pueda ganar la semana.
          </p>
        </Card>
      </div>
    </div>
  );
}
