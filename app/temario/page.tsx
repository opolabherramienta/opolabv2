import type { Metadata } from "next";
import Link from "next/link";
import { PublicFrame } from "@/components/temario/PublicFrame";
import { publicSyllabuses, syllabusesByGroup, syllabusPath } from "@/lib/specialties/public";
import { siteUrl } from "@/lib/site";

const total = publicSyllabuses.reduce((sum, syllabus) => sum + syllabus.topics.length, 0);
// "4.755": Spanish only groups from five digits on, and the home page writes it with the dot.
const totalLabel = String(total).replace(/\B(?=(\d{3})+$)/g, ".");

export const metadata: Metadata = {
  title: "Temarios de oposiciones de Secundaria: las 69 especialidades · OpoLab",
  description: `Los temarios oficiales de las oposiciones a profesorado de Secundaria: ${publicSyllabuses.length} especialidades y ${totalLabel} temas, con la lista completa de temas de cada una y cuántos estudiar para que te salga uno.`,
  alternates: { canonical: "/temario" },
};

export default function TemariosPage() {
  const groups = syllabusesByGroup();
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Temarios de oposiciones de Secundaria",
    url: `${siteUrl}/temario`,
    inLanguage: "es-ES",
    hasPart: publicSyllabuses.map((syllabus) => ({
      "@type": "WebPage",
      name: `Temario de oposiciones de ${syllabus.name}`,
      url: `${siteUrl}${syllabusPath(syllabus.slug)}`,
    })),
  };

  return (
    <PublicFrame closing="Elige tu especialidad y organiza su temario.">
      <h1 className="text-3xl font-extrabold text-slate-950 sm:text-5xl">
        Temarios de oposiciones de Secundaria
      </h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
        Los temarios oficiales de las oposiciones a profesorado de Secundaria:{" "}
        {publicSyllabuses.length} especialidades y {totalLabel} temas. Elige la
        tuya para ver la lista completa de temas y cuántos tendrías que estudiar para que en el
        sorteo te salga al menos uno.
      </p>

      <div className="mt-10 space-y-8">
        {groups.map((group) => (
          <section key={group.id}>
            <h2 className="text-xl font-extrabold text-slate-950">{group.label}</h2>
            <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {group.items.map((syllabus) => (
                <li key={syllabus.slug}>
                  <Link
                    className="edge flex min-h-12 items-center justify-between gap-3 px-4 py-3 font-bold text-slate-900 hover:text-violet-700"
                    href={syllabusPath(syllabus.slug)}
                  >
                    <span>{syllabus.name}</span>
                    <span className="shrink-0 text-sm font-semibold text-slate-500 tabular-nums">
                      {syllabus.topics.length} temas
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        type="application/ld+json"
      />
    </PublicFrame>
  );
}
