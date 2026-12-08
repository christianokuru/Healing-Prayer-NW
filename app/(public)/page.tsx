import type { Metadata } from "next"

import { HomePage } from "@/features/home/components/home-page"
import { jsonLdString, ministryJsonLd, publicPageMetadata } from "@/lib/seo"

export const metadata: Metadata = publicPageMetadata({
  title: "Healing Prayer Northwest · Free healing prayer in Calgary",
  absoluteTitle: true,
  path: "/",
})

export default function Page() {
  return (
    <>
      {/* Who the ministry is, where and when it meets, for search engines. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(ministryJsonLd()) }} />
      <HomePage />
    </>
  )
}
