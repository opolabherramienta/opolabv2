import type { Metadata } from "next";
import { Teaser } from "@/components/landing/teaser";

export const metadata: Metadata = {
  title: "OpoLab · Planificador de oposiciones de Secundaria",
  description:
    "Planificador para opositores a profesorado de Secundaria: tu temario oficial en bolas, un plan de estudio que se hace solo y repasos cuando toca. Abrimos en enero de 2027: apúntate y entra antes que nadie.",
  // Same page as the home while the site is in "próximamente": Google
  // should keep only the home.
  alternates: { canonical: "/" },
  robots: { index: false, follow: true },
};

export default function ProximamentePage() {
  return <Teaser />;
}
