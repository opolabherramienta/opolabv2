import {
  SimulacroClient,
  type SimulacroSessionOption,
} from "@/components/simulacro/simulacro-client";
import { PageHeader } from "@/components/ui/PageHeader";
import { needsOnboarding } from "@/lib/study/load";
import { addDays, getSessionKind, madridDateKey } from "@/lib/study/sessions";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

type SessionRow = {
  id: string;
  title: string | null;
  task_date: string | null;
  task_type: string | null;
  user_topic_id: string | null;
  user_practical_id: string | null;
};

export default async function SimulacroPage({
  searchParams,
}: {
  searchParams: Promise<{ sesion?: string | string[] }>;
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
    .select("onboarding_completed")
    .eq("user_id", user.id)
    .maybeSingle();

  if (needsOnboarding({ data: profileResult.data, error: profileResult.error })) {
    redirect("/onboarding");
  }

  const todayKey = madridDateKey();
  // The mock exams of the plan around today: two weeks back (late ones) and
  // two ahead (doing one early).
  const sessionsResult = await supabase
    .from("calendar_tasks")
    .select("id, title, task_date, task_type, user_topic_id, user_practical_id")
    .eq("user_id", user.id)
    .eq("status", "pending")
    .gte("task_date", addDays(todayKey, -14))
    .lte("task_date", addDays(todayKey, 14))
    .ilike("title", "simulacro%")
    .order("task_date", { ascending: true })
    .limit(50);
  const sessions: SimulacroSessionOption[] = ((sessionsResult.data ?? []) as SessionRow[])
    .filter((row) => getSessionKind(row.task_type, row.title) === "simulation")
    .map((row) => ({
      id: row.id,
      title: row.title ?? "Simulacro",
      taskDate: (row.task_date ?? todayKey).slice(0, 10),
      taskType: row.task_type ?? "study_topic",
      userTopicId: row.user_topic_id,
      userPracticalId: row.user_practical_id,
    }));
  const params = await searchParams;
  const wanted = typeof params.sesion === "string" ? params.sesion : null;

  return (
    <div className="space-y-8">
      <PageHeader
        description="Hazlo como el día del examen: la pantalla en morado, la cuenta atrás y nada más."
        title="Simulacro"
      />
      <SimulacroClient
        initialSessionId={wanted}
        sessions={sessions}
        todayKey={todayKey}
        userId={user.id}
      />
    </div>
  );
}
