import { setProInterestAction } from "@/app/pro/actions";
import { ProTeaser } from "@/components/pro/pro-teaser";
import { PageHeader } from "@/components/ui/PageHeader";
import { needsOnboarding } from "@/lib/study/load";
import { isMissingTable } from "@/lib/supabase/missing-column";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function ProPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string | string[] }>;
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

  const [interestResult, params] = await Promise.all([
    supabase.from("pro_interest").select("user_id").eq("user_id", user.id).maybeSingle(),
    searchParams,
  ]);

  if (interestResult.error && !isMissingTable(interestResult.error)) {
    console.error("OpoLab Pro:", interestResult.error.message);
  }

  return (
    <div className="space-y-8">
      <PageHeader
        description="La parte de pago de OpoLab, con el Coach de exposición. Todavía no está: dinos si te interesa."
        title="OpoLab Pro"
      />
      <ProTeaser
        action={setProInterestAction}
        available={!interestResult.error}
        failed={params.error === "1"}
        interested={Boolean(interestResult.data)}
      />
    </div>
  );
}
