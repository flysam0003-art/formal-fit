import { timingSafeEqual } from "node:crypto"
import { NextResponse, type NextRequest } from "next/server"
import { hasSameOrigin } from "@/lib/security"
import { createAdminClient } from "@/lib/supabase/admin"
import { createClient } from "@/lib/supabase/server"

export async function POST(request: NextRequest) {
  if (!hasSameOrigin(request)) return NextResponse.json({ message: "الطلب غير صالح." }, { status: 403 })
  const expectedCode = process.env.PLATFORM_ADMIN_BOOTSTRAP_CODE
  if (!expectedCode || expectedCode.length < 32) return NextResponse.json({ message: "لم يكتمل إعداد رمز التأسيس الآمن في المشروع." }, { status: 503 })

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ message: "سجّل الدخول أولاً." }, { status: 401 })
  if (user.app_metadata?.platform_role === "admin") return NextResponse.json({ message: "هذا الحساب مسؤول بالفعل." }, { status: 409 })

  let submittedCode = ""
  try {
    const body = await request.json()
    submittedCode = typeof body.code === "string" ? body.code : ""
  } catch {
    return NextResponse.json({ message: "تعذر قراءة الطلب." }, { status: 400 })
  }
  const submitted = Buffer.from(submittedCode)
  const expected = Buffer.from(expectedCode)
  if (submitted.length !== expected.length || !timingSafeEqual(submitted, expected)) {
    return NextResponse.json({ message: "رمز التأسيس غير صحيح." }, { status: 401 })
  }

  const admin = createAdminClient()
  const { data: claim, error: claimError } = await admin
    .from("platform_bootstrap_state")
    .update({ claimed: true, claimed_by: user.id, claimed_at: new Date().toISOString() })
    .eq("id", true)
    .eq("claimed", false)
    .select("id")
    .maybeSingle()

  if (claimError) return NextResponse.json({ message: "تعذر إكمال التهيئة. تحقق من إعداد قاعدة البيانات." }, { status: 500 })
  if (!claim) return NextResponse.json({ message: "تم تهيئة مسؤول المنصة مسبقاً." }, { status: 409 })

  const { error: roleError } = await admin.auth.admin.updateUserById(user.id, {
    app_metadata: { ...(user.app_metadata ?? {}), platform_role: "admin" },
  })
  if (roleError) {
    await admin.from("platform_bootstrap_state").update({ claimed: false, claimed_by: null, claimed_at: null }).eq("id", true).eq("claimed", true).eq("claimed_by", user.id)
    return NextResponse.json({ message: "تعذر تفعيل صلاحية المسؤول. أعد المحاولة." }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}
