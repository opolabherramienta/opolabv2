import {
  CalendarClient,
  type CalendarPracticalOption,
  type CalendarSession,
  type CalendarTopicOption,
} from "@/components/calendar/calendar-client";
import { GeneratePlanCard } from "@/components/plan/GeneratePlanCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { loadCalendarTasks, needsOnboarding } from "@/lib/study/load";
import { loadMonthNotes } from "@/lib/study/month-notes";
import { madridDateKey } from "@/lib/study/sessions";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { friendlyError } from "@/lib/errors";

export const dynamic = "force-dynamic";

type CalendarTaskType = "study_topic" | "practical" | "rest";
type CalendarTaskStatus = "pending" | "completed" | "cancelled";

type UserOppositionProfile = {
  onboarding_completed: boolean | null;
  specialty_id: string | null;
  opposition_date: string | null;
};

type CalendarTask = {
  id: string;
  title: string;
  description: string | null;
  task_date: string | null;
  task_type: CalendarTaskType | null;
  status: CalendarTaskStatus | null;
  completed_at: string | null;
  created_at: string | null;
  user_topic_id: string | null;
  user_practical_id: string | null;
  estimated_duration_minutes: number | null;
  is_auto_generated: boolean | null;
  start_time?: string | null;
};

const defaultTaskType: CalendarTaskType = "study_topic";
const defaultTaskStatus: CalendarTaskStatus = "pending";

function normalizeTaskType(
  value: CalendarTaskType | string | null | undefined,
): CalendarTaskType {
  if (value === "practical" || value === "rest") {
    return value;
  }

  return defaultTaskType;
}

function normalizeTaskStatus(
  value: CalendarTaskStatus | string | null | undefined,
): CalendarTaskStatus {
  if (value === "completed" || value === "cancelled") {
    return value;
  }

  return defaultTaskStatus;
}

function getLoadError(errors: Array<{ message: string } | null>) {
  const error = errors.find(Boolean);

  if (!error) {
    return null;
  }

  return `No se pudieron cargar las sesiones. ${friendlyError(error)}`;
}

export default async function CalendarioPage() {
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
  const profile = profileResult.data as UserOppositionProfile | null;

  if (needsOnboarding({ data: profile, error: profileResult.error })) {
    redirect("/onboarding");
  }

  const specialtyId = profile?.specialty_id ?? null;
  const [tasksResult, baseTopicsResult, userTopicsResult, practicalsResult, monthNotes] = await Promise.all([
    loadCalendarTasks<CalendarTask>(
      supabase,
      user.id,
      "id, title, description, task_date, task_type, status, completed_at, created_at, user_topic_id, user_practical_id, estimated_duration_minutes, is_auto_generated, start_time",
    ),
    specialtyId
      ? supabase
          .from("base_topics")
          .select("id, topic_number, title")
          .eq("specialty_id", specialtyId)
          .eq("is_active", true)
          .order("topic_number", { ascending: true })
      : Promise.resolve({ data: [], error: null }),
    supabase
      .from("user_topics")
      .select("id, base_topic_id")
      .eq("user_id", user.id)
      .eq("is_selected", true),
    supabase
      .from("user_practicals")
      .select("id, name")
      .eq("user_id", user.id)
      .order("created_at", { ascending: true }),
    loadMonthNotes(supabase, user.id),
  ]);
  // What a session put by hand can be tied to: the topics you study and your
  // practicals. A failure here only leaves the lists empty.
  const chosenTopics = new Map(
    ((userTopicsResult.data ?? []) as Array<{ id: string; base_topic_id: string }>).map(
      (row) => [row.base_topic_id, row.id],
    ),
  );
  const topicOptions: CalendarTopicOption[] = (
    (baseTopicsResult.data ?? []) as Array<{ id: string; topic_number: number | null; title: string }>
  )
    .filter((topic) => chosenTopics.has(topic.id))
    .map((topic) => ({
      userTopicId: chosenTopics.get(topic.id) as string,
      baseTopicId: topic.id,
      number: topic.topic_number,
      title: topic.title,
    }));
  const practicalOptions: CalendarPracticalOption[] = (
    (practicalsResult.data ?? []) as Array<{ id: string; name: string }>
  ).map((practical) => ({ id: practical.id, name: practical.name }));
  const tasks = tasksResult.data ?? [];
  const sessions: CalendarSession[] = tasks.map((task) => ({
    id: task.id,
    title: task.title,
    description: task.description ?? "",
    taskDate: task.task_date ?? "",
    taskType: normalizeTaskType(task.task_type),
    status: normalizeTaskStatus(task.status),
    completedAt: task.completed_at,
    createdAt: task.created_at,
    userTopicId: task.user_topic_id,
    userPracticalId: task.user_practical_id,
    estimatedMinutes: task.estimated_duration_minutes,
    startTime: task.start_time ?? null,
    isAutoGenerated: task.is_auto_generated === true,
  }));
  const todayKey = madridDateKey();
  const hasPlan = tasks.some(
    (task) =>
      task.is_auto_generated === true &&
      task.status === "pending" &&
      (task.task_date ?? "").slice(0, 10) >= todayKey,
  );
  // A new plan replaces many sessions at once: remount the calendar with them.
  const sessionsVersion = tasks.reduce(
    (latest, task) => (task.created_at && task.created_at > latest ? task.created_at : latest),
    String(tasks.length),
  );
  const loadError = getLoadError([profileResult.error, tasksResult.error]);

  return (
    <div className="space-y-8">
      <PageHeader
        description="Reparte tus sesiones por días y marca lo que vas cumpliendo."
        title="Calendario"
      />

      {loadError ? (
        <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
          {loadError}
        </p>
      ) : null}

      <GeneratePlanCard hasPlan={hasPlan} />

      <CalendarClient
        examDateKey={profile?.opposition_date ? profile.opposition_date.slice(0, 10) : null}
        initialSessions={sessions}
        monthNotes={monthNotes.notes}
        notesAvailable={monthNotes.available}
        key={`${tasks.length}-${sessionsVersion}`}
        practicalOptions={practicalOptions}
        timesEnabled={tasksResult.hasStartTime}
        topicOptions={topicOptions}
        userId={user.id}
      />
    </div>
  );
}
