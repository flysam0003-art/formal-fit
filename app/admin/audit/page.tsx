import { redirect } from "next/navigation"
import { PhaseOneScreen } from "@/components/waseet/phase-one"
import { createClient } from "@/lib/supabase/server"

export const dynamic = "force-dynamic"
export const metadata = { title: "سجل التدقيق | وسيط" }

export default async function AuditPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/auth?next=/admin/audit")
  if (user.app_metadata?.platform_role !== "admin") redirect("/workspace")
  return <PhaseOneScreen screen="audit" />
}
