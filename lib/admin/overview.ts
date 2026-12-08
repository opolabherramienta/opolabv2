import "server-only";

import type { SupabaseClient } from "@supabase/supabase-js";
import { countByDay, dailySeries, dayKey, topValues, type DayCount } from "@/lib/admin/panel";
import { siteUrl } from "@/lib/site";
import { isTeaserMode } from "@/lib/site-mode";
import { fetchAll } from "@/lib/supabase/fetch-all";
import { isMissingTable } from "@/lib/supabase/missing-column";

// Everything the admin panel shows, gathered in one go. Each piece fails on
// its own: a table whose SQL has not been run, or a service that is down,
// turns into a line in the panel instead of breaking the page.

export type CheckStatus = "ok" | "warn" | "down";

export type HealthCheck = { name: string; status: CheckStatus; detail: string };

type Named = { name: string; count: number };

/** What `admin_overview()` returns (supabase/proposals/20261208_panel_admin.sql). */
export type AdminOverview = {
  users: {
    total: number;
    new_7d: number;
    new_30d: number;
    signed_in_7d: number;
    onboarded: number;
    by_day: DayCount[];
    recent: Array<{ email: string | null; created_at: string; last_sign_in_at: string | null }>;
  };
  study: { with_plan: number; sessions_done_7d: number; users_studying_7d: number };
  visits: { since: string | null; by_day: DayCount[]; top_paths: Named[]; top_sources: Named[] };
  database_bytes: number;
};

type WaitlistRow = {
  email: string;
  specialty: string | null;
  community: string | null;
  created_at: string;
};

type FeedbackRow = { id: string; message: string; page: string | null; created_at: string };

const TIMEOUT_MS = 6000;

async function timed<T>(work: () => PromiseLike<T>) {
  const start = Date.now();

  try {
    return { value: await work(), ms: Date.now() - start, failed: false as const };
  } catch {
    return { value: null, ms: Date.now() - start, failed: true as const };
  }
}

function speed(ms: number) {
  return `${ms} ms`;
}

async function checkPublicPage(path: string, label: string): Promise<HealthCheck> {
  const result = await timed(() =>
    fetch(`${siteUrl}${path}`, {
      cache: "no-store",
      redirect: "manual",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    }),
  );
  const name = `${label} (opolab.net${path === "/" ? "" : path})`;

  if (result.failed || !result.value) {
    return { name, status: "down", detail: "No responde." };
  }

  const { status } = result.value;

  if (status >= 400) return { name, status: "down", detail: `Responde con error ${status}.` };

  return {
    name,
    status: result.ms > 3000 ? "warn" : "ok",
    detail: result.ms > 3000 ? `Responde, pero lenta: ${speed(result.ms)}.` : `Responde en ${speed(result.ms)}.`,
  };
}

async function checkAuth(): Promise<HealthCheck> {
  const name = "Cuentas (entrar y registrarse)";
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) return { name, status: "down", detail: "Falta la configuración de Supabase." };

  const result = await timed(() =>
    fetch(`${url}/auth/v1/health`, {
      headers: { apikey: key },
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    }),
  );

  if (result.failed || !result.value?.ok) {
    return { name, status: "down", detail: "El servicio de cuentas de Supabase no responde." };
  }

  return { name, status: "ok", detail: `Responde en ${speed(result.ms)}.` };
}

async function countRows(supabase: SupabaseClient, table: string, activeOnly = false) {
  let query = supabase.from(table).select("*", { count: "exact", head: true });

  if (activeOnly) query = query.eq("is_active", true);

  const { count, error } = await query;

  return { count: count ?? 0, error };
}

/** A function or table PostgREST cannot find: its SQL has not been run. */
function isMissing(error: unknown) {
  return isMissingTable(error) || (error as { code?: unknown } | null)?.code === "PGRST202";
}

export type AdminPanelData = Awaited<ReturnType<typeof loadAdminPanel>>;

export async function loadAdminPanel(supabase: SupabaseClient) {
  const today = dayKey(new Date());

  const [
    database,
    auth,
    home,
    temario,
    login,
    topics,
    overviewResult,
    waitlistResult,
    feedbackResult,
    feedbackCount,
    proInterest,
    topicInterest,
    leaderboard,
    profiles,
  ] = await Promise.all([
    timed(() => countRows(supabase, "specialties", true)),
    checkAuth(),
    checkPublicPage("/", "Portada"),
    checkPublicPage("/temario", "Temarios públicos"),
    checkPublicPage("/login", "Pantalla de entrar"),
    countRows(supabase, "base_topics", true),
    supabase.rpc("admin_overview"),
    fetchAll<WaitlistRow>(
      (from, to) =>
        supabase
          .from("waitlist")
          .select("email, specialty, community, created_at")
          .order("created_at", { ascending: false })
          .order("id", { ascending: false })
          .range(from, to) as unknown as PromiseLike<{
          data: WaitlistRow[] | null;
          error: { message: string } | null;
        }>,
    ),
    supabase
      .from("feedback")
      .select("id, message, page, created_at")
      .order("created_at", { ascending: false })
      .limit(3),
    countRows(supabase, "feedback"),
    countRows(supabase, "pro_interest"),
    countRows(supabase, "topic_store_interest"),
    countRows(supabase, "leaderboard_profiles"),
    countRows(supabase, "profiles"),
  ]);

  const specialties = database.value;
  const databaseDown = database.failed || !specialties || Boolean(specialties.error);
  const overview = overviewResult.error ? null : (overviewResult.data as AdminOverview | null);

  // Tables and functions added by hand-run SQL: which ones are still missing.
  const pendingSql = [
    [feedbackCount.error, "20261126_feedback.sql (mensajes de «Cuéntanos qué falla»)"],
    [topicInterest.error, "20261208_fase_f… (interés en temarios)"],
    [leaderboard.error, "20261208_fase_f… (clasificación)"],
    [proInterest.error, "20261208_fase_g_interes_pro.sql (interés en Pro)"],
    [waitlistResult.error, "20261123_lista_de_espera.sql (lista de espera)"],
    [overviewResult.error, "20261208_panel_admin.sql (visitas y números de este panel)"],
  ]
    .filter(([error]) => Boolean(error))
    .map(([error, label]) => (isMissing(error) ? String(label) : `${label}: no se puede leer`));
  const uniquePending = [...new Set(pendingSql)];

  const health: HealthCheck[] = [
    home,
    temario,
    login,
    databaseDown
      ? {
          name: "Base de datos",
          status: "down",
          detail: "No responde. Si el proyecto de Supabase se ha pausado, hay que reactivarlo en supabase.com.",
        }
      : {
          name: "Base de datos",
          status: database.ms > 2500 ? "warn" : "ok",
          detail: `Responde en ${speed(database.ms)}.`,
        },
    auth,
    databaseDown
      ? { name: "Temarios cargados", status: "down", detail: "No se han podido contar." }
      : {
          name: "Temarios cargados",
          status: specialties.count >= 69 && topics.count >= 4755 ? "ok" : "warn",
          detail: `${specialties.count} especialidades y ${topics.count.toLocaleString("es-ES")} temas activos (deben ser 69 y 4.755).`,
        },
    process.env.RESEND_API_KEY
      ? { name: "Correo de bienvenida", status: "ok", detail: "La clave de Resend está puesta." }
      : {
          name: "Correo de bienvenida",
          status: process.env.VERCEL ? "down" : "warn",
          detail: process.env.VERCEL
            ? "Falta RESEND_API_KEY en Vercel: no se envía la bienvenida."
            : "En este ordenador no se envía (no hay clave). En opolab.net se mira desde allí.",
        },
    uniquePending.length === 0
      ? { name: "SQL pendientes", status: "ok", detail: "Todo lo que la app necesita está en la base de datos." }
      : {
          name: "SQL pendientes",
          status: "warn",
          detail: `Falta ejecutar en Supabase: ${uniquePending.join("; ")}.`,
        },
  ];

  const waitlist = waitlistResult.data ?? [];
  const waitlistSeries = dailySeries(countByDay(waitlist.map((row) => row.created_at)), today);
  const toSeries = (rows: DayCount[] | undefined) =>
    dailySeries(new Map((rows ?? []).map((row) => [row.day, Number(row.count)])), today);

  return {
    today,
    health,
    overview,
    overviewMissing: Boolean(overviewResult.error),
    waitlist: {
      error: Boolean(waitlistResult.error),
      total: waitlist.length,
      series: waitlistSeries,
      recent: waitlist.slice(0, 6),
      bySpecialty: topValues(waitlist.map((row) => row.specialty), 6, "Sin especialidad"),
      byCommunity: topValues(waitlist.map((row) => row.community), 6, "Sin comunidad"),
    },
    visitsSeries: toSeries(overview?.visits.by_day),
    signupsSeries: toSeries(overview?.users.by_day),
    feedback: {
      error: Boolean(feedbackCount.error),
      total: feedbackCount.count,
      recent: (feedbackResult.data ?? []) as FeedbackRow[],
    },
    proInterest: proInterest.error ? null : proInterest.count,
    topicInterest: topicInterest.error ? null : topicInterest.count,
    leaderboard: leaderboard.error ? null : leaderboard.count,
    profiles: profiles.error ? null : profiles.count,
    system: {
      mode: isTeaserMode ? "Próximamente (registro cerrado)" : "Abierto (cualquiera puede registrarse)",
      where: process.env.VERCEL
        ? process.env.VERCEL_ENV === "production"
          ? "opolab.net (producción)"
          : "Vercel (vista previa)"
        : "Este ordenador (local)",
      version: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? null,
      versionNote: process.env.VERCEL_GIT_COMMIT_MESSAGE?.split("\n")[0].slice(0, 90) ?? null,
    },
  };
}
