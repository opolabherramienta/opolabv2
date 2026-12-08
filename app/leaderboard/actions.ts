"use server";

import { revalidatePath } from "next/cache";
import { cleanNickname, nicknameProblem } from "@/lib/leaderboard/nickname";
import { isMissingTable } from "@/lib/supabase/missing-column";
import { createClient } from "@/lib/supabase/server";

export type NicknameState = {
  status: "idle" | "saved" | "error";
  message: string;
};

/** Saves the nickname and whether the user shows up in the ranking. */
export async function saveLeaderboardProfileAction(
  _prevState: NicknameState,
  formData: FormData,
): Promise<NicknameState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { status: "error", message: "Tu sesión ha caducado. Vuelve a entrar." };
  }

  const nickname = cleanNickname(formData.get("nickname"));
  const isVisible = formData.get("is_visible") === "on";
  const problem = nicknameProblem(nickname);

  if (problem) {
    return { status: "error", message: problem };
  }

  const existing = await supabase
    .from("leaderboard_profiles")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (existing.error) {
    if (!isMissingTable(existing.error)) {
      console.error("Clasificación:", existing.error.message);
    }

    return {
      status: "error",
      message: isMissingTable(existing.error)
        ? "La clasificación todavía no está disponible."
        : "No se pudo guardar tu apodo. Inténtalo de nuevo en un momento.",
    };
  }

  const { error } = existing.data
    ? await supabase
        .from("leaderboard_profiles")
        .update({ nickname, is_visible: isVisible, updated_at: new Date().toISOString() })
        .eq("user_id", user.id)
    : await supabase.from("leaderboard_profiles").insert({ nickname, is_visible: isVisible });

  if (error) {
    if (error.code === "23505") {
      return { status: "error", message: "Ese apodo ya lo lleva otra persona. Prueba con otro." };
    }

    if (error.code === "23514") {
      return { status: "error", message: "Ese apodo no vale. Usa solo letras, números, espacios, puntos y guiones." };
    }

    console.error("Clasificación:", error.message);

    return { status: "error", message: "No se pudo guardar tu apodo. Inténtalo de nuevo en un momento." };
  }

  revalidatePath("/clasificacion");
  revalidatePath("/ajustes");

  return {
    status: "saved",
    message: isVisible
      ? `Guardado. En la clasificación sales como «${nickname}».`
      : "Guardado. Ya no sales en la clasificación; puedes volver cuando quieras.",
  };
}
