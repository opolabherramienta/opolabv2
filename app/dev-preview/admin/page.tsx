import { AdminPanel } from "@/components/admin/AdminPanel";
import type { AdminPanelData } from "@/lib/admin/overview";
import { dailySeries, dayKey } from "@/lib/admin/panel";

// Development-only preview of the admin panel, with made-up numbers.
// Add ?sinsql=1 to see it before its SQL has been run and ?caido=1 to see
// it with the database down.
export default async function DevPreviewAdminPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const withoutSql = params.sinsql === "1";
  const isDown = params.caido === "1";
  const today = dayKey(new Date());
  const days = dailySeries(new Map(), today).map((entry) => entry.day);
  const series = (values: (index: number) => number) =>
    days.map((day, index) => ({ day, count: values(index) }));
  const visits = series((index) => 20 + ((index * 37) % 45) + (index > 24 ? 60 : 0));
  const waitlist = series((index) => (index % 4 === 0 ? 0 : (index * 5) % 7));
  const signups = series((index) => (index % 6 === 0 ? 1 : 0));
  const now = new Date().toISOString();

  const panel: AdminPanelData = {
    today,
    health: [
      { name: "Portada (opolab.net)", status: "ok", detail: "Responde en 212 ms." },
      { name: "Temarios públicos (opolab.net/temario)", status: "ok", detail: "Responde en 180 ms." },
      { name: "Pantalla de entrar (opolab.net/login)", status: "ok", detail: "Responde en 240 ms." },
      isDown
        ? {
            name: "Base de datos",
            status: "down",
            detail: "No responde. Si el proyecto de Supabase se ha pausado, hay que reactivarlo en supabase.com.",
          }
        : { name: "Base de datos", status: "ok", detail: "Responde en 95 ms." },
      { name: "Cuentas (entrar y registrarse)", status: "ok", detail: "Responde en 130 ms." },
      {
        name: "Temarios cargados",
        status: "ok",
        detail: "69 especialidades y 4.755 temas activos (deben ser 69 y 4.755).",
      },
      {
        name: "Correo de bienvenida",
        status: "warn",
        detail: "En este ordenador no se envía (no hay clave). En opolab.net se mira desde allí.",
      },
      withoutSql
        ? {
            name: "SQL pendientes",
            status: "warn",
            detail: "Falta ejecutar en Supabase: 20261208_panel_admin.sql (visitas y números de este panel).",
          }
        : { name: "SQL pendientes", status: "ok", detail: "Todo lo que la app necesita está en la base de datos." },
    ],
    overview: withoutSql
      ? null
      : {
          users: {
            total: 14,
            new_7d: 3,
            new_30d: 9,
            signed_in_7d: 6,
            onboarded: 11,
            by_day: signups,
            recent: [
              { email: "opositora.ejemplo@example.com", created_at: now, last_sign_in_at: now },
              { email: "otro.opositor.con.un.correo.muy.largo@example.com", created_at: now, last_sign_in_at: null },
            ],
          },
          study: { with_plan: 9, sessions_done_7d: 48, users_studying_7d: 5 },
          visits: {
            since: days[0],
            by_day: visits,
            top_paths: [
              { name: "/", count: 812 },
              { name: "/temario", count: 240 },
              { name: "/temario/biologia-y-geologia", count: 96 },
              { name: "/temario/operaciones-y-equipos-de-elaboracion-de-productos-alimentarios", count: 31 },
              { name: "/hoy", count: 28 },
            ],
            top_sources: [
              { name: "google.com", count: 310 },
              { name: "instagram", count: 122 },
              { name: "chatgpt.com", count: 9 },
            ],
          },
          database_bytes: 38_400_000,
        },
    overviewMissing: withoutSql,
    waitlist: {
      error: false,
      total: 137,
      series: waitlist,
      recent: [
        { email: "una.persona@example.com", specialty: "Biología y Geología", community: "Castilla-La Mancha", created_at: now },
        { email: "otra.persona@example.com", specialty: null, community: null, created_at: now },
      ],
      bySpecialty: [
        ["Biología y Geología", 41],
        ["Geografía e Historia", 22],
        ["Sin especialidad", 12],
      ],
      byCommunity: [
        ["Castilla-La Mancha", 58],
        ["Madrid", 19],
        ["Sin comunidad", 12],
      ],
    },
    visitsSeries: withoutSql ? dailySeries(new Map(), today) : visits,
    signupsSeries: withoutSql ? dailySeries(new Map(), today) : signups,
    feedback: {
      error: false,
      total: 4,
      recent: [
        {
          id: "1",
          message: "El calendario no me deja mover una sesión al domingo desde el móvil.",
          page: "/calendario",
          created_at: now,
        },
      ],
    },
    proInterest: 7,
    topicInterest: 12,
    leaderboard: 5,
    profiles: 14,
    system: {
      mode: "Próximamente (registro cerrado)",
      where: "Este ordenador (local)",
      version: null,
      versionNote: null,
    },
  };

  return <AdminPanel panel={panel} />;
}
