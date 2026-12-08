import type { Metadata } from "next"

import { AuthShell } from "@/features/auth/components/auth-shell"
import { NO_INDEX } from "@/lib/seo"

// Sign-in and password pages are for the prayer minister: keep them out of search.
export const metadata: Metadata = { robots: NO_INDEX }

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return <AuthShell>{children}</AuthShell>
}
