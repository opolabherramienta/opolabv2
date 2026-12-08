import { faqItems } from "@/lib/faq";
import { siteName, siteUrl } from "@/lib/site";

const summary =
  "Planificador de estudio para opositores a profesorado de Secundaria: el temario oficial en bolas, un plan que se hace solo y repasos que llegan cuando toca.";

/**
 * What the home page tells search engines about OpoLab in their own
 * format (schema.org): who it is, what kind of tool, and the questions
 * and answers that are also printed on the page.
 */
export function homeStructuredData(open: boolean) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organizacion`,
        name: siteName,
        url: siteUrl,
        logo: `${siteUrl}/logo-opolab.png`,
        description: summary,
        areaServed: "ES",
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#web`,
        name: siteName,
        url: siteUrl,
        inLanguage: "es-ES",
        publisher: { "@id": `${siteUrl}/#organizacion` },
      },
      {
        "@type": "WebApplication",
        "@id": `${siteUrl}/#app`,
        name: siteName,
        url: siteUrl,
        description: summary,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web",
        inLanguage: "es-ES",
        audience: { "@type": "EducationalAudience", educationalRole: "Opositor a profesorado de Secundaria" },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "EUR",
          availability: open ? "https://schema.org/InStock" : "https://schema.org/PreOrder",
        },
        publisher: { "@id": `${siteUrl}/#organizacion` },
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/#preguntas`,
        mainEntity: faqItems(open).map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };
}
