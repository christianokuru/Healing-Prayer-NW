import type { Metadata } from "next"

import { MINISTRY, SCHEDULE } from "@/lib/config/ministry"

/**
 * The public address of the site, used for link previews, the sitemap and
 * canonical links. Set NEXT_PUBLIC_SITE_URL when the real domain is ready.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://healing-prayer-nw.vercel.app").replace(/\/+$/, "")

export const SITE_DESCRIPTION =
  "Free, 30-minute healing prayer sessions every Thursday evening at Alberta Bible College, Calgary. Experience God's love, feel the power of prayer, and be set free."

/** The picture shown when someone shares a link (WhatsApp, Facebook, texts…). */
export const SHARE_IMAGE = {
  url: "/images/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "A small prayer team gently praying with someone, beside the words: Christ, our Healer. Free, 30-minute prayer sessions every Thursday evening in Calgary.",
}

/** Public pages that search engines should find, in sitemap order. */
export const PUBLIC_PAGES = [
  { path: "/", priority: 1, changeFrequency: "monthly" },
  { path: "/book", priority: 0.9, changeFrequency: "weekly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
] as const

/**
 * Metadata for a public page: its title, description, canonical address and
 * the matching link-preview card. Next.js replaces (not merges) `openGraph`
 * per page, so every field is set here rather than relying on the layout.
 */
export function publicPageMetadata({
  title,
  description = SITE_DESCRIPTION,
  path,
  absoluteTitle,
}: {
  title: string
  description?: string
  path: string
  /** Use the title as-is, without " · Healing Prayer Northwest" after it. */
  absoluteTitle?: boolean
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_CA",
      siteName: MINISTRY.name,
      url: path,
      title: absoluteTitle ? title : `${title} · ${MINISTRY.name}`,
      description,
      images: [SHARE_IMAGE],
    },
    twitter: { card: "summary_large_image", images: [SHARE_IMAGE] },
  }
}

/** Pages that are private or only for the prayer minister. */
export const NO_INDEX: Metadata["robots"] = { index: false, follow: false }

/**
 * Structured data so search engines understand who the ministry is, where it
 * meets and when. Shown on the home page only.
 */
export function ministryJsonLd() {
  const [start] = SCHEDULE.slotTimes
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#ministry`,
    name: MINISTRY.name,
    url: SITE_URL,
    logo: `${SITE_URL}/icons/icon-512.png`,
    image: `${SITE_URL}${SHARE_IMAGE.url}`,
    description: SITE_DESCRIPTION,
    areaServed: { "@type": "City", name: "Calgary" },
    location: {
      "@type": "Place",
      name: MINISTRY.location.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: MINISTRY.location.street,
        addressLocality: "Calgary",
        addressRegion: "AB",
        postalCode: "T2K 3J6",
        addressCountry: "CA",
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "https://schema.org/Thursday",
        opens: start,
        closes: "21:00",
      },
    },
    makesOffer: {
      "@type": "Offer",
      name: "Healing prayer session",
      description: "A free, 30-minute prayer session in person or by Zoom.",
      price: 0,
      priceCurrency: "CAD",
      url: `${SITE_URL}/book`,
    },
  }
}

/** JSON-LD as a safe string for a <script> tag (no "<" can close it early). */
export const jsonLdString = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c")
