"use server";

import { revalidatePath } from "next/cache";
import { friendlyError } from "@/lib/errors";
import { createClient } from "@/lib/supabase/server";

export type ToggleTopicResult = { ok: true } | { ok: false; error: string };

/**
 * Takes or leaves one topic of the syllabus from the bombo in Inicio. Only
 * the choice changes: summary, studied, reviews and notes stay as they are.
 */
export async function setTopicSelectedAction(
  baseTopicId: string,
  isSelected: boolean,
): Promise<ToggleTopicResult> {
  if (typeof baseTopicId !== "string" || baseTopicId.length === 0 || baseTopicId.length > 64) {
    return { ok: false, error: "No se encontró ese tema." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { ok: false, error: "Tu sesión ha caducado. Vuelve a entrar." };
  }

  try {
    const existing = await supabase
      .from("user_topics")
      .select("id")
      .eq("user_id", user.id)
      .eq("base_topic_id", baseTopicId)
      .order("created_at", { ascending: true })
      .limit(1)
      .maybeSingle();

    if (existing.error) throw existing.error;

    if (existing.data?.id) {
      const update = await supabase
        .from("user_topics")
        .update({ is_selected: isSelected })
        .eq("id", existing.data.id)
        .eq("user_id", user.id);

      if (update.error) throw update.error;
    } else if (isSelected) {
      const insert = await supabase.from("user_topics").insert({
        user_id: user.id,
        base_topic_id: baseTopicId,
        is_selected: true,
        summary_done: false,
        studied_done: false,
        review_count: 0,
        simulation_count: 0,
        priority_level: "low",
        mastery_level: "low",
        personal_notes: "",
      });

      if (insert.error) throw insert.error;
    }
  } catch (error) {
    return { ok: false, error: `No se pudo guardar. ${friendlyError(error)}` };
  }

  revalidatePath("/dashboard");
  revalidatePath("/temas");
  revalidatePath("/progreso");

  return { ok: true };
}
