"use client";

import { useState, useTransition } from "react";
import { setTopicSelectedAction } from "@/app/topics/actions";
import { Ball, ballStateLabels, type BallState } from "@/components/ui/Ball";
import type { DashboardBall } from "@/components/dashboard/dashboard-view";

/**
 * The bombo in Inicio: a tap takes the topic or leaves it, the quickest way
 * to choose. How each topic is going is set in Temas.
 */
export function DashboardBombo({ balls }: { balls: DashboardBall[] }) {
  const [shown, setShown] = useState(balls);
  const [pending, setPending] = useState<Set<string>>(new Set());
  const [error, setError] = useState("");
  const [, startTransition] = useTransition();

  const [renderedFrom, setRenderedFrom] = useState(balls);

  // A fresh server render wins over what was drawn optimistically.
  if (renderedFrom !== balls) {
    setRenderedFrom(balls);
    setShown(balls);
  }

  function setState(id: string, state: BallState) {
    setShown((current) => current.map((ball) => (ball.id === id ? { ...ball, state } : ball)));
  }

  function toggle(ball: DashboardBall) {
    if (pending.has(ball.id)) return;

    const taking = ball.state === "off";
    const name = ball.number === null ? "este tema" : `el tema ${ball.number}`;

    // Beyond "Elegido" there is work on it: ask before leaving it.
    if (
      !taking &&
      ball.state !== "selected" &&
      !window.confirm(
        `Vas a dejar de llevar ${name}. Lo que tengas apuntado (resumen, repasos, notas) no se borra. ¿Seguimos?`,
      )
    ) {
      return;
    }

    const previous = ball.state;

    setError("");
    setState(ball.id, taking ? "selected" : "off");
    setPending((current) => new Set(current).add(ball.id));

    startTransition(async () => {
      const result = await setTopicSelectedAction(ball.id, taking);

      if (!result.ok) {
        setState(ball.id, previous);
        setError(result.error);
      }

      setPending((current) => {
        const next = new Set(current);
        next.delete(ball.id);
        return next;
      });
    });
  }

  return (
    <>
      <p className="mt-4 text-sm text-slate-500">
        Toca una bola para llevar ese tema; vuelve a tocarla para dejarlo.
      </p>
      <div className="mt-3 grid grid-cols-[repeat(auto-fill,minmax(2.15rem,1fr))] gap-1.5">
        {shown.map((ball, index) => {
          const label = ball.number === null ? ball.title : `Tema ${ball.number}. ${ball.title}`;

          return (
            <button
              aria-label={`${label}: ${ballStateLabels[ball.state]}, ${
                ball.state === "off" ? "toca para llevarlo" : "toca para dejarlo"
              }`}
              aria-pressed={ball.state !== "off"}
              className="animate-drop aspect-square rounded-full transition-transform hover:-translate-y-0.5 active:scale-90 disabled:opacity-60"
              disabled={pending.has(ball.id)}
              key={ball.id}
              onClick={() => toggle(ball)}
              style={{ animationDelay: `${Math.min(index * 12, 900)}ms` }}
              title={`${ball.title} (${ballStateLabels[ball.state]})`}
              type="button"
            >
              <Ball
                className="!h-full !w-full"
                number={ball.number ?? ""}
                size="sm"
                state={ball.state}
              />
            </button>
          );
        })}
      </div>
      {error ? (
        <p className="mt-3 text-sm font-medium text-red-700" role="alert">
          {error}
        </p>
      ) : null}
    </>
  );
}
