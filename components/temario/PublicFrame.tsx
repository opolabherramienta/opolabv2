import Link from "next/link";
import type { ReactNode } from "react";
import { LegalLinks } from "@/components/legal/LegalPage";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { isTeaserMode } from "@/lib/site-mode";

/** Where the public pages send people: the waiting list, or to register. */
export const joinHref = isTeaserMode ? "/#lista" : "/register";
export const joinLabel = isTeaserMode ? "Apúntate a la lista" : "Crear cuenta gratis";

// Frame of the public content pages (the syllabuses): header with the
// logo and the way in, the page, a closing call and the legal footer.
export function PublicFrame({
  children,
  closing,
  wide = false,
}: {
  children: ReactNode;
  closing: string;
  wide?: boolean;
}) {
  const width = wide ? "max-w-6xl" : "max-w-4xl";

  return (
    <main className="min-h-screen">
      <header className="border-b-2 border-slate-200 bg-white px-5 py-4">
        <div className={`mx-auto flex w-full ${width} items-center justify-between gap-4`}>
          <Link aria-label="OpoLab" className="inline-flex" href="/">
            <Logo height={34} />
          </Link>
          <Button href={joinHref} size="sm">
            {joinLabel}
          </Button>
        </div>
      </header>

      <div className={`mx-auto w-full ${width} px-5 py-10 sm:py-14`}>{children}</div>

      <section className="px-5 pb-14">
        <div className={`relative mx-auto w-full ${width} overflow-hidden rounded-[2rem] bg-boli px-6 py-12 text-center text-white shadow-[0_8px_0_var(--color-boli-edge)]`}>
          <span aria-hidden className="absolute -top-16 -left-10 h-48 w-48 rounded-full bg-white/10" />
          <span aria-hidden className="absolute -right-12 -bottom-20 h-56 w-56 rounded-full bg-aprobado/40" />
          <h2 className="relative mx-auto max-w-2xl text-2xl font-extrabold sm:text-4xl">{closing}</h2>
          <p className="relative mx-auto mt-3 max-w-xl text-base leading-7 text-violet-50 sm:text-lg">
            OpoLab convierte cada tema en una bola y te hace el plan de estudio: qué toca cada
            día, cuándo repasar y cómo vas. {isTeaserMode ? "Abrimos en enero de 2027." : "Es gratis."}
          </p>
          <div className="relative mt-7 flex justify-center">
            <Button href={joinHref} size="lg" variant="light">
              {joinLabel}
            </Button>
          </div>
        </div>
      </section>

      <footer className="border-t-2 border-slate-200 bg-white px-5 py-6 text-sm font-medium text-slate-500">
        <div className={`mx-auto flex w-full ${width} flex-wrap items-center justify-between gap-4`}>
          <Link className="font-bold text-violet-700" href="/temario">
            Todos los temarios
          </Link>
          <Link className="font-bold text-violet-700" href="/calculadora-de-bolas">
            Calculadora de bolas
          </Link>
          <LegalLinks />
        </div>
      </footer>
    </main>
  );
}
