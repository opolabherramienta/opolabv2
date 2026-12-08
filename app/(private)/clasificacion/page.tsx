import { LeaderboardView } from "@/components/leaderboard/leaderboard-view";
import { PageHeader } from "@/components/ui/PageHeader";
import { ensureLeaderboardProfile, loadLeaderboard } from "@/lib/leaderboard/data";
import type { LeaderboardScope, LeaderboardWeek } from "@/lib/leaderboard/nickname";
import { needsOnboarding } from "@/lib/study/load";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function ClasificacionPage({
  searchParams,
}: {
  searchParams: Promise<{ ambito?: string | string[]; semana?: string | string[] }>;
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
    .select("specialty_id, onboarding_completed")
    .eq("user_id", user.id)
    .maybeSingle();

  if (needsOnboarding({ data: profileResult.data, error: profileResult.error })) {
    redirect("/onboarding");
  }

  const params = await searchParams;
  const scope: LeaderboardScope = params.ambito === "general" ? "all" : "specialty";
  const week: LeaderboardWeek = params.semana === "pasada" ? -1 : 0;
  const specialtyId = (profileResult.data as { specialty_id: string | null } | null)?.specialty_id ?? null;

  // The nickname first: the table needs the row to exist to count the user.
  const own = await ensureLeaderboardProfile(supabase, user.id);
  const [table, specialtyResult] = await Promise.all([
    own.available
      ? loadLeaderboard(supabase, scope, week)
      : Promise.resolve(null),
    specialtyId
      ? supabase.from("specialties").select("name").eq("id", specialtyId).maybeSingle()
      : Promise.resolve({ data: null }),
  ]);

  return (
    <div className="space-y-8">
      <PageHeader
        description="Quién ha sumado más esta semana. Con apodo, y cada lunes se empieza de cero."
        title="Clasificación"
      />
      <LeaderboardView
        available={own.available && (table?.available ?? false)}
        basePath="/clasificacion"
        failed={table?.failed ?? false}
        isVisible={own.profile?.isVisible ?? true}
        nickname={own.profile?.nickname ?? null}
        scope={scope}
        specialtyName={(specialtyResult.data as { name: string | null } | null)?.name ?? null}
        table={table ?? { podium: [], rest: [], me: null, meBelow: false, participants: 0 }}
        week={week}
      />
    </div>
  );
}
