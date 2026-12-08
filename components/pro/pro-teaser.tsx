import type { ReactNode } from "react";
import { Ball } from "@/components/ui/Ball";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { PRO_PRICE_OPTIONS } from "@/lib/pro/interest";

type ProTeaserProps = {
  /** True when the user already asked to be told. */
  interested: boolean;
  /** False while the SQL of fase G has not been run: nothing can be noted. */
  available: boolean;
  failed?: boolean;
  /** The form that notes or removes the interest (a server action in the app). */
  action?: (formData: FormData) => void | Promise<void>;
};

const ideas: Array<{ title: string; text: string; ball: ReactNode }> = [
  {
    title: "Te escucha exponer",
    text: "Expones en voz alta tu tema, tu unidad didáctica o la defensa de tu programación, con el reloj en marcha, como el día del examen.",
    ball: <Ball number={1} state="started" />,
  },
  {
    title: "Te dice qué mejorar",
    text: "Qué te has dejado, dónde te has alargado y cómo ordenarlo mejor. Es un compañero de ensayo, no la nota de un tribunal.",
    ball: <Ball number={2} state="studied" />,
  },
  {
    title: "Lo de hoy sigue gratis",
    text: "Temas, plan, calendario, sorteo, simulacros, Parte B y clasificación no pasan a ser de pago.",
    ball: <Ball number={3} state="mastered" />,
  },
];

// The paid plan (fase G): for now, only what it will be and a way to raise a
// hand. Charging comes after opening, when the Coach exists.
export function ProTeaser({ action, available, failed = false, interested }: ProTeaserProps) {
  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-boli px-6 py-8 text-white shadow-[0_6px_0_var(--color-boli-edge)] sm:px-10 sm:py-10">
        <span className="inline-flex rounded-full bg-subrayador px-3 py-1 text-xs font-extrabold tracking-wide text-slate-900 uppercase">
          Próximamente
        </span>
        <h2 className="mt-4 max-w-2xl font-display text-3xl font-extrabold sm:text-4xl">
          Un Coach para ensayar tu exposición
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-white/90">
          Todo lo que usas hoy en OpoLab es gratis y lo seguirá siendo. OpoLab Pro será la parte de
          pago, y su primera pieza es el Coach: expones y te dice qué mejorar. Todavía no está ni
          tiene precio: dinos que te interesa y te avisamos el día que llegue.
        </p>

        <div className="mt-6">
          {!available ? (
            <p className="inline-flex rounded-xl bg-white/15 px-4 py-2.5 text-sm font-semibold">
              Muy pronto podrás apuntarte aquí para que te avisemos.
            </p>
          ) : interested ? (
            <p
              className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-violet-700"
              role="status"
            >
              <Icon name="check" size={18} />
              Apuntado: te avisaremos por correo.
            </p>
          ) : (
            <form action={action} className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <input name="interested" type="hidden" value="1" />
              <label className="block text-sm font-semibold text-white/90">
                ¿Cuánto te parecería razonable? (opcional)
                <select
                  className="mt-1.5 block h-13 w-full rounded-xl border-0 bg-white px-3.5 text-base font-semibold text-slate-900 sm:w-72"
                  defaultValue=""
                  name="monthly_price"
                >
                  <option value="">Prefiero no decirlo</option>
                  {PRO_PRICE_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
              <Button size="lg" type="submit" variant="light">
                Avísame cuando llegue
              </Button>
            </form>
          )}
        </div>

        {failed ? (
          <p className="mt-4 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-red-700" role="alert">
            No se pudo guardar. Inténtalo de nuevo en un momento.
          </p>
        ) : null}

        {available && interested ? (
          <form action={action} className="mt-3">
            <input name="interested" type="hidden" value="0" />
            <button className="text-sm font-semibold text-white/80 underline underline-offset-2" type="submit">
              Ya no me interesa: quitarme de la lista
            </button>
          </form>
        ) : null}
      </section>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {ideas.map((idea) => (
          <Card key={idea.title}>
            {idea.ball}
            <h3 className="mt-3 text-lg font-extrabold text-slate-950">{idea.title}</h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">{idea.text}</p>
          </Card>
        ))}
      </div>

      <p className="text-sm leading-6 text-slate-500">
        Apuntarte no te compromete a nada ni cuesta nada. Solo usamos el aviso para escribirte cuando
        llegue OpoLab Pro, y lo que nos digas del precio, para decidirlo. Puedes quitarte cuando
        quieras.
      </p>
    </div>
  );
}
