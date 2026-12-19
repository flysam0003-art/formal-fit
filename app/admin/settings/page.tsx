import { redirect } from "next/navigation"
import { PhaseOneScreen } from "@/components/waseet/phase-one"
import { createClient } from "@/lib/supabase/server"

export const dynamic = "force-dynamic"
export const metadata = { title: "إعدادات المنصة | وسيط", description: "إعدادات الشركة والقيم التجارية والقانونية التجريبية." }

export default async function PlatformSettingsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/auth?next=/admin/settings")
  if (user.app_metadata?.platform_role !== "admin") redirect("/workspace")
  return <PhaseOneScreen screen="settings" />
}
