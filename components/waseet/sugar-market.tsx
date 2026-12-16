"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { ArrowLeft, ArrowUpRight, BadgeCheck, Search, ShieldCheck } from "lucide-react"

export type SellerOffer = {
  id: string
  product_name: string
  quantity_mt: number
  origin_country: string
  destination_port: string
  target_price: number | null
  created_at: string
}

type SugarMarketProps = { offers: SellerOffer[]; accountType: "buyer" | "seller" | null }

export function SugarMarket({ offers, accountType }: SugarMarketProps) {
  const [search, setSearch] = useState("")
  const [grade, setGrade] = useState("all")
  const [pendingOfferId, setPendingOfferId] = useState<string | null>(null)
  const [notice, setNotice] = useState("")
  const filteredOffers = useMemo(() => offers.filter((offer) => {
    const matchesSearch = `${offer.product_name} ${offer.origin_country} ${offer.destination_port}`.toLowerCase().includes(search.toLowerCase())
    return matchesSearch && (grade === "all" || offer.product_name.toLowerCase().includes(grade.toLowerCase()))
  }), [offers, search, grade])

  async function requestOffer(offerId: string) {
    setPendingOfferId(offerId)
    setNotice("")
    try {
      const response = await fetch("/api/trades/interest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ offerId }),
      })
      const result = await response.json().catch(() => null)
      if (!response.ok) throw new Error(result?.message ?? "تعذر إرسال طلب التواصل.")
      setNotice("أُرسل طلب الشراء المرتبط بالعرض، ويمكنك متابعة حالته من مساحة الأعمال.")
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "تعذر الاتصال بالمنصة.")
    } finally {
      setPendingOfferId(null)
    }
  }

  return <main className="min-h-screen bg-background text-foreground" dir="rtl">
    <header className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-5 sm:px-8"><Link href="/" className="text-lg font-extrabold text-primary">وسيط <span className="text-muted">/ السوق</span></Link><nav className="flex items-center gap-2 sm:gap-4"><Link href="/workspace" className="rounded-lg px-3 py-2 text-sm font-semibold text-muted hover:text-foreground">مساحة الأعمال</Link>{!accountType && <Link href="/auth?next=/market" className="rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground">تسجيل الدخول</Link>}</nav></header>
    <section className="mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-8 sm:pt-14"><div className="max-w-3xl"><p className="mb-3 text-sm font-bold text-accent-foreground">سوق السكر · عروض بائعين معتمدة</p><h1 className="text-balance text-4xl font-extrabold leading-tight sm:text-5xl">عروض حقيقية، ومتابعة من طلب الشراء.</h1><p className="mt-4 max-w-2xl text-pretty text-base leading-7 text-muted">تظهر هنا طلبات البيع التي راجعها فريق وسيط واعتمدها فقط. بيانات البائع الشخصية وملاحظاته تبقى خاصة، ويُربط طلب المشتري بالعرض مباشرة لمتابعتهما في المنصة.</p></div>
      <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4 sm:flex-row sm:items-center"><label className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-border bg-background px-3 py-2.5"><Search className="size-4 shrink-0 text-muted"/><span className="sr-only">البحث في العروض</span><input value={search} onChange={(event) => setSearch(event.target.value)} className="min-w-0 flex-1 bg-transparent text-sm outline-none" placeholder="ابحث عن الصنف أو المنشأ أو ميناء الوصول" /></label><label className="flex items-center gap-2 text-sm font-semibold"><span>الصنف</span><select value={grade} onChange={(event) => setGrade(event.target.value)} className="rounded-xl border border-border bg-surface px-3 py-2.5"><option value="all">جميع الأصناف</option><option value="VHP">VHP</option><option value="ICUMSA 150">ICUMSA 150</option><option value="ICUMSA 45">ICUMSA 45</option></select></label></div>
      <div className="mt-5 flex items-start gap-3 rounded-2xl border border-border bg-surface p-4 text-sm leading-6"><ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary"/><p><strong>تنبيه وسيط:</strong> الأسعار المعروضة مقدمة من البائعين ولا تُعد عرضاً ملزماً. لا تحوّل أموالاً قبل التحقق من العقود والأدوات البنكية. وسيط لا تستلم أموال الصفقات.</p></div>
      {notice && <p role="status" aria-live="polite" className="mt-5 rounded-xl border border-border bg-surface px-4 py-3 text-sm leading-6">{notice} <Link href="/workspace" className="font-bold text-primary underline">افتح مساحة الأعمال</Link></p>}
      <div className="mt-7 flex items-center justify-between"><h2 className="text-xl font-extrabold">عروض البيع المعتمدة</h2><span className="text-sm text-muted">{filteredOffers.length} عروض</span></div>
      <div className="mt-4 flex flex-col gap-4">{filteredOffers.map((offer) => <article key={offer.id} className="rounded-2xl border border-border bg-surface p-5 sm:p-6"><div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start"><div><div className="flex flex-wrap items-center gap-2"><h3 className="text-lg font-extrabold">{offer.product_name}</h3><span className="inline-flex items-center gap-1 rounded-full bg-background px-2.5 py-1 text-xs font-bold text-primary"><BadgeCheck className="size-3.5"/>مراجع من وسيط</span></div><p className="mt-2 text-sm text-muted">{offer.origin_country || "المنشأ يحدد مع البائع"} <span aria-hidden="true">·</span> الوصول إلى {offer.destination_port || "يحدد عند الطلب"}</p></div>{accountType === "buyer" ? <button type="button" disabled={pendingOfferId !== null} onClick={() => requestOffer(offer.id)} className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground disabled:cursor-wait disabled:opacity-60">{pendingOfferId === offer.id ? "جارٍ الإرسال..." : "اطلب التواصل بشأن العرض"}<ArrowLeft className="size-4"/></button> : accountType === "seller" ? <p className="rounded-xl bg-background px-4 py-3 text-sm font-semibold text-muted">هذه العروض مخصصة لطلبات المشترين</p> : <Link href="/auth?next=/market" className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground">سجّل الدخول للمتابعة <ArrowLeft className="size-4"/></Link>}</div><dl className="mt-5 grid grid-cols-2 gap-4 border-t border-border pt-4 text-sm sm:grid-cols-3"><div><dt className="text-muted">الكمية المتاحة</dt><dd className="mt-1 font-bold">{Number(offer.quantity_mt).toLocaleString("ar-SA")} طن متري</dd></div><div><dt className="text-muted">سعر البائع المستهدف</dt><dd className="mt-1 font-bold">{offer.target_price === null || Number(offer.target_price) <= 0 ? "يحدد عند التواصل" : `${Number(offer.target_price).toLocaleString("ar-SA")} (سعر مستهدف)`}</dd></div><div><dt className="text-muted">تاريخ النشر</dt><dd className="mt-1 font-bold">{new Date(offer.created_at).toLocaleDateString("ar-SA")}</dd></div></dl></article>)}{!filteredOffers.length && <div className="rounded-2xl border border-border bg-surface p-8 text-center"><p className="font-bold">لا توجد عروض معتمدة تطابق البحث</p><p className="mt-2 text-sm leading-6 text-muted">أرسل طلب شراء إلى فريق وسيط أو عُد لاحقاً للاطلاع على العروض الجديدة.</p><Link href="/auth?next=/workspace" className="mt-4 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground">أنشئ طلب شراء <ArrowUpRight className="size-4"/></Link></div>}</div>
      <div className="mt-8 flex flex-col gap-4 rounded-2xl bg-primary p-5 text-primary-foreground sm:flex-row sm:items-center sm:justify-between sm:p-6"><div><p className="text-sm font-bold text-accent">لديك مواصفات شراء جاهزة؟</p><h2 className="mt-1 text-xl font-extrabold">أنشئ طلب شراء ليتابعه فريق التداول</h2></div><Link href="/auth?next=/workspace" className="inline-flex items-center gap-2 self-start rounded-xl border border-primary-foreground/20 px-4 py-3 text-sm font-bold hover:bg-primary-foreground/10">افتح مساحة الأعمال <ArrowUpRight className="size-4"/></Link></div>
    </section>
    <footer className="border-t border-border px-4 py-6 text-center text-xs text-muted">وسيط وسيط تجاري مستقل، وليست بائعاً أو جهة حيازة للأموال.</footer>
  </main>
}
