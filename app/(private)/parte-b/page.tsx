import { PartBClient } from "@/components/part-b/part-b-client";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { buildUnits, parsePartBSettings } from "@/lib/part-b/units";
import { needsOnboarding } from "@/lib/study/load";
import { madridDateKey } from "@/lib/study/sessions";
import { isMissingTable } from "@/lib/supabase/missing-column";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

const header = (
  <PageHeader
    description="La segunda prueba: tu programación didáctica y tus unidades, con su sorteo y sus ensayos con reloj."
    title="Parte B"
  />
);

export default async function ParteBPage() {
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

  const [settingsResult, unitsResult] = await Promise.all([
    supabase.from("user_part_b").select("*").eq("user_id", user.id).maybeSingle(),
    supabase
      .from("user_didactic_units")
      .select("unit_number, title, status, rehearsal_count, last_rehearsed_on")
      .eq("user_id", user.id)
      .order("unit_number", { ascending: true }),
  ]);
  const error = settingsResult.error ?? unitsResult.error;

  if (error) {
    const missing = isMissingTable(error);

    if (!missing) console.error("Parte B:", error.message);

    return (
      <div className="space-y-8">
        {header}
        <Card>
          <p className="font-semibold text-slate-700">
            {missing
              ? "La Parte B todavía no está disponible. Estará en cuanto la activemos."
              : "No se pudo cargar tu Parte B. Inténtalo de nuevo en un momento."}
          </p>
        </Card>
      </div>
    );
  }

  const settings = parsePartBSettings(settingsResult.data as Record<string, unknown> | null);

  return (
    <div className="space-y-8">
      {header}
      <PartBClient
        initialSettings={settings}
        initialUnits={buildUnits(unitsResult.data as Array<Record<string, unknown>> | null, settings.unitsTotal)}
        todayKey={madridDateKey()}
        userId={user.id}
      />
    </div>
  );
}
