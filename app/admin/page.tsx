import { redirect } from "next/navigation"
import { AdminPanel, type AdminServiceRequest, type AdminTrade } from "@/components/waseet/admin-panel"
import { createAdminClient } from "@/lib/supabase/admin"
import { createClient } from "@/lib/supabase/server"

export const dynamic = "force-dynamic"

export default async function AdminPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/auth?next=/admin")
  if (user.app_metadata?.platform_role !== "admin") redirect("/")

  const admin = createAdminClient()
  const [{ data: trades, error: tradeError }, { data: serviceRequests, error: serviceError }] = await Promise.all([
    admin.from("trade_requests").select("id, user_id, matched_request_id, trade_type, product_name, quantity_mt, origin_country, destination_port, target_price, notes, status, created_at").order("created_at", { ascending: false }).limit(250),
    admin.from("service_requests").select("id, user_id, service_slug, service_title, details, status, created_at").order("created_at", { ascending: false }).limit(250),
  ])
  if (tradeError || serviceError) throw new Error("تعذر تحميل الطلبات الإدارية.")

  const userIds = [...new Set([...(trades ?? []).map((trade) => trade.user_id), ...(serviceRequests ?? []).map((request) => request.user_id)])]
  const { data: profiles } = userIds.length ? await admin.from("profiles").select("id, display_name, account_type").in("id", userIds) : { data: [] }
  const names = new Map((profiles ?? []).map((profile) => [profile.id, profile.display_name]))
  const products = new Map((trades ?? []).map((trade) => [trade.id, trade.product_name]))
  const items = (trades ?? []).map((trade) => ({
    ...trade,
    display_name: names.get(trade.user_id) ?? "مستخدم",
    matched_offer_name: trade.matched_request_id ? products.get(trade.matched_request_id) ?? "عرض غير متاح" : null,
  })) as AdminTrade[]
  const serviceItems = (serviceRequests ?? []).map((request) => ({ ...request, display_name: names.get(request.user_id) ?? "مستخدم" })) as AdminServiceRequest[]

  return <AdminPanel initialTrades={items} initialServiceRequests={serviceItems} />
}
