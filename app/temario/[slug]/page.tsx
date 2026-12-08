import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { joinHref, joinLabel, PublicFrame } from "@/components/temario/PublicFrame";
import { Ball } from "@/components/ui/Ball";
import { Button } from "@/components/ui/Button";
import { chanceOfOwnTopic, DEFAULT_EXAM_BALLS, formatChance, topicsForChance } from "@/lib/exam/draw";
import { contactEmail, siteUrl } from "@/lib/site";
import { findSyllabus, publicSyllabuses, syllabusPath } from "@/lib/specialties/public";

type Props = { params: Promise<{ slug: string }> };

// One page per specialty, built once: nothing here depends on who asks.
export const dynamicParams = false;

export function generateStaticParams() {
  return publicSyllabuses.map((syllabus) => ({ slug: syllabus.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const syllabus = findSyllabus((await params).slug);

  if (!syllabus) return {};

  return {
    title: `Temario de oposiciones de ${syllabus.name} (Secundaria): los ${syllabus.topics.length} temas · OpoLab`,
    description: `Los ${syllabus.topics.length} temas del temario oficial de las oposiciones de ${syllabus.name} para profesorado de Secundaria, y cuántos estudiar para que en el sorteo te salga al menos uno.`,
    alternates: { canonical: syllabusPath(syllabus.slug) },
  };
}

export default async function TemarioPage({ params }: Props) {
  const syllabus = findSyllabus((await params).slug);

  if (!syllabus) notFound();

  const total = syllabus.topics.length;
  const balls = DEFAULT_EXAM_BALLS;
  const steps = [10, 15, 20, 25, 30, 40].filter((chosen) => chosen < total);
  const targets = [0.5, 0.75, 0.9].map((target) => ({
    target,
    topics: topicsForChance(total, balls, target),
  }));
  const url = `${siteUrl}${syllabusPath(syllabus.slug)}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "OpoLab", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Temarios de Secundaria", item: `${siteUrl}/temario` },
          { "@type": "ListItem", position: 3, name: syllabus.name, item: url },
        ],
      },
      {
        "@type": "ItemList",
        name: `Temario de oposiciones de ${syllabus.name} (Secundaria)`,
        url,
        numberOfItems: total,
        itemListElement: syllabus.topics.map((title, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: title,
        })),
      },
    ],
  };
  const reportHref = `mailto:${contactEmail}?subject=${encodeURIComponent(`Errata en el temario de ${syllabus.name}`)}`;

  return (
    <PublicFrame closing={`Organiza el temario de ${syllabus.name} con OpoLab.`}>
      <nav aria-label="Estás en" className="text-sm font-semibold text-slate-500">
        <Link className="text-violet-700 hover:underline" href="/temario">
          Temarios de Secundaria
        </Link>{" "}
        / {syllabus.groupLabel}
      </nav>

      <h1 className="mt-3 text-3xl font-extrabold text-slate-950 sm:text-5xl">
        Temario de oposiciones de {syllabus.name}
      </h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
        El temario oficial de la especialidad de {syllabus.name} en las oposiciones a profesorado
        de Secundaria tiene <strong className="text-slate-950">{total} temas</strong>.
        {syllabus.norm ? ` Lo fija la ${syllabus.norm}.` : ""}
        {syllabus.community ? ` Es la especialidad propia de ${syllabus.community}.` : ""} Antes de
        empezar, comprueba en la convocatoria de tu comunidad que sigue siendo el vigente.
      </p>

      <section className="edge mt-8 p-5 sm:p-7">
        <div className="flex items-center gap-4">
          <Ball number={balls} size="lg" state="studied" />
          <h2 className="text-xl font-extrabold text-slate-950 sm:text-2xl">
            ¿Cuántos temas estudiar para que te salga uno?
          </h2>
        </div>
        <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
          Depende de cuántas bolas saque el tribunal. Con {balls} bolas
          {syllabus.community ? "" : ", como en Castilla-La Mancha,"} y los {total} temas de este
          temario, esta es la probabilidad de que salga al menos uno de los que llevas:
        </p>
        <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {steps.map((chosen) => (
            <li className="rounded-2xl border-2 border-slate-200 px-4 py-3" key={chosen}>
              <p className="text-sm font-semibold text-slate-500">Con {chosen} temas</p>
              <p className="font-display text-2xl font-extrabold text-slate-950 tabular-nums">
                {formatChance(chanceOfOwnTopic(total, chosen, balls))}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">
          {targets
            .filter((item) => item.topics !== null)
            .map((item, index) =>
              index === 0
                ? `Para llegar al ${Math.round(item.target * 100)} % hacen falta ${item.topics} temas`
                : `al ${Math.round(item.target * 100)} %, ${item.topics}`,
            )
            .join("; ")}
          .
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          <Button href={joinHref}>{joinLabel}</Button>
          <Link
            className="font-bold text-violet-700 underline underline-offset-2"
            href={`/calculadora-de-bolas?temas=${total}`}
          >
            Gira el bombo con otros números
          </Link>
        </div>
      </section>

      <h2 className="mt-10 text-2xl font-extrabold text-slate-950 sm:text-3xl">
        Los {total} temas de {syllabus.name}
      </h2>
      <ol className="mt-5 space-y-2">
        {syllabus.topics.map((title, index) => (
          <li className="flex gap-3 rounded-2xl bg-white px-4 py-3" key={index}>
            <span className="w-8 shrink-0 font-display text-lg font-extrabold text-violet-700 tabular-nums">
              {index + 1}
            </span>
            <span className="text-base leading-7 text-slate-800">{title}</span>
          </li>
        ))}
      </ol>

      <p className="mt-8 max-w-3xl text-sm leading-6 text-slate-500">
        Este temario es una transcripción del oficial y puede tener alguna errata. Si ves una errata o un tema que
        no coincide con tu convocatoria,{" "}
        <a className="font-bold text-violet-700 underline" href={reportHref}>
          dínoslo
        </a>{" "}
        y lo corregimos.
      </p>

      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        type="application/ld+json"
      />
    </PublicFrame>
  );
}
