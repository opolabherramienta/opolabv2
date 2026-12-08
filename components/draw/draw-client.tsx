"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Ball, type BallState } from "@/components/ui/Ball";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import {
  MAX_EXAM_BALLS,
  MIN_EXAM_BALLS,
  chanceOfOwnTopic,
  drawBalls,
  formatChance,
  topicsForChance,
} from "@/lib/exam/draw";

export type DrawBall = {
  id: string;
  number: number | null;
  title: string;
  state: BallState;
};

type Phase = "idle" | "spinning" | "revealing" | "done";

const SPIN_MS = 1800;
const REVEAL_MS = 650;

const sourceNotes = {
  own: "Las que pusiste en Ajustes.",
  community: "Las que saca tu comunidad.",
  default: "Contamos 4 mientras no sepamos las de tu comunidad.",
  // The public calculator: nobody is signed in, there is no Ajustes.
  public: "Pon con − y + las que saca tu tribunal (en Castilla-La Mancha, 4).",
} as const;

function isMine(ball: DrawBall) {
  return ball.state !== "off";
}

function ballName(ball: DrawBall) {
  return ball.number === null ? ball.title : `Tema ${ball.number}`;
}

/**
 * Where each ball sits inside the drum: a sunflower spiral, so any number of
 * them fills the circle evenly. Percentages of the drum's width.
 */
// Rounded: server and browser must write the same numbers.
const round = (value: number) => Math.round(value * 100) / 100;

function drumLayout(count: number) {
  const size = Math.min(16, 0.85 * 50 * Math.sqrt(Math.PI / Math.max(count, 1)));
  const reach = 50 - size / 2 - 3;

  return {
    size: round(size),
    spots: Array.from({ length: count }, (_, index) => {
      const radius = Math.sqrt((index + 0.5) / count) * reach;
      const angle = index * 2.39996; // the golden angle, in radians

      return {
        left: round(50 + radius * Math.cos(angle) - size / 2),
        top: round(50 + radius * Math.sin(angle) - size / 2),
      };
    }),
  };
}

function prefersLessMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true
  );
}

export function DrawClient({
  balls,
  examBalls,
  ballsSource,
}: {
  balls: DrawBall[];
  examBalls: number;
  ballsSource: keyof typeof sourceNotes;
}) {
  const total = balls.length;
  const mine = balls.filter(isMine).length;
  const maxDrawn = Math.max(MIN_EXAM_BALLS, Math.min(MAX_EXAM_BALLS, total));

  const [drawn, setDrawn] = useState(Math.min(examBalls, maxDrawn));
  const [phase, setPhase] = useState<Phase>("idle");
  const [result, setResult] = useState<DrawBall[]>([]);
  const [revealed, setRevealed] = useState(0);
  const [tally, setTally] = useState({ draws: 0, hits: 0 });
  const [whatIf, setWhatIf] = useState(mine);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach((id) => window.clearTimeout(id)), []);

  const chance = chanceOfOwnTopic(total, mine, drawn);
  const whatIfChance = chanceOfOwnTopic(total, whatIf, drawn);
  const layout = drumLayout(total);
  const outIds = new Set(result.slice(0, revealed).map((ball) => ball.id));
  const shown = result.slice(0, revealed);
  const hits = result.filter(isMine);
  const busy = phase === "spinning" || phase === "revealing";
  const milestones = [0.5, 0.75, 0.9]
    .map((target) => ({ target, topics: topicsForChance(total, drawn, target) }))
    .filter((item): item is { target: number; topics: number } => item.topics !== null);

  function later(ms: number, run: () => void) {
    timers.current.push(window.setTimeout(run, ms));
  }

  function spin() {
    if (busy || total === 0) return;

    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];

    const picked = drawBalls(balls, drawn);
    const hit = picked.some(isMine);
    const finish = () => {
      setPhase("done");
      setTally((current) => ({ draws: current.draws + 1, hits: current.hits + (hit ? 1 : 0) }));
    };

    setResult(picked);
    setRevealed(0);

    if (prefersLessMotion()) {
      setRevealed(picked.length);
      finish();
      return;
    }

    setPhase("spinning");
    later(SPIN_MS, () => setPhase("revealing"));
    picked.forEach((_, index) => {
      later(SPIN_MS + REVEAL_MS * index, () => setRevealed(index + 1));
    });
    later(SPIN_MS + REVEAL_MS * (picked.length - 1) + 400, finish);
  }

  function changeDrawn(next: number) {
    if (busy) return;
    setDrawn(Math.min(Math.max(next, MIN_EXAM_BALLS), maxDrawn));
    setResult([]);
    setRevealed(0);
    setPhase("idle");
    setTally({ draws: 0, hits: 0 });
  }

  if (total === 0) {
    return (
      <Card>
        <p className="font-semibold text-slate-700">
          Tu especialidad todavía no tiene temario cargado, así que no hay bolas
          que sortear.
        </p>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_1fr]">
      {/* The drum and what comes out of it */}
      <Card className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-extrabold text-slate-950">El bombo</h2>
          <div className="flex items-center gap-2" role="group" aria-label="Bolas que salen">
            <button
              aria-label="Una bola menos"
              className="h-9 w-9 rounded-lg border-2 border-slate-200 bg-white text-lg font-bold text-violet-700 disabled:opacity-40"
              disabled={busy || drawn <= MIN_EXAM_BALLS}
              onClick={() => changeDrawn(drawn - 1)}
              type="button"
            >
              −
            </button>
            <span className="min-w-[5.5rem] text-center text-sm font-bold text-slate-700" aria-live="polite">
              {drawn === 1 ? "Sale 1 bola" : `Salen ${drawn} bolas`}
            </span>
            <button
              aria-label="Una bola más"
              className="h-9 w-9 rounded-lg border-2 border-slate-200 bg-white text-lg font-bold text-violet-700 disabled:opacity-40"
              disabled={busy || drawn >= maxDrawn}
              onClick={() => changeDrawn(drawn + 1)}
              type="button"
            >
              +
            </button>
          </div>
        </div>
        <p className="mt-1 text-sm text-slate-500">
          {drawn === examBalls || ballsSource === "public" ? (
            sourceNotes[ballsSource]
          ) : (
            <>
              Solo para probar; para cambiarlo siempre, ve a{" "}
              <Link className="font-bold text-violet-700 underline" href="/ajustes">
                Ajustes
              </Link>
              .
            </>
          )}
        </p>

        <div className="mx-auto mt-6 w-full max-w-[19rem]">
          <div
            aria-hidden
            className="relative aspect-square rounded-full border-[6px] border-boli bg-gradient-to-br from-white to-violet-100 shadow-[inset_0_-10px_0_var(--color-violet-100),0_6px_0_var(--color-boli-edge)]"
          >
            <div
              className={[
                "absolute inset-0 rounded-full",
                phase === "spinning" ? "animate-tumble" : "",
              ].join(" ")}
            >
              {balls.map((ball, index) => {
                const spot = layout.spots[index];
                const out = outIds.has(ball.id);

                return (
                  <span
                    className="absolute transition-all duration-300"
                    key={ball.id}
                    style={{
                      left: `${spot.left}%`,
                      top: `${spot.top}%`,
                      width: `${layout.size}%`,
                      height: `${layout.size}%`,
                      opacity: out ? 0 : undefined,
                      transform: out ? "scale(0)" : undefined,
                    }}
                  >
                    <span
                      className={[
                        "block h-full w-full",
                        phase === "spinning" ? "animate-jostle" : "",
                      ].join(" ")}
                      style={{ animationDelay: `${-(index % 7) * 0.05}s` }}
                    >
                      <Ball
                        className="!h-full !w-full !text-[0.55rem]"
                        number={total <= 90 ? (ball.number ?? "") : ""}
                        size="sm"
                        state={ball.state}
                      />
                    </span>
                  </span>
                );
              })}
            </div>
            <span className="absolute top-1/2 -right-5 h-3 w-5 -translate-y-1/2 rounded-r-full bg-boli-edge" />
          </div>
        </div>

        <div className="mt-6 flex justify-center">
          <Button disabled={busy} onClick={spin} size="lg">
            {phase === "spinning"
              ? "Girando..."
              : phase === "revealing"
                ? "Sacando bolas..."
                : tally.draws === 0
                  ? "Girar el bombo"
                  : "Otra vez"}
          </Button>
        </div>

        {/* The tray: the balls that came out */}
        <ul
          aria-label="Bolas que han salido"
          className="mt-6 flex min-h-[5.5rem] flex-wrap items-start justify-center gap-2"
        >
          {shown.map((ball) => (
            <li className="flex w-[3.75rem] flex-col items-center gap-1 text-center" key={ball.id}>
              <Ball
                className="animate-drop"
                number={ball.number ?? "?"}
                size="lg"
                state={ball.state}
              />
              <span
                className={[
                  "text-xs font-bold",
                  isMine(ball) ? "text-aprobado-edge" : "text-slate-400",
                ].join(" ")}
              >
                {isMine(ball) ? "La llevas" : "No la llevas"}
              </span>
            </li>
          ))}
        </ul>

        <div aria-live="polite" className="mt-2 text-center">
          {phase === "done" ? (
            <>
              <p className="text-lg font-extrabold text-slate-950">
                {hits.length === 0
                  ? "Esta vez no ha salido ninguno de los tuyos."
                  : hits.length === 1
                    ? hits[0].number === null
                      ? "¡Sale un tema tuyo!"
                      : `¡Sale un tema tuyo! Elegirías el ${hits[0].number}.`
                    : `¡Salen ${hits.length} temas tuyos! Podrías elegir entre ellos.`}
              </p>
              {/* The public calculator has no titles to show: the balls say it all. */}
              {ballsSource === "public" ? null : (
                <ul className="mx-auto mt-3 max-w-md space-y-1 text-left text-sm text-slate-600">
                  {result.map((ball) => (
                    <li className={isMine(ball) ? "font-semibold text-slate-900" : ""} key={ball.id}>
                      <span className="font-bold">{ballName(ball)}.</span> {ball.title}
                    </li>
                  ))}
                </ul>
              )}
            </>
          ) : null}
          {tally.draws > 1 ? (
            <p className="mt-4 text-sm text-slate-500">
              Llevas {tally.draws} sorteos: en {tally.hits} ha salido algún tema
              tuyo ({formatChance(tally.hits / tally.draws)}). La cuenta dice{" "}
              {formatChance(chance)}.
            </p>
          ) : null}
        </div>
      </Card>

      <div className="grid min-w-0 grid-cols-1 content-start gap-6">
        {/* The odds with the topics they have */}
        <Card>
          <h2 className="text-xl font-extrabold text-slate-950">Tus posibilidades</h2>
          {mine === 0 && ballsSource === "public" ? (
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Con cero temas ninguna bola es tuya. Sube arriba cuántos temas llevas y aquí verás
              qué probabilidad tienes de que salga uno.
            </p>
          ) : mine === 0 ? (
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Aún no has elegido temas, así que ninguna bola es tuya.{" "}
              <Link className="font-bold text-violet-700 underline" href="/temas">
                Elige tus temas
              </Link>{" "}
              y aquí verás qué probabilidad tienes de que salga uno.
            </p>
          ) : (
            <>
              <p className="mt-3 font-display text-6xl font-extrabold text-violet-700 tabular-nums">
                {formatChance(chance)}
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                de que salga al menos uno de tus temas. Llevas {mine} de {total}{" "}
                y {drawn === 1 ? "sale 1 bola" : `salen ${drawn} bolas`}.
              </p>
            </>
          )}
        </Card>

        {/* What if they took more */}
        <Card>
          <h2 className="text-xl font-extrabold text-slate-950">¿Y si llevaras más?</h2>
          <label className="mt-4 grid grid-cols-1 gap-2 text-sm font-semibold text-slate-700" htmlFor="what-if">
            <span>
              Con {whatIf === 1 ? "1 tema" : `${whatIf} temas`} de {total}:{" "}
              <span className="text-violet-700">{formatChance(whatIfChance)}</span>
            </span>
            <input
              className="w-full accent-violet-600"
              id="what-if"
              max={total}
              min={0}
              onChange={(event) => setWhatIf(Number(event.target.value))}
              type="range"
              value={whatIf}
            />
          </label>
          {milestones.length > 0 ? (
            <ul className="mt-4 space-y-1.5 text-sm text-slate-600">
              {milestones.map((item) => (
                <li key={item.target}>
                  Para un {Math.round(item.target * 100)} %:{" "}
                  <span className="font-bold text-slate-900">
                    {item.topics === 1 ? "1 tema" : `${item.topics} temas`}
                  </span>
                  {mine >= item.topics ? " (ya los llevas)" : ""}
                </li>
              ))}
            </ul>
          ) : null}
          <p className="mt-4 text-xs leading-5 text-slate-500">
            La cuenta: de {total} bolas salen {drawn} al azar; es la probabilidad
            de que al menos una sea de un tema que llevas.
          </p>
        </Card>
      </div>
    </div>
  );
}
