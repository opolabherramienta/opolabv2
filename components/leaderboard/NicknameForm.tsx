"use client";

import { useActionState, useState } from "react";
import { saveLeaderboardProfileAction, type NicknameState } from "@/app/leaderboard/actions";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { NICKNAME_MAX, NICKNAME_MIN } from "@/lib/leaderboard/nickname";

const initialState: NicknameState = { status: "idle", message: "" };

export function NicknameForm({ isVisible, nickname }: { isVisible: boolean; nickname: string }) {
  const [state, formAction, pending] = useActionState(saveLeaderboardProfileAction, initialState);
  // Kept here so a refused nickname is not wiped from the box.
  const [name, setName] = useState(nickname);
  const [visible, setVisible] = useState(isVisible);

  return (
    <form action={formAction} className="grid grid-cols-1 gap-4 sm:max-w-md">
      <Input
        autoComplete="off"
        onChange={(event) => setName(event.target.value)}
        value={name}
        id="leaderboard-nickname"
        label="Tu apodo"
        maxLength={NICKNAME_MAX}
        minLength={NICKNAME_MIN}
        name="nickname"
        required
      />
      <p className="-mt-2 text-sm leading-6 text-slate-500">
        Es lo único que ven los demás, junto a tu especialidad y tus puntos de
        la semana. No pongas tu nombre y apellidos.
      </p>
      <label className="flex items-start gap-3 text-sm font-semibold text-slate-700">
        <input
          className="mt-0.5 h-5 w-5 accent-violet-600"
          checked={visible}
          onChange={(event) => setVisible(event.target.checked)}
          name="is_visible"
          type="checkbox"
        />
        <span>
          Salir en la clasificación
          <span className="block font-normal text-slate-500">
            Si lo quitas, nadie te ve en la tabla y tú sigues viendo tus puntos.
          </span>
        </span>
      </label>
      {state.status !== "idle" ? (
        <p
          className={[
            "rounded-xl px-3.5 py-2.5 text-sm font-medium",
            state.status === "saved" ? "bg-emerald-50 text-emerald-900" : "bg-red-50 text-red-700",
          ].join(" ")}
          role={state.status === "saved" ? "status" : "alert"}
        >
          {state.message}
        </p>
      ) : null}
      <div>
        <Button disabled={pending} type="submit" variant="secondary">
          {pending ? "Guardando…" : "Guardar apodo"}
        </Button>
      </div>
    </form>
  );
}
