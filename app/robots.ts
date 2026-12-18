import type { MetadataRoute } from "next"

import { isDemoApi } from "@/lib/config/demo"
import { SITE_URL } from "@/lib/seo"

/** Public pages are open to search engines; private and admin areas are not. */
export default function robots(): MetadataRoute.Robots {
  // A demo preview is for testing, not for search results.
  if (isDemoApi) return { rules: { userAgent: "*", disallow: "/" } }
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
