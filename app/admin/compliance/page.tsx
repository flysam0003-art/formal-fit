import { redirect } from "next/navigation"
import { AdminOperations } from "@/components/waseet/admin-operations"
import { createClient } from "@/lib/supabase/server"

export const dynamic = "force-dynamic"
export const metadata = { title: "مراجعة الامتثال | وسيط" }

export default async function CompliancePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/auth?next=/admin/compliance")
  if (user.app_metadata?.platform_role !== "admin") redirect("/workspace")
  return <AdminOperations mode="compliance" />
}
