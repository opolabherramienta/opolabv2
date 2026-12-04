"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { checkInTodayAction, type CheckInResult } from "@/app/rewards/actions";
import { Icon } from "@/components/ui/Icon";
import { madridDateKey } from "@/lib/study/sessions";

const storageKey = "opolab:checkin";

type Reward = Extract<CheckInResult, { ok: true }>;

function daysText(count: number) {
  return `${count} días seguidos`;
}

/**
 * Premio por entrar cada día: the first time the app is opened (or brought
 * back to the front) on a new day, it is noted and a small card says what it
 * gave. Silent on any failure, and while the SQL has not been run.
 */
export function DailyCheckIn() {
  const router = useRouter();
  const [reward, setReward] = useState<Reward | null>(null);
  const busy = useRef(false);

  useEffect(() => {
    let hideTimer: ReturnType<typeof setTimeout> | null = null;

    async function check() {
      if (busy.current || document.visibilityState !== "visible") return;

      const today = madridDateKey();

      try {
        if (window.localStorage.getItem(storageKey) === today) return;
      } catch {
        // Private mode without storage: ask the server, it knows.
      }

      busy.current = true;

      try {
        const result = await checkInTodayAction();

        if (!result.ok) return;

        try {
          window.localStorage.setItem(storageKey, result.day);
        } catch {
          // Nothing to keep; the server already has it.
        }

        if (result.isNew) {
          setReward(result);
          router.refresh();
          if (hideTimer) clearTimeout(hideTimer);
          hideTimer = setTimeout(() => setReward(null), 6000);
        }
      } catch {
        // No reward this time; it is tried again on the next visit.
      } finally {
        busy.current = false;
      }
    }

    void check();
    document.addEventListener("visibilitychange", check);

    return () => {
      document.removeEventListener("visibilitychange", check);
      if (hideTimer) clearTimeout(hideTimer);
    };
  }, [router]);

  if (!reward) return null;

  return (
    <div
      className="animate-rise fixed inset-x-3 bottom-24 z-40 mx-auto max-w-sm print:hidden lg:bottom-6"
      role="status"
    >
      <div className="edge flex items-center gap-3 border-subrayador-edge bg-white p-3.5">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-subrayador text-slate-900 shadow-[inset_0_-3px_0_var(--color-subrayador-edge)]">
          <Icon name="star" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-display text-lg leading-tight font-extrabold text-slate-950">
            Premio de hoy: +{reward.xp} XP
          </p>
          <p className="text-sm text-slate-600">
            {reward.streak <= 1 ? "Empiezas tu racha de días entrando" : `${daysText(reward.streak)} entrando`}
            {reward.usedFreeDay ? ". Un día libre ha salvado tu racha" : ""}
            {reward.freeDays > 0 && !reward.usedFreeDay
              ? `. Días libres guardados: ${reward.freeDays}`
              : ""}
            .
          </p>
        </div>
        <button
          aria-label="Cerrar"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-400 hover:bg-slate-100"
          onClick={() => setReward(null)}
          type="button"
        >
          <Icon name="plus" className="rotate-45" />
        </button>
      </div>
    </div>
  );
}
