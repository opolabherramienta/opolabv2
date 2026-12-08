import { isBotUserAgent, normalizeVisitPath, normalizeVisitSource } from "@/lib/admin/panel";

// Counts one visit to a page. Called by the browser on every page change
// (components/analytics/VisitBeacon.tsx). It stores a day, a page, where
// the visit came from and a number: no cookie, no address, nobody's name.
// Always answers "204, nothing to say", whether it counted or not.
export async function POST(request: Request) {
  const done = new Response(null, { status: 204 });

  if (isBotUserAgent(request.headers.get("user-agent"))) return done;

  // Only our own pages may count visits.
  const origin = request.headers.get("origin");

  if (origin && new URL(origin).host !== new URL(request.url).host) return done;

  let payload: { path?: unknown; source?: unknown };

  try {
    const body = await request.text();

    if (body.length > 600) return done;

    payload = JSON.parse(body) as typeof payload;
  } catch {
    return done;
  }

  const path = normalizeVisitPath(payload?.path);

  if (!path) return done;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) return done;

  try {
    await fetch(`${url}/rest/v1/rpc/record_page_view`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ p_path: path, p_source: normalizeVisitSource(payload?.source) }),
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });
  } catch {
    // A visit that could not be counted is not worth an error.
  }

  return done;
}
