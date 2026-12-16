import { NextResponse, type NextRequest } from "next/server"
import { hasSameOrigin } from "@/lib/security"
import { z } from "zod"
import { cms } from "@/lib/cms"
import { createClient } from "@/lib/supabase/server"

const requestSchema = z.object({
  serviceSlug: z.string().regex(/^[a-z0-9-]{1,100}$/),
  details: z.string().trim().min(10).max(2000),
}).strict()

export async function POST(request: NextRequest) {
  if (!hasSameOrigin(request)) {
    return NextResponse.json({ message: "الطلب غير صالح." }, { status: 403 })
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ message: "انتهت جلستك. سجّل الدخول ثم أعد المحاولة." }, { status: 401 })

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ message: "بيانات الطلب غير صالحة." }, { status: 400 })
  }

  const parsed = requestSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ message: "أدخل تفاصيل صحيحة للخدمة المطلوبة." }, { status: 400 })

  const service = await cms.getEntry("services", parsed.data.serviceSlug)
  if (!service || service.data.status !== "published") {
    return NextResponse.json({ message: "هذه الخدمة غير متاحة حالياً." }, { status: 404 })
  }

  const { data, error } = await supabase.from("service_requests").insert({
    user_id: user.id,
    service_slug: service.slug,
    service_title: service.data.title,
    details: parsed.data.details,
  }).select("id, status, created_at").single()

  if (error || !data) return NextResponse.json({ message: "تعذر حفظ الطلب. حاول مجدداً." }, { status: 500 })
  return NextResponse.json({ success: true, request: data }, { status: 201 })
}
