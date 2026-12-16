import { redirect } from "next/navigation"
import { PhaseOneScreen } from "@/components/waseet/phase-one"
import { createClient } from "@/lib/supabase/server"

export const dynamic = "force-dynamic"
export const metadata = { title: "مسار الصفقات | وسيط", description: "لوحة تجريبية لإدارة الصفقات حسب مرحلة سير العمل." }

export default async function TradeDeskDealsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/auth?next=/admin/deals")
  if (user.app_metadata?.platform_role !== "admin") redirect("/workspace")
  return <PhaseOneScreen screen="admin-deals" />
}
