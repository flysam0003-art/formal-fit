import { NextResponse, type NextRequest } from "next/server"
import { hasSameOrigin } from "@/lib/security"
import { z } from "zod"
import { createClient } from "@/lib/supabase/server"

const interestSchema = z.object({ offerId: z.string().uuid() }).strict()

export async function POST(request: NextRequest) {
  if (!hasSameOrigin(request)) {
    return NextResponse.json({ message: "الطلب غير صالح." }, { status: 403 })
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ message: "سجّل الدخول أولاً." }, { status: 401 })

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ message: "بيانات الطلب غير صالحة." }, { status: 400 })
  }
  const parsed = interestSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ message: "العرض المحدد غير صالح." }, { status: 400 })

  const [{ data: profile }, { data: offer, error: offerError }] = await Promise.all([
    supabase.from("profiles").select("account_type").eq("id", user.id).maybeSingle(),
    supabase.from("marketplace_seller_offers").select("id, product_name, quantity_mt, origin_country, destination_port, target_price").eq("id", parsed.data.offerId).maybeSingle(),
  ])

  if (profile?.account_type !== "buyer") {
    return NextResponse.json({ message: "إنشاء طلب شراء متاح لحساب المشتري فقط." }, { status: 403 })
  }
  if (offerError || !offer) return NextResponse.json({ message: "العرض لم يعد متاحاً." }, { status: 404 })

  const { data: trade, error } = await supabase.from("trade_requests").insert({
    user_id: user.id,
    account_type: "buyer",
    trade_type: "buy",
    matched_request_id: offer.id,
    product_name: offer.product_name,
    quantity_mt: offer.quantity_mt,
    origin_country: offer.origin_country,
    destination_port: offer.destination_port,
    target_price: null,
    notes: "طلب تواصل بشأن عرض بيع معتمد في سوق وسيط.",
  }).select("id, matched_request_id, status, created_at").single()

  if (error?.code === "23505") {
    return NextResponse.json({ message: "سبق أن أرسلت طلب تواصل بشأن هذا العرض. يمكنك متابعة الطلب من مساحة الأعمال." }, { status: 409 })
  }
  if (error || !trade) return NextResponse.json({ message: "تعذر حفظ طلب التواصل. حاول مجدداً." }, { status: 500 })
  return NextResponse.json({ success: true, request: trade }, { status: 201 })
}
