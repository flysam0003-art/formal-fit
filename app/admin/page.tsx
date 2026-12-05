import { redirect } from "next/navigation"
import { AdminPanel, type AdminTrade } from "@/components/waseet/admin-panel"
import { createAdminClient } from "@/lib/supabase/admin"
import { createClient } from "@/lib/supabase/server"

export const dynamic = "force-dynamic"

export default async function AdminPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/auth?next=/admin")
  if (user.app_metadata?.platform_role !== "admin") redirect("/")

  const admin = createAdminClient()
  const { data: trades, error } = await admin.from("trade_requests")
    .select("id, user_id, trade_type, product_name, quantity_mt, origin_country, destination_port, target_price, notes, status, created_at")
    .order("created_at", { ascending: false }).limit(250)
  if (error) throw new Error("تعذر تحميل الطلبات الإدارية.")

  const userIds = [...new Set((trades ?? []).map((trade) => trade.user_id))]
  const { data: profiles } = userIds.length ? await admin.from("profiles").select("id, display_name, account_type").in("id", userIds) : { data: [] }
  const names = new Map((profiles ?? []).map((profile) => [profile.id, profile.display_name]))
  const items = (trades ?? []).map((trade) => ({ ...trade, display_name: names.get(trade.user_id) ?? "مستخدم" })) as AdminTrade[]

  return <AdminPanel initialTrades={items} />
}
