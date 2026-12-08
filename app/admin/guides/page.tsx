import type { Metadata } from "next"

import { AdminGuides } from "@/features/admin/components/admin-guides"
import { AdminPage } from "@/features/auth/components/role-page"

export const metadata: Metadata = { title: "Guides" }

export default function AdminGuidesPage() {
  return (
    <AdminPage>
      <AdminGuides />
    </AdminPage>
  )
}
