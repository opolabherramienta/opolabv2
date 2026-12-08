"use server";

import { redirect } from "next/navigation";
import { parseProPrice } from "@/lib/pro/interest";
import { isMissingTable } from "@/lib/supabase/missing-column";
import { createClient } from "@/lib/supabase/server";

/**
 * "Avísame" in OpoLab Pro: notes (or removes) that the user wants to hear when
 * the paid plan arrives, with the specialty they have right now and, if they
 * chose one, the monthly price they find reasonable.
 */
export async function setProInterestAction(formData: FormData) {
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
    const insert = await supabase.from("pro_interest").insert({
      specialty_id: specialtyId,
      monthly_price: parseProPrice(formData.get("monthly_price")),
    });

    // 23505: already noted (another tab, a double tap).
    if (insert.error && insert.error.code !== "23505") {
      if (!isMissingTable(insert.error)) console.error("OpoLab Pro:", insert.error.message);
      failed = true;
    }
  } else {
    const remove = await supabase.from("pro_interest").delete().eq("user_id", user.id);

    if (remove.error) {
      if (!isMissingTable(remove.error)) console.error("OpoLab Pro:", remove.error.message);
      failed = true;
    }
  }

  redirect(failed ? "/pro?error=1" : "/pro");
}
