import { PrintPage, type PrintSession } from "@/components/calendar/print-sheet";
import { loadCalendarTasks, needsOnboarding } from "@/lib/study/load";
import { loadMonthNotes } from "@/lib/study/month-notes";
import { getPrintRange } from "@/lib/study/print-range";
import { madridDateKey } from "@/lib/study/sessions";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

type Task = {
  id: string;
  title: string | null;
  task_date: string | null;
  task_type: string | null;
  status: string | null;
  estimated_duration_minutes: number | null;
  start_time?: string | null;
};

export default async function ImprimirPage({
  searchParams,
}: {
  searchParams: Promise<{ vista?: string | string[]; desde?: string | string[] }>;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const profileResult = await supabase
    .from("user_opposition_profiles")
    .select("onboarding_completed, specialty_id, opposition_date")
    .eq("user_id", user.id)
    .maybeSingle();
  const profile = profileResult.data as {
    onboarding_completed: boolean | null;
    specialty_id: string | null;
    opposition_date: string | null;
  } | null;

  if (needsOnboarding({ data: profile, error: profileResult.error })) {
    redirect("/onboarding");
  }

  const params = await searchParams;
  const todayKey = madridDateKey();
  const range = getPrintRange(
    typeof params.vista === "string" ? params.vista : undefined,
    typeof params.desde === "string" ? params.desde : undefined,
    todayKey,
  );
  const [tasksResult, notes, specialtyResult] = await Promise.all([
    loadCalendarTasks<Task>(
      supabase,
      user.id,
      "id, title, task_date, task_type, status, estimated_duration_minutes, start_time",
    ),
    loadMonthNotes(supabase, user.id),
    profile?.specialty_id
      ? supabase.from("specialties").select("name").eq("id", profile.specialty_id).maybeSingle()
      : Promise.resolve({ data: null, error: null }),
  ]);

  if (tasksResult.error) {
    throw new Error("No se pudieron cargar tus sesiones.");
  }

  const sessions: PrintSession[] = (tasksResult.data ?? []).map((task) => ({
    id: task.id,
    title: task.title ?? "",
    taskDate: (task.task_date ?? "").slice(0, 10),
    taskType: task.task_type ?? "study_topic",
    status: task.status ?? "pending",
    startTime: task.start_time ?? null,
    estimatedMinutes: task.estimated_duration_minutes,
  }));

  return (
    <PrintPage
      basePath="/calendario/imprimir"
      calendarHref="/calendario"
      examDateKey={profile?.opposition_date ? profile.opposition_date.slice(0, 10) : null}
      notes={notes.notes}
      range={range}
      sessions={sessions}
      specialtyName={(specialtyResult.data as { name: string } | null)?.name ?? null}
      todayKey={todayKey}
    />
  );
}
