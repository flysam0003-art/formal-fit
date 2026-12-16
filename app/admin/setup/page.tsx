import { redirect } from "next/navigation"
import Link from "next/link"
import { AdminBootstrapForm } from "@/components/waseet/admin-bootstrap-form"
import { BrandMark } from "@/components/waseet/brand-mark"
import { createClient } from "@/lib/supabase/server"

export const dynamic = "force-dynamic"

export default async function AdminSetupPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/auth?next=/admin/setup")
  if (user.app_metadata?.platform_role === "admin") redirect("/admin")

  return <main className="flex min-h-screen items-center justify-center bg-background px-4 py-12"><section className="w-full max-w-lg rounded-2xl border border-border bg-surface p-7 shadow-xl shadow-foreground/5 sm:p-10"><div className="mb-7"><BrandMark className="w-44" /></div><Link href="/" className="text-sm font-bold text-muted hover:text-foreground">العودة إلى المنصة</Link><p className="mt-8 text-sm font-bold text-accent">إعداد لمرة واحدة</p><h1 className="mt-2 text-3xl font-extrabold">تأسيس مسؤول المنصة</h1><p className="mt-3 text-sm leading-7 text-muted">سجّل الدخول بحسابك أولاً، ثم أدخل رمز مسؤول المنصة السري المخزّن في إعدادات المشروع. يمنح هذا الرمز صلاحية المسؤول لحساب واحد فقط ولمرة واحدة؛ وتُحمى لوحة الإدارة بعد ذلك بتسجيل الدخول وصلاحية الخادم.</p><AdminBootstrapForm /></section></main>
}
