import { SugarMarket, type SellerOffer } from "@/components/waseet/sugar-market"
import { createClient } from "@/lib/supabase/server"

export const dynamic = "force-dynamic"
export const metadata = { title: "سوق السكر | وسيط", description: "عروض بيع موثقة من البائعين وطلبات شراء مرتبطة بها عبر وسيط مستقل." }

export default async function MarketPage() {
  const supabase = await createClient()
  const [{ data: { user } }, { data: offers }] = await Promise.all([
    supabase.auth.getUser(),
    supabase.from("marketplace_seller_offers").select("id, product_name, quantity_mt, origin_country, destination_port, target_price, created_at").order("created_at", { ascending: false }).limit(100),
  ])
  let accountType: "buyer" | "seller" | null = null
  if (user) {
    const { data: profile } = await supabase.from("profiles").select("account_type").eq("id", user.id).maybeSingle()
    accountType = profile?.account_type === "buyer" || profile?.account_type === "seller" ? profile.account_type : null
  }

  return <SugarMarket offers={(offers ?? []) as SellerOffer[]} accountType={accountType} />
}
