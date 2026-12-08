import type { Metadata } from "next";
import Link from "next/link";
import { PublicDraw } from "@/components/draw/public-draw";
import { PublicFrame } from "@/components/temario/PublicFrame";
import { chanceOfOwnTopic, formatChance, topicsForChance } from "@/lib/exam/draw";
import { parsePublicTopics } from "@/lib/exam/public-draw";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Calculadora de bolas de oposiciones: cuántos temas estudiar · OpoLab",
  description:
    "Calcula la probabilidad de que en el sorteo de la oposición salga al menos un tema de los que llevas, según los temas del temario y las bolas que saca el tribunal. Gira el bombo y pruébalo.",
  alternates: { canonical: "/calculadora-de-bolas" },
};

type Props = { searchParams: Promise<{ temas?: string | string[] }> };

const examples = [3, 4, 5].map((balls) => ({
  balls,
  rows: [15, 20, 25, 30, 40].map((chosen) => ({
    chosen,
    chance: formatChance(chanceOfOwnTopic(75, chosen, balls)),
  })),
  for90: topicsForChance(75, balls, 0.9),
}));

export default async function CalculadoraDeBolasPage({ searchParams }: Props) {
  const total = parsePublicTopics((await searchParams).temas);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Calculadora de bolas de oposiciones",
    url: `${siteUrl}/calculadora-de-bolas`,
    description:
      "Calcula la probabilidad de que en el sorteo de una oposición salga al menos un tema de los que se han estudiado.",
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web",
    inLanguage: "es-ES",
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  };

  return (
    <PublicFrame closing="Y ahora, que OpoLab te organice esos temas." wide>
      <h1 className="max-w-4xl text-3xl font-extrabold text-slate-950 sm:text-5xl">
        Calculadora de bolas: ¿cuántos temas estudiar para la oposición?
      </h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
        En el examen el tribunal saca unas pocas bolas del bombo y tú eliges uno de los temas que
        salen. Di cuántos temas tiene tu temario y cuántos llevas, pon las bolas que saca tu
        tribunal y gira el bombo: verás qué probabilidad tienes de que salga al menos uno de los
        tuyos.
      </p>

      <div className="mt-8">
        <PublicDraw initialTotal={total} />
      </div>

      <section className="mt-12 max-w-3xl">
        <h2 className="text-2xl font-extrabold text-slate-950 sm:text-3xl">Cómo se hace la cuenta</h2>
        <p className="mt-3 text-base leading-7 text-slate-600">
          Si el temario tiene T temas, llevas E y el tribunal saca N bolas al azar, la probabilidad
          de que <strong className="text-slate-950">no</strong> salga ninguno de los tuyos es la de
          que las N bolas caigan entre los T − E temas que no llevas. La probabilidad de que salga
          al menos uno es 1 menos eso: 1 − C(T − E, N) / C(T, N), donde C son las combinaciones.
        </p>
        <p className="mt-3 text-base leading-7 text-slate-600">
          No todas las comunidades sacan las mismas bolas: en Castilla-La Mancha son 4. Míralo en
          tu convocatoria.
        </p>

        <h2 className="mt-10 text-2xl font-extrabold text-slate-950 sm:text-3xl">
          Ejemplos con un temario de 75 temas
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {examples.map((example) => (
            <div className="edge p-5" key={example.balls}>
              <h3 className="text-lg font-extrabold text-slate-950">Con {example.balls} bolas</h3>
              <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
                {example.rows.map((row) => (
                  <li className="flex justify-between gap-3" key={row.chosen}>
                    <span>{row.chosen} temas</span>
                    <span className="font-bold text-slate-900 tabular-nums">{row.chance}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm font-semibold text-slate-700">
                Para un 90 %: {example.for90} temas
              </p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-base leading-7 text-slate-600">
          ¿No sabes cuántos temas tiene el tuyo? Míralo en{" "}
          <Link className="font-bold text-violet-700 underline" href="/temario">
            los temarios de las 69 especialidades de Secundaria
          </Link>
          .
        </p>
      </section>

      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        type="application/ld+json"
      />
    </PublicFrame>
  );
}
