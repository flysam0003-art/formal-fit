"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { ArrowLeft, ArrowUpRight, BadgeCheck, Search, ShieldCheck } from "lucide-react"

const offers = [
  { id: "offer-1042", grade: "VHP · ICUMSA 600–1200", origin: "Santos, Brazil", quantity: "50,000 MT", incoterm: "FOB Santos", shipment: "Sep–Oct 2026", basis: "ICE No.11 + premium", risk: "بيانات تجريبية" },
  { id: "offer-1038", grade: "ICUMSA 150", origin: "Paranaguá, Brazil", quantity: "12,500 MT", incoterm: "CFR Jebel Ali", shipment: "Oct 2026", basis: "سعر استرشادي عند الطلب", risk: "بيانات تجريبية" },
  { id: "offer-1021", grade: "ICUMSA 45 · مكرر أبيض", origin: "São Francisco do Sul, Brazil", quantity: "2,000 MT", incoterm: "CIF Khalifa Port", shipment: "Nov 2026", basis: "طلب عرض سعر", risk: "يتطلب تحققاً إضافياً" },
]

export function SugarMarket() {
  const [search, setSearch] = useState("")
  const [grade, setGrade] = useState("all")
  const filteredOffers = useMemo(() => offers.filter((offer) => {
    const matchesSearch = `${offer.grade} ${offer.origin} ${offer.incoterm}`.toLowerCase().includes(search.toLowerCase())
    return matchesSearch && (grade === "all" || offer.grade.includes(grade))
  }), [search, grade])

  return <main className="min-h-screen bg-background text-foreground" dir="rtl">
    <header className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-5 sm:px-8"><Link href="/" className="text-lg font-extrabold text-primary">وسيط <span className="text-muted">/ السوق</span></Link><nav className="flex items-center gap-2 sm:gap-4"><Link href="/workspace" className="rounded-lg px-3 py-2 text-sm font-semibold text-muted hover:text-foreground">مساحة الأعمال</Link><Link href="/auth?next=/workspace" className="rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-surface">تسجيل الدخول</Link></nav></header>
    <section className="mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-8 sm:pt-14"><div className="max-w-3xl"><p className="mb-3 text-sm font-bold text-accent">سوق السكر · البرازيل إلى الإمارات</p><h1 className="text-balance text-4xl font-extrabold leading-tight sm:text-5xl">ابدأ من المواصفات، لا من الوعود.</h1><p className="mt-4 max-w-2xl text-pretty text-base leading-7 text-muted">تصفح نماذج عروض توضيحية لطلبات التوريد التجاري؛ البيانات المعروضة تجريبية وليست عروضاً حقيقية. كل صفقة فعلية تخضع للتحقق ومراجعة الأطراف قبل كشف الهوية أو الانتقال إلى التعاقد.</p></div>
      <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4 sm:flex-row sm:items-center"><label className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-border bg-background px-3 py-2.5"><Search className="size-4 shrink-0 text-muted"/><span className="sr-only">البحث في العروض</span><input value={search} onChange={(event) => setSearch(event.target.value)} className="min-w-0 flex-1 bg-transparent text-sm outline-none" placeholder="ابحث عن الصنف أو الميناء أو شرط التسليم" /></label><label className="flex items-center gap-2 text-sm font-semibold"><span>الصنف</span><select value={grade} onChange={(event) => setGrade(event.target.value)} className="rounded-xl border border-border bg-surface px-3 py-2.5"><option value="all">جميع الأصناف</option><option value="VHP">VHP</option><option value="ICUMSA 150">ICUMSA 150</option><option value="ICUMSA 45">ICUMSA 45</option></select></label></div>
      <div className="mt-5 flex items-start gap-3 rounded-2xl border border-border bg-surface p-4 text-sm leading-6"><ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary"/><p><strong>تنبيه وسيط:</strong> الأسعار استرشادية وغير ملزمة. لا تدفع رسوماً أو مبالغ مقدمة قبل التحقق من العقود والأدوات البنكية. وسيط لا تستلم أموال الصفقة.</p></div>
      <div className="mt-7 flex items-center justify-between"><h2 className="text-xl font-extrabold">العروض المتاحة</h2><span className="text-sm text-muted">{filteredOffers.length} عروض</span></div>
      <div className="mt-4 flex flex-col gap-4">{filteredOffers.map((offer) => <article key={offer.id} className="rounded-2xl border border-border bg-surface p-5 sm:p-6"><div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start"><div><div className="flex flex-wrap items-center gap-2"><h3 className="text-lg font-extrabold">{offer.grade}</h3><span className="inline-flex items-center gap-1 rounded-full bg-background px-2.5 py-1 text-xs font-bold text-primary"><BadgeCheck className="size-3.5"/>{offer.risk}</span></div><p className="mt-2 text-sm text-muted">{offer.origin} <span aria-hidden="true">·</span> نافذة الشحن {offer.shipment}</p></div><Link href="/auth?next=/workspace" className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-surface">اطلب عرضاً <ArrowLeft className="size-4"/></Link></div><dl className="mt-5 grid grid-cols-2 gap-4 border-t border-border pt-4 text-sm sm:grid-cols-4"><div><dt className="text-muted">الكمية</dt><dd className="mt-1 font-bold">{offer.quantity}</dd></div><div><dt className="text-muted">التسليم</dt><dd className="mt-1 font-bold">{offer.incoterm}</dd></div><div><dt className="text-muted">أساس السعر</dt><dd className="mt-1 font-bold">{offer.basis}</dd></div><div><dt className="text-muted">الطرف المقابل</dt><dd className="mt-1 font-bold">يُكشف بعد اتفاقية الوساطة</dd></div></dl></article>)}{!filteredOffers.length && <p className="rounded-2xl border border-border bg-surface p-8 text-center text-sm text-muted">لا توجد عروض تطابق البحث الحالي.</p>}</div>
      <div className="mt-8 flex flex-col gap-4 rounded-2xl bg-primary p-5 text-surface sm:flex-row sm:items-center sm:justify-between sm:p-6"><div><p className="text-sm font-bold text-accent">لديك مواصفات شراء جاهزة؟</p><h2 className="mt-1 text-xl font-extrabold">أنشئ طلب شراء ليتابعه فريق التداول</h2></div><Link href="/auth?next=/workspace" className="inline-flex items-center gap-2 self-start rounded-xl border border-surface/20 px-4 py-3 text-sm font-bold hover:bg-surface/10">افتح مساحة الأعمال <ArrowUpRight className="size-4"/></Link></div>
    </section>
    <footer className="border-t border-border px-4 py-6 text-center text-xs text-muted">وسيط وسيط تجاري مستقل، وليست بائعاً أو جهة حيازة للأموال.</footer>
  </main>
}
