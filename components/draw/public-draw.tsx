"use client";

import { useState } from "react";
import { DrawClient, type DrawBall } from "@/components/draw/draw-client";
import { Card } from "@/components/ui/Card";
import { MAX_PUBLIC_TOPICS, MIN_PUBLIC_TOPICS } from "@/lib/exam/public-draw";

/**
 * `carried` balls out of `total` marked as the visitor's, spread evenly over
 * the drum (which ones does not change the odds, only how it looks).
 */
export function publicBalls(total: number, carried: number): DrawBall[] {
  return Array.from({ length: total }, (_, index) => {
    const mine = Math.floor(((index + 1) * carried) / total) > Math.floor((index * carried) / total);

    return {
      id: `bola-${index + 1}`,
      number: index + 1,
      title: "",
      state: mine ? "studied" : "off",
    };
  });
}

// The Sorteo of the app for people without an account: they say how many
// topics their syllabus has and how many they study, and spin the same drum.
export function PublicDraw({ initialTotal }: { initialTotal: number }) {
  const [total, setTotal] = useState(initialTotal);
  const [carried, setCarried] = useState(Math.min(25, initialTotal));

  function changeTotal(value: number) {
    if (!Number.isFinite(value)) return;

    const next = Math.min(MAX_PUBLIC_TOPICS, Math.max(MIN_PUBLIC_TOPICS, Math.round(value)));

    setTotal(next);
    setCarried((current) => Math.min(current, next));
  }

  return (
    <div className="space-y-6">
      <Card>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <label className="grid grid-cols-1 gap-2 text-sm font-semibold text-slate-700" htmlFor="temas-temario">
            <span>
              Temas de tu temario:{" "}
              <span className="font-display text-xl font-extrabold text-violet-700 tabular-nums">{total}</span>
            </span>
            <input
              className="w-full accent-violet-600"
              id="temas-temario"
              max={MAX_PUBLIC_TOPICS}
              min={MIN_PUBLIC_TOPICS}
              onChange={(event) => changeTotal(Number(event.target.value))}
              type="range"
              value={total}
            />
          </label>
          <label className="grid grid-cols-1 gap-2 text-sm font-semibold text-slate-700" htmlFor="temas-llevas">
            <span>
              Temas que llevas:{" "}
              <span className="font-display text-xl font-extrabold text-violet-700 tabular-nums">{carried}</span>
            </span>
            <input
              className="w-full accent-violet-600"
              id="temas-llevas"
              max={total}
              min={0}
              onChange={(event) => setCarried(Number(event.target.value))}
              type="range"
              value={carried}
            />
          </label>
        </div>
      </Card>

      {/* A new drum whenever the numbers change, so nothing stale is left in it. */}
      <DrawClient
        balls={publicBalls(total, carried)}
        ballsSource="public"
        examBalls={4}
        key={`${total}-${carried}`}
      />
    </div>
  );
}
