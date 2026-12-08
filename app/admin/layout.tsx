import type { Metadata } from "next"

import { AdminShell } from "@/features/admin/components/admin-shell"
import { NO_INDEX } from "@/lib/seo"

// The prayer minister's pages: never listed by search engines.
export const metadata: Metadata = { robots: NO_INDEX }

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return <AdminShell>{children}</AdminShell>
}
