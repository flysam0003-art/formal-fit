import { redirect } from "next/navigation"
import { Workspace, type TradeRequest } from "@/components/waseet/workspace"
import { createClient } from "@/lib/supabase/server"

export const dynamic = "force-dynamic"

export default async function HomePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/auth?next=/workspace")

  const [{ data: profile }, { data: requests }] = await Promise.all([
    supabase.from("profiles").select("display_name, account_type").eq("id", user.id).maybeSingle(),
    supabase.from("trade_requests").select("id, trade_type, product_name, quantity_mt, origin_country, destination_port, target_price, matched_request_id, status, created_at").eq("user_id", user.id).order("created_at", { ascending: false }).limit(50),
  ])

  if (!profile) return <main className="mx-auto max-w-xl px-5 py-24 text-center"><h1 className="text-xl font-bold">تعذر تحميل ملف الحساب</h1><p className="mt-3 text-sm text-muted">سجّل الخروج ثم أعد الدخول، أو تواصل مع فريق وسيط.</p></main>

  return <Workspace
    name={profile.display_name}
    accountType={profile.account_type}
    requests={(requests ?? []) as TradeRequest[]}
    isAdmin={user.app_metadata?.platform_role === "admin"}
  />
}
