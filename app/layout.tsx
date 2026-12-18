import type { Metadata, Viewport } from "next"
import { Inter, Newsreader } from "next/font/google"

import { AppProviders } from "@/components/providers/app-providers"
import { isDemoApi } from "@/lib/config/demo"
import { MINISTRY } from "@/lib/config/ministry"
import { SHARE_IMAGE, SITE_DESCRIPTION, SITE_URL } from "@/lib/seo"

import "lenis/dist/lenis.css"
import "./globals.css"

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
})

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz"],
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: MINISTRY.name,
    template: `%s · ${MINISTRY.name}`,
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "en_CA",
    siteName: MINISTRY.name,
    title: MINISTRY.name,
    description: SITE_DESCRIPTION,
    images: [SHARE_IMAGE],
  },
  twitter: { card: "summary_large_image", images: [SHARE_IMAGE] },
  applicationName: MINISTRY.name,
  appleWebApp: {
    capable: true,
    title: MINISTRY.shortName,
    statusBarStyle: "default",
  },
  formatDetection: { telephone: false },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f5f9fd",
  colorScheme: "light",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-CA" className={`${inter.variable} ${newsreader.variable} h-full`}>
      <body className="min-h-full">
        {isDemoApi && (
          <p className="bg-[#3a4f66] px-4 py-1.5 text-center text-[0.8125rem] text-white">
            Preview with sample data. Nothing you enter is saved online and no emails are sent.
          </p>
        )}
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  )
}
