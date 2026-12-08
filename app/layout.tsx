import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";
import { siteName, siteUrl } from "@/lib/site";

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
  title: "OpoLab · Organiza tu oposición docente",
  description: "Ordena tu temario, tus prácticos y tus semanas de estudio para llegar al examen de oposición sabiendo cómo vas.",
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
      <body className="min-h-full">{children}</body>
    </html>
  );
}
