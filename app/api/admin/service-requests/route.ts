import { NextResponse, type NextRequest } from "next/server"
import { hasSameOrigin } from "@/lib/security"
import { createAdminClient } from "@/lib/supabase/admin"
import { createClient } from "@/lib/supabase/server"

const allowedStatuses = new Set(["pending", "reviewing", "accepted", "rejected", "completed"])
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

export async function PATCH(request: NextRequest) {
  if (!hasSameOrigin(request)) return NextResponse.json({ message: "الطلب غير صالح." }, { status: 403 })
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ message: "سجّل الدخول أولاً." }, { status: 401 })
  if (user.app_metadata?.platform_role !== "admin") return NextResponse.json({ message: "ليس لديك صلاحية إدارة الطلبات." }, { status: 403 })

  let body: { id?: unknown; status?: unknown }
  try { body = await request.json() } catch { return NextResponse.json({ message: "بيانات الطلب غير صالحة." }, { status: 400 }) }
  if (typeof body.id !== "string" || !uuidPattern.test(body.id) || typeof body.status !== "string" || !allowedStatuses.has(body.status)) {
    return NextResponse.json({ message: "معرّف الطلب أو الحالة غير صالح." }, { status: 400 })
  }

  const admin = createAdminClient()
  const { data, error } = await admin.from("service_requests").update({ status: body.status, updated_at: new Date().toISOString() }).eq("id", body.id).select("id, status").maybeSingle()
  if (error) return NextResponse.json({ message: "تعذر تحديث حالة الطلب." }, { status: 500 })
  if (!data) return NextResponse.json({ message: "الطلب غير موجود." }, { status: 404 })
  return NextResponse.json({ success: true, request: data })
}
