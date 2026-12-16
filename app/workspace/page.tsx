import { redirect } from "next/navigation"
import { Workspace, type TradeRequest } from "@/components/waseet/workspace"
import { ServiceMarketplace, type ServiceListing, type ServiceRequest } from "@/components/waseet/service-marketplace"
import { cms } from "@/lib/cms"
import { createClient } from "@/lib/supabase/server"

export const dynamic = "force-dynamic"

export default async function HomePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/auth?next=/workspace")

  const [{ data: profile }, { data: requests }, { data: serviceRequests }] = await Promise.all([
    supabase.from("profiles").select("display_name, account_type").eq("id", user.id).maybeSingle(),
    supabase.from("trade_requests").select("id, trade_type, product_name, quantity_mt, origin_country, destination_port, target_price, status, created_at").eq("user_id", user.id).order("created_at", { ascending: false }).limit(50),
    supabase.from("service_requests").select("id, service_title, status, created_at").eq("user_id", user.id).order("created_at", { ascending: false }).limit(50),
  ])

  if (!profile) return <main className="mx-auto max-w-xl px-5 py-24 text-center"><h1 className="text-xl font-bold">تعذر تحميل ملف الحساب</h1><p className="mt-3 text-sm text-muted">سجّل الخروج ثم أعد الدخول، أو تواصل مع فريق وسيط.</p></main>

  const entries = await cms.getEntries("services")
  const services = entries.filter((entry) => entry.data.status === "published").map((entry) => ({
    slug: entry.slug,
    title: entry.data.title,
    description: entry.data.description,
    category: entry.data.category,
    provider: entry.data.provider,
    priceLabel: entry.data.priceLabel,
    rating: entry.data.rating,
  })) as ServiceListing[]

  return <Workspace
    name={profile.display_name}
    accountType={profile.account_type}
    requests={(requests ?? []) as TradeRequest[]}
    isAdmin={user.app_metadata?.platform_role === "admin"}
    serviceRequestsCount={(serviceRequests ?? []).length}
    serviceMarketplace={<ServiceMarketplace services={services} requests={(serviceRequests ?? []) as ServiceRequest[]} />}
  />
}
