// What search engines and link previews need to know about the site.
// robots, the sitemap and the page metadata all read from here, so they
// never disagree about the address or about what is public.

/** The one address of the site. `www.opolab.net` does not exist. */
export const siteUrl = "https://opolab.net";

export const siteName = "OpoLab";

/** Where the public pages ask people to write (errata, questions). */
export const contactEmail = "opolabherramienta@gmail.com";

/** Pages anyone can read without an account: the ones worth listing. */
export const publicPages = ["/", "/temario", "/calculadora-de-bolas", "/aviso-legal", "/privacidad", "/cookies"];

/**
 * Paths crawlers have no business in: everything behind the login (the
 * same list `proxy.ts` protects; a test keeps the two in step), the links
 * that only work from an email, and the sample screens.
 */
export const crawlerOffLimits = [
  "/onboarding",
  "/dashboard",
  "/hoy",
  "/temas",
  "/practicos",
  "/calendario",
  "/progreso",
  "/sorteo",
  "/simulacro",
  "/parte-b",
  "/clasificacion",
  "/temarios",
  "/pro",
  "/sugerencias",
  "/ajustes",
  "/admin",
  "/auth",
  "/forgot-password",
  "/reset-password",
  "/dev-preview",
];
