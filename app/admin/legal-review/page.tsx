import { redirect } from "next/navigation"
import { PhaseOneScreen } from "@/components/waseet/phase-one"
import { createClient } from "@/lib/supabase/server"

export const dynamic = "force-dynamic"
export const metadata = { title: "المراجعة القانونية | وسيط", description: "سجل مراجعة قانونية تجريبي يسبق إرسال العقود." }

export default async function LegalReviewPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/auth?next=/admin/legal-review")
  if (user.app_metadata?.platform_role !== "admin") redirect("/workspace")
  return <PhaseOneScreen screen="legal-review" />
}
