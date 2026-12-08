"use server";

import { redirect } from "next/navigation";
import { isMissingTable } from "@/lib/supabase/missing-column";
import { createClient } from "@/lib/supabase/server";

/**
 * "Avísame" in Temarios: notes (or removes) that the user wants to hear when
 * there are developed topics, with the specialty they have right now.
 */
export async function setStoreInterestAction(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const wants = formData.get("interested") === "1";
  let failed = false;

  if (wants) {
    const profile = await supabase
      .from("user_opposition_profiles")
      .select("specialty_id")
      .eq("user_id", user.id)
      .maybeSingle();
    const specialtyId = (profile.data as { specialty_id: string | null } | null)?.specialty_id ?? null;
    const insert = await supabase.from("topic_store_interest").insert({ specialty_id: specialtyId });

    // 23505: already noted (another tab, a double tap).
    if (insert.error && insert.error.code !== "23505") {
      if (!isMissingTable(insert.error)) console.error("Temarios:", insert.error.message);
      failed = true;
    }
  } else {
    const remove = await supabase.from("topic_store_interest").delete().eq("user_id", user.id);

    if (remove.error) {
      if (!isMissingTable(remove.error)) console.error("Temarios:", remove.error.message);
      failed = true;
    }
  }

  redirect(failed ? "/temarios?error=1" : "/temarios");
}
