import type { createClient } from "@/lib/supabase/server";
import { isMissingColumn } from "@/lib/supabase/missing-column";
import { parseExamBalls, resolveExamBalls } from "@/lib/exam/draw";

type ServerClient = Awaited<ReturnType<typeof createClient>>;

export type ExamBallsSetting = {
  /** What the opositor set; null means "the ones of my community". */
  own: number | null;
  /** Their community's number, when known. */
  community: number | null;
  /** The number to use. */
  balls: number;
  /** Communities with a known number, by id: the settings form shows them. */
  byCommunity: Record<string, number>;
  /**
   * False while the database has no columns for it yet (the SQL in
   * supabase/proposals/20261204_bolas_del_sorteo.sql has not been run).
   */
  available: boolean;
};

// Read apart from everything else: a database without these columns answers
// with an error, and the rest of the screen must keep working.
export async function loadExamBalls(
  supabase: ServerClient,
  userId: string,
): Promise<ExamBallsSetting> {
  const [profileResult, communitiesResult] = await Promise.all([
    supabase
      .from("user_opposition_profiles")
      .select("exam_balls, autonomous_community_id")
      .eq("user_id", userId)
      .maybeSingle(),
    supabase
      .from("autonomous_communities")
      .select("id, exam_balls")
      .not("exam_balls", "is", null),
  ]);
  const error = profileResult.error ?? communitiesResult.error;

  if (error) {
    if (!isMissingColumn(error)) {
      console.error("Bolas del sorteo:", error.message);
    }

    return {
      own: null,
      community: null,
      balls: resolveExamBalls(null, null),
      byCommunity: {},
      available: !isMissingColumn(error),
    };
  }

  const byCommunity: Record<string, number> = {};

  for (const row of (communitiesResult.data ?? []) as Array<{ id: string; exam_balls: unknown }>) {
    const balls = parseExamBalls(row.exam_balls);

    if (balls !== null) byCommunity[row.id] = balls;
  }

  const profile = profileResult.data as {
    exam_balls: unknown;
    autonomous_community_id: string | null;
  } | null;
  const own = parseExamBalls(profile?.exam_balls);
  const community = profile?.autonomous_community_id
    ? (byCommunity[profile.autonomous_community_id] ?? null)
    : null;

  return {
    own,
    community,
    balls: resolveExamBalls(own, community),
    byCommunity,
    available: true,
  };
}
