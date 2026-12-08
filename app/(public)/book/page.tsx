import type { Metadata } from "next"

import { publicPageMetadata } from "@/lib/seo"

import { BookingPage } from "@/features/public/components/booking-page"
import { PublicContainer } from "@/features/public/components/public-shell"

export const metadata: Metadata = publicPageMetadata({
  title: "Book a prayer session",
  description:
    "Choose a Thursday evening and a time for a free, 30-minute healing prayer session at Alberta Bible College, Calgary, or by Zoom. No account needed.",
  path: "/book",
})

export default function BookPage() {
  return (
    <PublicContainer>
      <BookingPage />
    </PublicContainer>
  )
}
