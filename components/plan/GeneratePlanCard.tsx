"use client";

import Link from "next/link";
import { useActionState } from "react";
import { generatePlanAction, type PlanActionState } from "@/app/plan/actions";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

type GeneratePlanCardProps = {
  /** True when an automatic plan already has sessions ahead. */
  hasPlan: boolean;
};

const initialState: PlanActionState = { error: "", summary: null };

function formatDate(dateKey: string | null) {
  if (!dateKey) return "";
  const [year, month, day] = dateKey.split("-").map(Number);

  return new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "long" }).format(
    new Date(year, month - 1, day),
  );
}

export function GeneratePlanCard({ hasPlan }: GeneratePlanCardProps) {
  const [state, formAction, pending] = useActionState(generatePlanAction, initialState);
  const summary = state.summary;
  const planExists = hasPlan || summary !== null;

  return (
    <section className="edge p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-boli text-white shadow-[0_4px_0_var(--color-boli-edge)]">
          <Icon name="target" size={26} />
        </span>
        <div className="min-w-0 flex-1 basis-56">
          <h2 className="text-xl font-extrabold text-slate-950">
            {planExists ? "Tu plan de estudio" : "Deja que OpoLab te haga el plan"}
          </h2>
          <p className="mt-1 text-[15px] leading-6 text-slate-600">
            {planExists
              ? "Recalcúlalo cuando cambies de temas, de horario o te retrases. Solo se sustituyen las sesiones automáticas pendientes."
              : "Reparte tus temas hasta el examen dentro de tus franjas de estudio, con repasos cada vez más seguidos, un práctico por semana y simulacros."}
          </p>
        </div>
        <form action={formAction}>
          <Button disabled={pending} size="lg" type="submit">
            {pending
              ? "Creando tu plan..."
              : planExists
                ? "Recalcular plan"
                : "Crear mi plan"}
          </Button>
        </form>
      </div>

      {state.error ? (
        <p className="mt-4 rounded-xl bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-700">
          {state.error}
        </p>
      ) : null}

      {summary ? (
        <div className="animate-rise mt-4 space-y-3" role="status">
          <p className="rounded-xl bg-emerald-50 px-3.5 py-2.5 text-[15px] leading-6 font-medium text-emerald-900">
            Plan creado: {summary.sessions} sesiones hasta el{" "}
            {formatDate(summary.lastDateKey)}.
            {summary.newTopics > 0
              ? ` ${summary.newTopics} temas nuevos a ${summary.newTopicsPerWeek} por semana; el último lo estudias el ${formatDate(summary.firstPassEndKey)}.`
              : ""}
          </p>
          <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {[
              ["Temas nuevos", summary.newTopics],
              ["Repasos", summary.reviews],
              ["Prácticos", summary.practicals],
              ["Simulacros", summary.simulations],
            ].map(([label, value]) => (
              <li className="rounded-2xl bg-slate-50 px-3.5 py-3" key={label}>
                <p className="font-display text-2xl leading-tight font-extrabold text-slate-950 tabular-nums">
                  {value}
                </p>
                <p className="text-sm font-medium text-slate-500">{label}</p>
              </li>
            ))}
          </ul>
          <p className="rounded-xl bg-slate-50 px-3.5 py-2.5 text-[15px] leading-6 font-medium text-slate-700">
            Repasos: cada tema vuelve a la semana de estudiarlo y después
            cada {summary.reviewDays.far} días ({summary.reviewDays.mid} en
            los últimos tres meses y {summary.reviewDays.last} en el último
            mes).{" "}
            {summary.timed
              ? "Cada sesión tiene su hora dentro de tus franjas."
              : "Pon tus franjas de estudio en Ajustes y cada sesión saldrá con su hora."}{" "}
            <Link className="font-bold text-violet-700 underline" href="/ajustes">
              Cambiarlo en Ajustes
            </Link>
          </p>
          {/* No "you will not make it" warning: each opositor decides their
              time (Silvia, 27 November). Only what the plan left out. */}
          {summary.topicsLeftForLater > 0 ? (
            <p className="rounded-xl bg-slate-50 px-3.5 py-2.5 text-[15px] leading-6 font-medium text-slate-700">
              {summary.topicsLeftForLater === 1
                ? "1 tema no cabe todavía en el calendario."
                : `${summary.topicsLeftForLater} temas no caben todavía en el calendario.`}{" "}
              Recalcula el plan cuando avances y entrarán.
            </p>
          ) : null}
          {summary.practicalsLeftOut ? (
            <p className="rounded-xl bg-slate-50 px-3.5 py-2.5 text-[15px] leading-6 font-medium text-slate-700">
              Ninguna semana tiene hueco para un práctico entero. Si quieres
              prácticos en el plan, amplía tus franjas en Ajustes.
            </p>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
