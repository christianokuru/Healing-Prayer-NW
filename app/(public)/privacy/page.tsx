import type { Metadata } from "next"

import { MINISTRY } from "@/lib/config/ministry"
import { publicPageMetadata } from "@/lib/seo"

import { PrivacyNotice } from "@/features/public/components/privacy-notice"
import { PublicContainer } from "@/features/public/components/public-shell"

export const metadata: Metadata = publicPageMetadata({
  title: "Privacy notice",
  description: `How ${MINISTRY.name} collects, uses and protects the details you share when booking a prayer session.`,
  path: "/privacy",
})

export default function PrivacyPage() {
  return (
    <PublicContainer>
      <PrivacyNotice />
    </PublicContainer>
  )
}
