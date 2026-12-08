import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";
import { VisitBeacon } from "@/components/analytics/VisitBeacon";
import { siteName, siteUrl } from "@/lib/site";
import { Analytics } from "@vercel/analytics/next";

const display = Bricolage_Grotesque({
  variable: "--font-opolab-display",
  subsets: ["latin"],
});

const body = Figtree({
  variable: "--font-opolab-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // Makes the address of the share picture absolute, as link previews need.
  metadataBase: new URL(siteUrl),
  openGraph: { siteName, locale: "es_ES", type: "website" },
  twitter: { card: "summary_large_image" },
  title: "OpoLab · Planificador de oposiciones de Secundaria",
  description:
    "Planificador para opositores a profesorado de Secundaria: tu temario oficial en bolas, un plan de estudio que se hace solo y repasos cuando toca.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        {children}
        <VisitBeacon />
        <Analytics />
      </body>
    </html>
  );
}
