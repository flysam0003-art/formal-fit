import { NextResponse, type NextRequest } from "next/server"
import { hasSameOrigin } from "@/lib/security"
import { z } from "zod"
import { createClient } from "@/lib/supabase/server"

const tradeRequestSchema = z.object({
  product_name: z.string().trim().min(2).max(140),
  quantity_mt: z.number().finite().positive().max(999999999),
  origin_country: z.string().trim().max(100).default(""),
  destination_port: z.string().trim().max(140).default(""),
  target_price: z.number().finite().min(0).max(999999999).nullable().default(null),
  notes: z.string().trim().max(2000).default(""),
}).strict()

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

  const parsed = tradeRequestSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ message: "تحقق من تفاصيل المنتج والكمية والوجهة." }, { status: 400 })

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("account_type")
    .eq("id", user.id)
    .maybeSingle()

  if (profileError || !profile || !["buyer", "seller"].includes(profile.account_type)) {
    return NextResponse.json({ message: "تعذر التحقق من نوع حسابك. سجّل الخروج ثم أعد المحاولة." }, { status: 409 })
  }

  const accountType = profile.account_type as "buyer" | "seller"
  const { data: trade, error } = await supabase.from("trade_requests").insert({
    user_id: user.id,
    account_type: accountType,
    trade_type: accountType === "buyer" ? "buy" : "sell",
    ...parsed.data,
  }).select("id, trade_type, product_name, quantity_mt, origin_country, destination_port, target_price, status, created_at").single()

  if (error || !trade) return NextResponse.json({ message: "تعذر حفظ الطلب. حاول مجدداً." }, { status: 500 })
  return NextResponse.json({ success: true, request: trade }, { status: 201 })
}
