import { setStoreInterestAction } from "@/app/store/actions";
import { StoreTeaser } from "@/components/store/store-teaser";
import { PageHeader } from "@/components/ui/PageHeader";
import { storeWhatsappMessage, whatsappLink } from "@/lib/contact";
import { needsOnboarding } from "@/lib/study/load";
import { isMissingTable } from "@/lib/supabase/missing-column";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function TemariosPage({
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

  const specialtyId = (profileResult.data as { specialty_id: string | null } | null)?.specialty_id ?? null;
  const [interestResult, specialtyResult, params] = await Promise.all([
    supabase.from("topic_store_interest").select("user_id").eq("user_id", user.id).maybeSingle(),
    specialtyId
      ? supabase.from("specialties").select("name").eq("id", specialtyId).maybeSingle()
      : Promise.resolve({ data: null }),
    searchParams,
  ]);

  if (interestResult.error && !isMissingTable(interestResult.error)) {
    console.error("Temarios:", interestResult.error.message);
  }

  const specialtyName = (specialtyResult.data as { name: string | null } | null)?.name ?? null;

  return (
    <div className="space-y-8">
      <PageHeader
        description="Los temas de tu especialidad, ya desarrollados. Todavía no están: dinos si los quieres."
        title="Temarios"
      />
      <StoreTeaser
        action={setStoreInterestAction}
        available={!interestResult.error}
        failed={params.error === "1"}
        interested={Boolean(interestResult.data)}
        specialtyName={specialtyName}
        whatsappUrl={whatsappLink(
          process.env.NEXT_PUBLIC_WHATSAPP_NUMBER,
          storeWhatsappMessage(specialtyName),
        )}
      />
    </div>
  );
}
