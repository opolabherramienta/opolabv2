import { DrawClient, type DrawBall } from "@/components/draw/draw-client";
import { getTopicBallState } from "@/components/ui/Ball";
import { PageHeader } from "@/components/ui/PageHeader";
import { loadExamBalls } from "@/lib/exam/data";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

type BaseTopic = { id: string; topic_number: number | null; title: string };

type UserTopic = {
  base_topic_id: string;
  is_selected: boolean | null;
  summary_done: boolean | null;
  studied_done: boolean | null;
  review_count: number | null;
  mastery_level: string | null;
};

export default async function SorteoPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const profileResult = await supabase
    .from("user_opposition_profiles")
    .select("specialty_id, onboarding_completed")
    .eq("user_id", user.id)
    .maybeSingle();

  if (profileResult.error) {
    throw new Error("No se pudo cargar tu perfil.");
  }

  const profile = profileResult.data as {
    specialty_id: string | null;
    onboarding_completed: boolean | null;
  } | null;

  if (!profile || profile.onboarding_completed === false || !profile.specialty_id) {
    redirect("/onboarding");
  }

  const [baseTopicsResult, userTopicsResult, examBalls] = await Promise.all([
    supabase
      .from("base_topics")
      .select("id, topic_number, title")
      .eq("specialty_id", profile.specialty_id)
      .eq("is_active", true)
      .order("topic_number", { ascending: true }),
    supabase
      .from("user_topics")
      .select("base_topic_id, is_selected, summary_done, studied_done, review_count, mastery_level")
      .eq("user_id", user.id),
    loadExamBalls(supabase, user.id),
  ]);

  if (baseTopicsResult.error || userTopicsResult.error) {
    throw new Error("No se pudieron cargar tus temas.");
  }

  const progressById = new Map(
    ((userTopicsResult.data ?? []) as UserTopic[]).map((topic) => [topic.base_topic_id, topic]),
  );
  const balls: DrawBall[] = ((baseTopicsResult.data ?? []) as BaseTopic[]).map((topic) => {
    const progress = progressById.get(topic.id);

    return {
      id: topic.id,
      number: topic.topic_number,
      title: topic.title,
      state: getTopicBallState({
        isSelected: progress?.is_selected ?? false,
        summaryDone: progress?.summary_done ?? false,
        studiedDone: progress?.studied_done ?? false,
        reviewCount: progress?.review_count ?? 0,
        masteryLevel: progress?.mastery_level ?? "low",
      }),
    };
  });

  return (
    <div className="space-y-8">
      <PageHeader
        description="Gira el bombo como el tribunal y mira qué posibilidades tienes de que salga un tema que llevas."
        title="Sorteo"
      />
      <DrawClient
        balls={balls}
        ballsSource={
          examBalls.own !== null ? "own" : examBalls.community !== null ? "community" : "default"
        }
        examBalls={examBalls.balls}
      />
    </div>
  );
}
