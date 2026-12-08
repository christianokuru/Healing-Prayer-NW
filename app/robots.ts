import type { MetadataRoute } from "next"

import { SITE_URL } from "@/lib/seo"

/** Public pages are open to search engines; private and admin areas are not. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Login pages stay crawlable so search engines can see their "noindex".
      disallow: ["/admin", "/api/", "/manage/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
