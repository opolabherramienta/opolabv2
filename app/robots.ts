import type { MetadataRoute } from "next";
import { crawlerOffLimits, siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Rules match by prefix: a bare "/pro" would also hide any public
      // page whose address starts the same. "$" means "exactly this".
      disallow: crawlerOffLimits.flatMap((path) => [`${path}$`, `${path}/`]),
    },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
