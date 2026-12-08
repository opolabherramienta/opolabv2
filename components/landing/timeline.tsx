import { Ball, type BallState } from "@/components/ui/Ball";

// When OpoLab helps along a preparation: organise for free from the first
// day, rehearse with Pro near the exam, and always next to the academy or
// the tutor, not instead of them. `open` is false on the coming-soon page.
export function Timeline({ open }: { open: boolean }) {
  const steps: Array<{ when: string; title: string; body: string; state: BallState }> = [
    {
      when: "Desde el primer día",
      title: "Organiza, gratis",
      body: open
        ? "Eliges tus temas, dices tu fecha y tus franjas, y el plan se hace solo: qué toca hoy, qué repasar y cómo vas."
        : "Eliges tus temas, dices tu fecha y tus franjas, y el plan se hará solo: qué toca hoy, qué repasar y cómo vas.",
      state: "started",
    },
    {
      when: "Durante el curso",
      title: "Comprueba que llegas",
      body: "Sorteo con bombo, simulacros con reloj, la segunda prueba con sus unidades y tu racha para no soltarlo.",
      state: "studied",
    },
    {
      when: "Cerca del examen",
      title: "Ensaya con OpoLab Pro",
      body: "Más adelante, de pago: un Coach para ensayar la exposición en voz alta. Lo gratis seguirá siéndolo.",
      state: "mastered",
    },
  ];

  return (
    <section className="mx-auto w-full max-w-6xl px-5 pb-16 sm:pb-20">
      <h2 className="max-w-2xl text-3xl font-extrabold text-slate-950 sm:text-4xl">
        Contigo desde el primer día hasta el examen
      </h2>
      <p className="mt-3 max-w-2xl text-lg leading-8 text-slate-600">
        OpoLab no sustituye a tu academia ni a tu preparador: ordena lo que estudias con ellos, o
        por tu cuenta.
      </p>
      <ol className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {steps.map((step, index) => (
          <li className="edge p-6" key={step.title}>
            <Ball number={index + 1} size="lg" state={step.state} />
            <p className="mt-4 text-sm font-bold tracking-wide text-violet-700 uppercase">{step.when}</p>
            <h3 className="mt-1 text-xl font-extrabold text-slate-950">{step.title}</h3>
            <p className="mt-1.5 text-base leading-7 text-slate-600">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
