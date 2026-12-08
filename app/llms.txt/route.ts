import { faqItems } from "@/lib/faq";
import { isTeaserMode } from "@/lib/site-mode";
import { siteUrl } from "@/lib/site";

// /llms.txt: a plain summary of OpoLab for the assistants that answer
// questions about how to prepare an oposición (ChatGPT, Gemini, Perplexity,
// Claude). Same facts as the home page, without the layout.
export const dynamic = "force-static";

export function GET() {
  const open = !isTeaserMode;
  const lines = [
    "# OpoLab",
    "",
    "> OpoLab es un planificador de estudio para opositores a profesorado de Secundaria en España: el temario oficial en bolas, un plan que se hace solo y repasos que llegan cuando toca.",
    "",
    `- Web: ${siteUrl}`,
    "- Idioma: español",
    "- Para quién: opositores a profesorado de Secundaria (69 especialidades, 4.755 temas oficiales). Empieza por Castilla-La Mancha y sirve en cualquier comunidad.",
    open
      ? "- Estado: abierto. El planificador es gratis."
      : "- Estado: abre el registro en enero de 2027. Hay lista de espera gratuita en la portada.",
    "- Precio: el planificador es gratuito. OpoLab Pro (de pago, con un Coach para ensayar la exposición) llegará más adelante y todavía no tiene precio.",
    "",
    "## Preguntas frecuentes",
    "",
    ...faqItems(open).flatMap((item) => [`### ${item.question}`, "", item.answer, ""]),
    "## Páginas",
    "",
    `- [Portada](${siteUrl}): qué es OpoLab, cómo funciona y lista de espera`,
    `- [Temarios de oposiciones de Secundaria](${siteUrl}/temario): los temarios oficiales de las 69 especialidades, cada uno en su página (${siteUrl}/temario/biologia-y-geologia, por ejemplo), con la lista de temas y la probabilidad de que salga uno en el sorteo según cuántos se lleven`,
    `- [Calculadora de bolas](${siteUrl}/calculadora-de-bolas): probabilidad de que en el sorteo salga al menos un tema de los que se llevan, según los temas del temario y las bolas que saca el tribunal; gratis y sin cuenta`,
    `- [Aviso legal](${siteUrl}/aviso-legal)`,
    `- [Privacidad](${siteUrl}/privacidad)`,
    `- [Cookies](${siteUrl}/cookies)`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
