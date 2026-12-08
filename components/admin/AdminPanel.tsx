import Link from "next/link";
import { DayBars } from "@/components/admin/DayBars";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatCard } from "@/components/ui/StatCard";
import type { AdminPanelData, CheckStatus } from "@/lib/admin/overview";
import { sumLast } from "@/lib/admin/panel";

const number = new Intl.NumberFormat("es-ES");
const moment = new Intl.DateTimeFormat("es-ES", {
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/Madrid",
});

const dot: Record<CheckStatus, string> = {
  ok: "bg-aprobado",
  warn: "bg-amber-400",
  down: "bg-red-500",
};

const statusWord: Record<CheckStatus, string> = {
  ok: "Bien",
  warn: "Mirar",
  down: "Caído",
};

/** Free Supabase projects stop accepting writes around this size. */
const FREE_DATABASE_BYTES = 500 * 1024 * 1024;

function Ranking({ rows, empty }: { rows: Array<[string, number]>; empty: string }) {
  if (rows.length === 0) return <p className="text-sm text-slate-500">{empty}</p>;

  return (
    <ul className="grid grid-cols-1 gap-1.5">
      {rows.map(([name, count]) => (
        <li className="flex items-center justify-between gap-4 text-sm" key={name}>
          <span className="min-w-0 truncate font-medium text-slate-800">{name}</span>
          <span className="shrink-0 font-extrabold text-violet-700 tabular-nums">{number.format(count)}</span>
        </li>
      ))}
    </ul>
  );
}

function SectionTitle({ children, href, linkLabel }: { children: string; href?: string; linkLabel?: string }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-2">
      <h2 className="text-xl font-extrabold text-slate-950">{children}</h2>
      {href && linkLabel ? (
        <Link className="text-sm font-semibold text-violet-700 hover:underline" href={href}>
          {linkLabel}
        </Link>
      ) : null}
    </div>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-sm font-medium text-slate-500">{label}</dt>
      <dd className="font-display text-xl font-extrabold text-slate-950 tabular-nums">{value}</dd>
    </div>
  );
}

const sqlNotice =
  "Falta ejecutar en Supabase el archivo supabase/proposals/20261208_panel_admin.sql. Hasta entonces este apartado sale vacío.";

// The control panel: is anything down, is anybody coming, has anybody
// signed up. Only for the administrator.
export function AdminPanel({ panel }: { panel: AdminPanelData }) {
  const { health, overview, waitlist } = panel;
  const down = health.filter((check) => check.status === "down").length;
  const warnings = health.filter((check) => check.status === "warn").length;
  const visitsToday = panel.visitsSeries.at(-1)?.count ?? 0;
  const databaseShare = overview ? Math.round((overview.database_bytes / FREE_DATABASE_BYTES) * 100) : null;

  return (
    <div className="space-y-8">
      <PageHeader
        description={`Cómo está OpoLab ahora mismo. Se actualiza cada vez que abres o recargas esta página. Última lectura: ${moment.format(new Date())}.`}
        title="Panel de control"
      />

      <Card>
        <div className="flex items-center gap-3">
          <span
            className={`h-3.5 w-3.5 shrink-0 rounded-full ${dot[down > 0 ? "down" : warnings > 0 ? "warn" : "ok"]}`}
          />
          <h2 className="text-xl font-extrabold text-slate-950">
            {down > 0
              ? down === 1
                ? "Hay una cosa caída"
                : `Hay ${down} cosas caídas`
              : warnings > 0
                ? warnings === 1
                  ? "Todo funciona. Hay una cosa que mirar"
                  : `Todo funciona. Hay ${warnings} cosas que mirar`
                : "Todo funciona"}
          </h2>
        </div>
        <ul className="mt-4 grid grid-cols-1 gap-2.5">
          {health.map((check) => (
            <li className="flex items-start gap-3 text-sm" key={check.name}>
              <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${dot[check.status]}`} />
              <p className="min-w-0 leading-6">
                <span className="font-semibold text-slate-900">{check.name}</span>
                <span className="text-slate-500">{` · ${statusWord[check.status]}. `}</span>
                <span className="text-slate-600">{check.detail}</span>
              </p>
            </li>
          ))}
        </ul>
      </Card>

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard label="Visitas hoy" value={overview ? number.format(visitsToday) : "—"} />
        <StatCard
          label="Visitas en 7 días"
          value={overview ? number.format(sumLast(panel.visitsSeries, 7)) : "—"}
        />
        <StatCard
          label={`En lista de espera · ${number.format(sumLast(waitlist.series, 7))} esta semana`}
          tone="green"
          value={waitlist.error ? "—" : number.format(waitlist.total)}
        />
        <StatCard
          label={
            overview ? `Cuentas · ${number.format(overview.users.new_7d)} esta semana` : "Cuentas creadas"
          }
          tone="orange"
          value={overview ? number.format(overview.users.total) : panel.profiles === null ? "—" : number.format(panel.profiles)}
        />
      </div>

      <section className="space-y-4">
        <SectionTitle>Visitas</SectionTitle>
        {overview ? (
          <>
            <Card>
              <p className="mb-4 text-sm font-semibold text-slate-500">
                {`${number.format(sumLast(panel.visitsSeries, 30))} páginas vistas en los últimos 30 días`}
                {overview.visits.since ? "" : " · todavía no se ha contado ninguna"}
              </p>
              <DayBars series={panel.visitsSeries} unit="visitas" />
              <p className="mt-4 text-sm leading-6 text-slate-500">
                Cuenta páginas abiertas, no personas: alguien que mira tres páginas suma tres. No
                usa cookies ni guarda quién es cada visitante. No cuenta esta zona de administrador
                ni lo que se abre desde este ordenador.
              </p>
            </Card>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <Card>
                <p className="mb-3 text-sm font-semibold text-slate-500">Páginas más vistas (30 días)</p>
                <Ranking
                  empty="Aún no hay visitas contadas."
                  rows={overview.visits.top_paths.map((row) => [row.name === "/" ? "/ (portada)" : row.name, row.count])}
                />
              </Card>
              <Card>
                <p className="mb-3 text-sm font-semibold text-slate-500">De dónde llegan (30 días)</p>
                <Ranking
                  empty="Aún no ha llegado nadie desde otra web. Quien escribe la dirección o llega desde una app sin enlace no deja rastro."
                  rows={overview.visits.top_sources.map((row) => [row.name, row.count])}
                />
              </Card>
            </div>
          </>
        ) : (
          <Card>
            <p className="text-sm leading-6 text-slate-600">{sqlNotice}</p>
          </Card>
        )}
      </section>

      <section className="space-y-4">
        <SectionTitle>Lista de espera</SectionTitle>
        {waitlist.error ? (
          <Card>
            <p className="text-sm leading-6 text-slate-600">No se ha podido leer la lista de espera.</p>
          </Card>
        ) : (
          <>
            <Card>
              <p className="mb-4 text-sm font-semibold text-slate-500">
                {`${number.format(waitlist.total)} en total · ${number.format(sumLast(waitlist.series, 1))} hoy · ${number.format(sumLast(waitlist.series, 30))} en 30 días`}
              </p>
              <DayBars series={waitlist.series} tone="green" unit="altas" />
            </Card>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              <Card>
                <p className="mb-3 text-sm font-semibold text-slate-500">Últimos en apuntarse</p>
                {waitlist.recent.length === 0 ? (
                  <p className="text-sm text-slate-500">Todavía no se ha apuntado nadie.</p>
                ) : (
                  <ul className="grid grid-cols-1 gap-2.5">
                    {waitlist.recent.map((row) => (
                      <li className="text-sm" key={`${row.email}-${row.created_at}`}>
                        <p className="truncate font-semibold text-slate-900">{row.email}</p>
                        <p className="truncate text-slate-500">
                          {moment.format(new Date(row.created_at))}
                          {row.specialty ? ` · ${row.specialty}` : ""}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
              <Card>
                <p className="mb-3 text-sm font-semibold text-slate-500">Por especialidad</p>
                <Ranking empty="Sin datos todavía." rows={waitlist.bySpecialty} />
              </Card>
              <Card>
                <p className="mb-3 text-sm font-semibold text-slate-500">Por comunidad</p>
                <Ranking empty="Sin datos todavía." rows={waitlist.byCommunity} />
              </Card>
            </div>
          </>
        )}
      </section>

      <section className="space-y-4">
        <SectionTitle>Cuentas y uso</SectionTitle>
        {overview ? (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <Card>
              <dl className="grid grid-cols-2 gap-x-4 gap-y-4">
                <Fact label="Cuentas creadas" value={number.format(overview.users.total)} />
                <Fact label="Nuevas en 30 días" value={number.format(overview.users.new_30d)} />
                <Fact label="Terminaron la configuración" value={number.format(overview.users.onboarded)} />
                <Fact label="Tienen plan en el calendario" value={number.format(overview.study.with_plan)} />
                <Fact label="Iniciaron sesión en 7 días" value={number.format(overview.users.signed_in_7d)} />
                <Fact label="Estudiaron en 7 días" value={number.format(overview.study.users_studying_7d)} />
                <Fact label="Sesiones hechas en 7 días" value={number.format(overview.study.sessions_done_7d)} />
                <Fact
                  label="En la clasificación"
                  value={panel.leaderboard === null ? "—" : number.format(panel.leaderboard)}
                />
              </dl>
              <p className="mt-5 mb-3 text-sm font-semibold text-slate-500">Cuentas nuevas por día</p>
              <DayBars series={panel.signupsSeries} tone="green" unit="cuentas nuevas" />
            </Card>
            <Card>
              <p className="mb-3 text-sm font-semibold text-slate-500">Últimas cuentas creadas</p>
              <ul className="grid grid-cols-1 gap-2.5">
                {overview.users.recent.map((user) => (
                  <li className="text-sm" key={`${user.email}-${user.created_at}`}>
                    <p className="truncate font-semibold text-slate-900">{user.email ?? "Sin correo"}</p>
                    <p className="truncate text-slate-500">
                      {`Creada el ${moment.format(new Date(user.created_at))}`}
                      {user.last_sign_in_at
                        ? ` · entró por última vez el ${moment.format(new Date(user.last_sign_in_at))}`
                        : " · no ha entrado nunca"}
                    </p>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        ) : (
          <Card>
            <p className="text-sm leading-6 text-slate-600">
              {panel.profiles === null ? "" : `Hay ${number.format(panel.profiles)} cuentas creadas. `}
              {sqlNotice}
            </p>
          </Card>
        )}
      </section>

      <section className="space-y-4">
        <SectionTitle>Mensajes e interés</SectionTitle>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Card>
            <div className="mb-3 flex items-baseline justify-between gap-2">
              <p className="text-sm font-semibold text-slate-500">
                {panel.feedback.error
                  ? "«Cuéntanos qué falla»"
                  : `«Cuéntanos qué falla» · ${number.format(panel.feedback.total)} mensajes`}
              </p>
              <Link className="text-sm font-semibold text-violet-700 hover:underline" href="/admin/sugerencias">
                Ver todos
              </Link>
            </div>
            {panel.feedback.error ? (
              <p className="text-sm text-slate-500">No se han podido leer.</p>
            ) : panel.feedback.recent.length === 0 ? (
              <p className="text-sm text-slate-500">Todavía no ha llegado ningún mensaje.</p>
            ) : (
              <ul className="grid grid-cols-1 gap-3">
                {panel.feedback.recent.map((row) => (
                  <li className="text-sm" key={row.id}>
                    <p className="text-slate-500">
                      {moment.format(new Date(row.created_at))}
                      {row.page ? ` · ${row.page}` : ""}
                    </p>
                    <p className="line-clamp-3 leading-6 text-slate-900">{row.message}</p>
                  </li>
                ))}
              </ul>
            )}
          </Card>
          <Card>
            <p className="mb-3 text-sm font-semibold text-slate-500">Han pulsado «Avísame»</p>
            <ul className="grid grid-cols-1 gap-2 text-sm">
              <li className="flex items-center justify-between gap-4">
                <Link className="font-semibold text-violet-700 hover:underline" href="/admin/interes-pro">
                  OpoLab Pro
                </Link>
                <span className="font-extrabold text-slate-950 tabular-nums">
                  {panel.proInterest === null ? "—" : number.format(panel.proInterest)}
                </span>
              </li>
              <li className="flex items-center justify-between gap-4">
                <Link className="font-semibold text-violet-700 hover:underline" href="/admin/interes-temarios">
                  Temarios desarrollados
                </Link>
                <span className="font-extrabold text-slate-950 tabular-nums">
                  {panel.topicInterest === null ? "—" : number.format(panel.topicInterest)}
                </span>
              </li>
            </ul>
          </Card>
        </div>
      </section>

      <section className="space-y-4">
        <SectionTitle>Sistema</SectionTitle>
        <Card>
          <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-medium text-slate-500">Estás viendo</dt>
              <dd className="font-semibold text-slate-900">{panel.system.where}</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-500">Modo de la web</dt>
              <dd className="font-semibold text-slate-900">{panel.system.mode}</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-500">Versión publicada</dt>
              <dd className="font-semibold text-slate-900">
                {panel.system.version
                  ? `${panel.system.version}${panel.system.versionNote ? ` · ${panel.system.versionNote}` : ""}`
                  : "Solo se sabe en opolab.net"}
              </dd>
            </div>
            <div>
              <dt className="font-medium text-slate-500">Tamaño de la base de datos</dt>
              <dd className="font-semibold text-slate-900">
                {overview && databaseShare !== null
                  ? `${(overview.database_bytes / (1024 * 1024)).toFixed(1).replace(".", ",")} MB · ${databaseShare} % de los 500 MB del plan gratuito`
                  : "Falta el SQL del panel"}
              </dd>
            </div>
          </dl>
        </Card>
      </section>
    </div>
  );
}
