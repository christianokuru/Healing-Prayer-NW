import type { MetadataRoute } from "next"

import { PUBLIC_PAGES, SITE_URL } from "@/lib/seo"

/** The public pages, so search engines find them quickly. */
export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_PAGES.map(({ path, priority, changeFrequency }) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    changeFrequency,
    priority,
  }))
}
