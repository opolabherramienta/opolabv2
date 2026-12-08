import { Ball } from "@/components/ui/Ball";

// What OpoLab costs, said the same way on both public pages (before and after
// opening) and in the welcome email (lib/email/welcome.ts). Decided on 8
// December 2026: it opens free; the paid plan comes later, with the Coach.
export function PricingNote({ tense }: { tense: "future" | "present" }) {
  const free =
    tense === "future"
      ? "El planificador será gratis: temas, plan, calendario, sorteo, simulacros y la segunda prueba."
      : "El planificador es gratis: temas, plan, calendario, sorteo, simulacros y la segunda prueba.";

  return (
    <section className="mx-auto w-full max-w-6xl px-5 pb-16 sm:pb-20">
      <div className="edge grid grid-cols-1 items-center gap-6 p-6 sm:p-8 md:grid-cols-[auto_1fr]">
        <Ball number={0} size="xl" state="studied" />
        <div>
          <h2 className="text-2xl font-extrabold text-slate-950 sm:text-3xl">¿Y cuánto cuesta?</h2>
          <p className="mt-2 max-w-2xl text-base leading-7 text-slate-600">
            {free} Más adelante llegará OpoLab Pro, de pago, con un Coach para ensayar la exposición.
            Todavía no tiene precio; lo contaremos antes de que salga, y lo gratis seguirá siéndolo.
          </p>
        </div>
      </div>
    </section>
  );
}
