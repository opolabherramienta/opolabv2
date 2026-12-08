import type { ReactNode } from "react";
import { Ball } from "@/components/ui/Ball";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";

type StoreTeaserProps = {
  specialtyName: string | null;
  /** True when the user already asked to be told. */
  interested: boolean;
  /** False while the SQL of fase F has not been run: nothing can be noted. */
  available: boolean;
  failed?: boolean;
  /** Null when there is no WhatsApp number set. */
  whatsappUrl: string | null;
  /** The form that notes or removes the interest (a server action in the app). */
  action?: (formData: FormData) => void | Promise<void>;
};

const ideas: Array<{ title: string; text: string; ball: ReactNode }> = [
  {
    title: "De tu especialidad",
    text: "Los temas de tu temario oficial, con el mismo número que tus bolas.",
    ball: <Ball number={1} state="studied" />,
  },
  {
    title: "Dentro de tu plan",
    text: "Cada tema, en su ficha: lo abres desde el plan el día que te toca.",
    ball: <Ball number={2} state="started" />,
  },
  {
    title: "Tú dices por dónde empezamos",
    text: "Empezaremos por las especialidades con más gente apuntada.",
    ball: <Ball number={3} state="mastered" />,
  },
];

// "Vender temas" (fase F): for now, only a look at what is coming and two
// ways to raise a hand. Selling them for real comes with the payments.
export function StoreTeaser({
  action,
  available,
  failed = false,
  interested,
  specialtyName,
  whatsappUrl,
}: StoreTeaserProps) {
  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-boli px-6 py-8 text-white shadow-[0_6px_0_var(--color-boli-edge)] sm:px-10 sm:py-10">
        <span className="inline-flex rounded-full bg-subrayador px-3 py-1 text-xs font-extrabold tracking-wide text-slate-900 uppercase">
          Próximamente
        </span>
        <h2 className="mt-4 max-w-2xl font-display text-3xl font-extrabold sm:text-4xl">
          Temas desarrollados, listos para estudiar
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-white/90">
          Hoy OpoLab te organiza el temario{specialtyName ? ` de ${specialtyName}` : ""}. Lo siguiente es
          dártelo ya desarrollado, para que no tengas que escribir cada tema desde cero. Todavía no
          están: dinos que los quieres y te avisamos el día que lleguen los de tu especialidad.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {!available ? (
            <p className="rounded-xl bg-white/15 px-4 py-2.5 text-sm font-semibold">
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
            <form action={action}>
              <input name="interested" type="hidden" value="1" />
              <Button size="lg" type="submit" variant="light">
                Avísame cuando estén
              </Button>
            </form>
          )}
          {whatsappUrl ? (
            <a
              className="inline-flex h-13 items-center justify-center gap-2 rounded-xl border-2 border-white/45 bg-white/10 px-6 text-base font-bold text-white transition-colors hover:bg-white/20"
              href={whatsappUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              Pregúntanos por WhatsApp
            </a>
          ) : null}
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
        haya temas de tu especialidad, y puedes quitarte cuando quieras.
        {whatsappUrl ? " Si nos escribes por WhatsApp, verás nuestro número y nosotros el tuyo." : ""}
      </p>
    </div>
  );
}
