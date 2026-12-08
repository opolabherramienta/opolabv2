"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

// Tells the server "this page was opened" so the admin panel can show how
// many visits there are. No cookie and nothing that identifies the visitor:
// just the page and, on arrival, the site the visit came from.
export function VisitBeacon() {
  const pathname = usePathname();
  const arrived = useRef(false);

  useEffect(() => {
    if (!pathname) return;

    // Work on the developer's machine is not a visit.
    if (["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname)) return;

    let source = "";

    if (!arrived.current) {
      arrived.current = true;

      const campaign = new URLSearchParams(window.location.search).get("utm_source");

      if (campaign) {
        source = campaign;
      } else if (document.referrer) {
        try {
          const host = new URL(document.referrer).hostname;

          if (host !== window.location.hostname) source = host;
        } catch {
          // An unreadable referrer counts as "unknown".
        }
      }
    }

    const body = JSON.stringify({ path: pathname, source });

    try {
      if (!navigator.sendBeacon?.("/api/visita", body)) {
        void fetch("/api/visita", { method: "POST", body, keepalive: true }).catch(() => {});
      }
    } catch {
      // Counting visits must never break a page.
    }
  }, [pathname]);

  return null;
}
