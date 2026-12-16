"use client"

import Link from "next/link"
import { BrandMark } from "@/components/waseet/brand-mark"
import { useRouter } from "next/navigation"
import { type FormEvent, type ReactNode, useMemo, useState } from "react"
import { ArrowDownLeft, ArrowUpLeft, BadgeCheck, BriefcaseBusiness, LogOut, Menu, Plus, ShieldCheck, X } from "lucide-react"
import { createClient } from "@/lib/supabase/client"

export type TradeRequest = {
  id: string
  trade_type: "buy" | "sell"
  product_name: string
  quantity_mt: number | string
  origin_country: string
  destination_port: string
  target_price: number | string | null
  status: "pending" | "reviewing" | "accepted" | "rejected" | "completed"
  created_at: string
}

type Props = { name: string; accountType: "buyer" | "seller"; requests: TradeRequest[]; isAdmin: boolean; serviceRequestsCount: number; serviceMarketplace: ReactNode }
const statusLabels: Record<TradeRequest["status"], string> = { pending: "بانتظار المراجعة", reviewing: "قيد المراجعة", accepted: "مقبول", rejected: "مرفوض", completed: "مكتمل" }

export function Workspace({ name, accountType, requests, isAdmin, serviceRequestsCount, serviceMarketplace }: Props) {
  const [formOpen, setFormOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState("")
  const router = useRouter()
  const activeCount = useMemo(() => requests.filter((request) => ["pending", "reviewing", "accepted"].includes(request.status)).length, [requests])

  async function createRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setNotice("")
    const formData = new FormData(event.currentTarget)
    try {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.replace("/auth")
        return
      }
      const { error } = await supabase.from("trade_requests").insert({
        user_id: user.id,
        account_type: accountType,
        trade_type: accountType === "buyer" ? "buy" : "sell",
        product_name: String(formData.get("product_name") ?? "").trim(),
        quantity_mt: Number(formData.get("quantity_mt")),
        origin_country: String(formData.get("origin_country") ?? "").trim(),
        destination_port: String(formData.get("destination_port") ?? "").trim(),
        target_price: formData.get("target_price") ? Number(formData.get("target_price")) : null,
        notes: String(formData.get("notes") ?? "").trim(),
      })
      if (error) {
        setNotice("تعذر إرسال الطلب. راجع الحقول وحاول مجدداً.")
        return
      }
      setNotice("تم إرسال الطلب إلى فريق وسيط للمراجعة.")
      setFormOpen(false)
      router.refresh()
    } catch {
      setNotice("تعذر الاتصال بالمنصة. تحقق من اتصالك وحاول مجدداً.")
    } finally {
      setBusy(false)
    }
  }

  async function signOut() {
    await createClient().auth.signOut()
    router.replace("/auth")
    router.refresh()
  }

  return (
    <div className="min-h-screen lg:flex">
      <aside className={`fixed inset-y-0 right-0 z-40 flex w-72 flex-col bg-primary p-5 text-surface transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${menuOpen ? "translate-x-0" : "translate-x-full"}`}>
        <div className="mb-10 flex items-center justify-between gap-3"><Link href="/" className="flex items-center"><BrandMark className="w-36 bg-surface" /></Link><button type="button" aria-label="إغلاق القائمة" className="rounded-lg p-2 hover:bg-surface/10 lg:hidden" onClick={() => setMenuOpen(false)}><X className="size-5" /></button></div>
        <p className="mb-3 px-3 text-xs font-bold text-surface/55">مساحة التداول</p>
        <div className="flex flex-col gap-2"><a href="#overview" onClick={() => setMenuOpen(false)} className="rounded-xl bg-surface/10 px-4 py-3 text-sm font-bold">نظرة عامة</a><Link href="/market" onClick={() => setMenuOpen(false)} className="rounded-xl px-4 py-3 text-sm text-surface/75 hover:bg-surface/10">سوق السكر</Link><Link href="/deals/demo" onClick={() => setMenuOpen(false)} className="rounded-xl px-4 py-3 text-sm text-surface/75 hover:bg-surface/10">غرفة صفقة تجريبية</Link><a href="#requests" onClick={() => setMenuOpen(false)} className="rounded-xl px-4 py-3 text-sm text-surface/75 hover:bg-surface/10">{accountType === "buyer" ? "طلبات الشراء" : "عروض البيع"}</a><a href="#services" onClick={() => setMenuOpen(false)} className="rounded-xl px-4 py-3 text-sm text-surface/75 hover:bg-surface/10">سوق الخدمات</a><a href="#service-requests" onClick={() => setMenuOpen(false)} className="rounded-xl px-4 py-3 text-sm text-surface/75 hover:bg-surface/10">طلبات الخدمات</a>{isAdmin && <Link href="/admin" className="rounded-xl px-4 py-3 text-sm text-surface/75 hover:bg-surface/10">إدارة المنصة</Link>}</div>
        <div className="mt-auto rounded-2xl border border-surface/15 bg-surface/5 p-4"><div className="mb-2 flex items-center gap-2"><ShieldCheck className="size-5 text-accent" /><strong className="text-sm">تداول أكثر وضوحاً</strong></div><p className="text-xs leading-6 text-surface/65">يتابع فريق وسيط الطلبات ويوصل بين الأطراف التجارية.</p></div>
      </aside>
      {menuOpen && <button aria-label="إغلاق القائمة" className="fixed inset-0 z-30 bg-foreground/30 lg:hidden" onClick={() => setMenuOpen(false)} />}
      <main className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-border bg-background/95 px-4 backdrop-blur sm:px-8"><div className="flex items-center gap-3"><button type="button" aria-label="فتح القائمة" className="rounded-lg border border-border bg-surface p-2 lg:hidden" onClick={() => setMenuOpen(true)}><Menu className="size-5" /></button><span className="hidden text-sm text-muted sm:block">منصة وساطة تجارة السكر</span></div><div className="flex items-center gap-3"><div className="text-left"><p className="text-sm font-bold">{name}</p><p className="text-xs text-muted">{accountType === "buyer" ? "حساب مشتري" : "حساب بائع"}</p></div><button type="button" onClick={signOut} className="rounded-xl border border-border bg-surface p-2.5 text-muted hover:text-foreground" aria-label="تسجيل الخروج"><LogOut className="size-4" /></button></div></header>
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8">
          <section id="overview" className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="mb-2 text-sm font-bold text-accent">مرحباً {name}</p><h1 className="text-balance text-3xl font-extrabold sm:text-4xl">مساحة أعمالك، بوضوح.</h1><p className="mt-3 text-sm leading-6 text-muted">أدر طلباتك التجارية واكتشف خدمات متخصصة لأعمالك من مساحة واحدة.</p></div><button type="button" onClick={() => setFormOpen(true)} className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-surface shadow-lg shadow-primary/10 hover:opacity-90"><Plus className="size-4" />إنشاء طلب {accountType === "buyer" ? "شراء" : "بيع"}</button></section>
          {notice && <p role="status" aria-live="polite" className="mb-5 rounded-xl border border-border bg-surface px-4 py-3 text-sm">{notice}</p>}
          <section className="mb-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><article className="rounded-2xl border border-border bg-surface p-5"><div className="mb-4 flex size-10 items-center justify-center rounded-xl bg-background text-primary"><BriefcaseBusiness className="size-5" /></div><p className="text-sm text-muted">طلبات التداول</p><p className="mt-1 text-3xl font-extrabold">{requests.length}</p></article><article className="rounded-2xl border border-border bg-surface p-5"><div className="mb-4 flex size-10 items-center justify-center rounded-xl bg-accent/10 text-accent"><BadgeCheck className="size-5" /></div><p className="text-sm text-muted">طلبات تداول نشطة</p><p className="mt-1 text-3xl font-extrabold">{activeCount}</p></article><article className="rounded-2xl border border-border bg-surface p-5"><div className="mb-4 flex size-10 items-center justify-center rounded-xl bg-background text-primary"><BriefcaseBusiness className="size-5" /></div><p className="text-sm text-muted">طلبات الخدمات</p><p className="mt-1 text-3xl font-extrabold">{serviceRequestsCount}</p></article><article className="flex items-center justify-between rounded-2xl border border-border bg-surface p-5"><div><p className="text-sm text-muted">نوع العضوية</p><p className="mt-2 text-lg font-extrabold">{accountType === "buyer" ? "مشتري" : "بائع"}</p></div>{accountType === "buyer" ? <ArrowDownLeft className="size-7 text-accent" /> : <ArrowUpLeft className="size-7 text-accent" />}</article></section>
          <section id="requests" className="overflow-hidden rounded-2xl border border-border bg-surface"><div className="flex flex-col justify-between gap-3 border-b border-border p-5 sm:flex-row sm:items-center sm:p-6"><div><h2 className="text-lg font-extrabold">{accountType === "buyer" ? "طلبات الشراء" : "عروض البيع"}</h2><p className="mt-1 text-sm text-muted">سجل طلباتك التجارية وحالة مراجعتها</p></div><span className="rounded-full bg-background px-3 py-1 text-xs font-bold text-muted">{requests.length} طلب</span></div>
            {requests.length ? <div className="divide-y divide-border">{requests.map((request) => <article key={request.id} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6"><div><h3 className="font-bold">{request.product_name}</h3><p className="mt-1 text-sm text-muted">{Number(request.quantity_mt).toLocaleString("ar")} طن متري{request.origin_country ? ` · ${request.origin_country}` : ""}{request.destination_port ? ` · ${request.destination_port}` : ""}</p></div><div className="flex items-center gap-3"><span className="rounded-full bg-background px-3 py-1.5 text-xs font-bold">{statusLabels[request.status]}</span><time className="text-xs text-muted" dateTime={request.created_at}>{new Date(request.created_at).toLocaleDateString("ar")}</time></div></article>)}</div> : <div className="px-6 py-14 text-center"><div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-2xl bg-background text-muted"><BriefcaseBusiness className="size-5" /></div><h3 className="font-bold">لا توجد طلبات بعد</h3><p className="mt-2 text-sm text-muted">ابدأ بإنشاء طلبك الأول وسيتابعه فريق وسيط.</p><button type="button" onClick={() => setFormOpen(true)} className="mt-5 rounded-xl border border-border px-4 py-2 text-sm font-bold hover:bg-background">إنشاء طلب</button></div>}
          </section>
          {serviceMarketplace}
          <footer className="mt-8 flex items-center justify-between text-xs text-muted"><span>وسيط · خدمات الأعمال والتجارة الدولية</span>{isAdmin && <Link href="/admin" className="font-bold hover:text-foreground">لوحة المسؤول</Link>}</footer>
        </div>
      </main>
      {formOpen && <div className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/40 p-0 sm:items-center sm:p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setFormOpen(false) }}><section role="dialog" aria-modal="true" aria-labelledby="request-heading" className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-surface p-6 shadow-2xl sm:rounded-3xl sm:p-8"><div className="mb-6 flex items-start justify-between"><div><p className="text-sm font-bold text-accent">طلب تداول جديد</p><h2 id="request-heading" className="mt-1 text-2xl font-extrabold">طلب {accountType === "buyer" ? "شراء" : "بيع"}</h2></div><button type="button" aria-label="إغلاق" onClick={() => setFormOpen(false)} className="rounded-lg p-2 hover:bg-background"><X className="size-5" /></button></div>
        <form onSubmit={createRequest} className="flex flex-col gap-4"><label className="flex flex-col gap-2 text-sm font-semibold">المنتج / الدرجة<input name="product_name" required minLength={2} maxLength={140} className="rounded-xl border border-border px-4 py-3" placeholder="مثال: سكر أبيض مكرر ICUMSA 45" /></label><label className="flex flex-col gap-2 text-sm font-semibold">الكمية بالطن المتري<input name="quantity_mt" required type="number" min="0.01" step="0.01" max="999999999" className="rounded-xl border border-border px-4 py-3" placeholder="100" /></label><div className="grid gap-4 sm:grid-cols-2"><label className="flex flex-col gap-2 text-sm font-semibold">بلد المنشأ<input name="origin_country" maxLength={100} className="rounded-xl border border-border px-4 py-3" placeholder="البرازيل" /></label><label className="flex flex-col gap-2 text-sm font-semibold">ميناء / وجهة التسليم<input name="destination_port" maxLength={140} className="rounded-xl border border-border px-4 py-3" placeholder="جدة، المملكة العربية السعودية" /></label></div><label className="flex flex-col gap-2 text-sm font-semibold">السعر المستهدف (اختياري)<input name="target_price" type="number" min="0" step="0.01" max="999999999" className="rounded-xl border border-border px-4 py-3" placeholder="اتركه فارغاً لطلب عرض سعر" /></label><label className="flex flex-col gap-2 text-sm font-semibold">ملاحظات إضافية<textarea name="notes" maxLength={2000} rows={3} className="rounded-xl border border-border px-4 py-3" placeholder="متطلبات التعبئة أو الشحن..." /></label><button type="submit" disabled={busy} className="mt-2 rounded-xl bg-primary px-5 py-3.5 font-bold text-surface disabled:opacity-60">{busy ? "جارٍ إرسال الطلب..." : "إرسال إلى وسيط"}</button></form>
      </section></div>}
    </div>
  )
}
