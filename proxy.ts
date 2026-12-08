import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

const privatePaths = [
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
];

const authPaths = ["/login", "/register"];

function matchesPath(pathname: string, paths: string[]) {
  return paths.some((path) => pathname === path || pathname.startsWith(`${path}/`));
}

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value);
          });
          response = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set(name, value, options);
          });
        },
      },
    },
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = request.nextUrl;
  const isPrivatePath = matchesPath(pathname, privatePaths);
  const isAuthPath = matchesPath(pathname, authPaths);

  if (isPrivatePath && !user) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/login";
    redirectUrl.search = "";
    return NextResponse.redirect(redirectUrl);
  }

  // While the site is in teaser mode nobody new can register.
  if (process.env.NEXT_PUBLIC_SITE_MODE === "teaser" && matchesPath(pathname, ["/register"])) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/";
    redirectUrl.search = "";
    return NextResponse.redirect(redirectUrl);
  }

  if (isAuthPath && user) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/dashboard";
    redirectUrl.search = "";
    return NextResponse.redirect(redirectUrl);
  }

  return response;
}

export const config = {
  matcher: [
    "/login",
    "/register",
    "/onboarding/:path*",
    "/dashboard/:path*",
    "/hoy/:path*",
    "/temas/:path*",
    "/practicos/:path*",
    "/calendario/:path*",
    "/progreso/:path*",
    "/sorteo/:path*",
    "/simulacro/:path*",
    "/parte-b/:path*",
    "/clasificacion/:path*",
    "/temarios/:path*",
    "/pro/:path*",
    "/sugerencias/:path*",
    "/ajustes/:path*",
    "/admin/:path*",
  ],
};
