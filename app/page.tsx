import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowUpLeft, BadgeCheck, Boxes, CircleDollarSign, ClipboardCheck, ShieldCheck, Truck } from "lucide-react"
import { BrandMark } from "@/components/waseet/brand-mark"

const pathways = [
  { icon: Boxes, title: "سوق السكر", description: "استعرض طلبات التوريد وأنشئ طلب شراء أو بيع واضح المواصفات.", href: "/market", action: "تصفح السوق" },
  { icon: ClipboardCheck, title: "متابعة الطلبات", description: "تواصل مع فريق وسيط وتابع حالة طلباتك التجارية من مكان واحد.", href: "/workspace", action: "مساحة الأعمال" },
]

export default function MarketplaceHome() {
  return <main className="min-h-screen">
    <a href="#main-content" className="sr-only focus:fixed focus:right-4 focus:top-4 focus:z-50 focus:not-sr-only focus:rounded-lg focus:bg-surface focus:px-4 focus:py-3 focus:text-foreground focus-visible:ring-2 focus-visible:ring-accent">تجاوز إلى المحتوى</a>
    <header className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-5 sm:px-8">
      <Link href="/" aria-label="وسيط، الصفحة الرئيسية" className="flex items-center"><BrandMark className="w-36 bg-surface" /></Link>
      <nav aria-label="التنقل الرئيسي" className="flex items-center gap-2 sm:gap-4">
        <Link href="/market" className="hidden rounded-lg px-3 py-2 text-sm font-semibold text-muted hover:text-foreground sm:inline-flex">سوق السكر</Link>
        <Link href="/workspace" className="hidden rounded-lg px-3 py-2 text-sm font-semibold text-muted hover:text-foreground sm:inline-flex">مساحة الأعمال</Link>
        <Link href="/auth?next=/workspace" className="rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90">تسجيل الدخول</Link>
      </nav>
    </header>

    <section id="main-content" className="mx-auto max-w-7xl px-4 pb-12 pt-6 sm:px-8 sm:pt-10">
      <div className="relative isolate flex min-h-[460px] overflow-hidden rounded-[2rem] bg-primary text-primary-foreground sm:min-h-[540px]">
        <Image src="/brand/trade-market-hero.png" alt="أكياس سكر مكرر في مستودع تجاري قرب ميناء شحن" fill priority sizes="(max-width: 768px) 100vw, 1200px" className="-z-20 object-cover object-center" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-l from-primary/95 via-primary/80 to-primary/25" aria-hidden="true" />
        <div className="flex max-w-3xl flex-col items-start justify-center px-6 py-12 sm:px-12 sm:py-16 lg:px-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary/35 px-3 py-1.5 text-xs font-bold text-primary-foreground backdrop-blur-sm"><BadgeCheck className="size-4 text-accent" />وساطة تجارية أكثر وضوحاً</span>
          <h1 className="mt-6 max-w-2xl text-balance text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">من طلب التوريد إلى متابعة الصفقة، في مساحة واحدة.</h1>
          <p className="mt-5 max-w-xl text-pretty text-base leading-7 text-primary-foreground/80 sm:text-lg">وسيط يربط المشترين والبائعين بطلبات تجارية منظمة، ومتابعة موثوقة من فريق المنصة.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/market" className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-extrabold text-accent-foreground transition-transform hover:-translate-y-0.5">استكشف سوق السكر <ArrowLeft className="size-4" /></Link>
            <Link href="/auth?next=/workspace" className="inline-flex items-center gap-2 rounded-xl border border-primary-foreground/30 bg-primary/20 px-5 py-3 text-sm font-bold text-primary-foreground backdrop-blur-sm transition-colors hover:bg-primary-foreground/10">ابدأ طلبك <ArrowUpLeft className="size-4" /></Link>
          </div>
          <p className="mt-6 text-xs leading-5 text-primary-foreground/65">لا تستلم وسيط أموال الصفقات؛ تُراجع الأطراف والوثائق قبل أي التزام تجاري.</p>
        </div>
      </div>

      <div className="mx-auto -mt-7 grid max-w-5xl gap-3 px-3 sm:grid-cols-3 sm:px-8">
        <article className="flex items-center gap-3 rounded-2xl border border-border bg-surface p-4 shadow-sm"><span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-background text-primary"><ShieldCheck className="size-5" /></span><div><h2 className="text-sm font-bold">مراجعة قبل التوصيل</h2><p className="mt-1 text-xs leading-5 text-muted">متابعة مهنية لطلبات الطرفين</p></div></article>
        <article className="flex items-center gap-3 rounded-2xl border border-border bg-surface p-4 shadow-sm"><span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-background text-primary"><CircleDollarSign className="size-5" /></span><div><h2 className="text-sm font-bold">تفاصيل تجارية واضحة</h2><p className="mt-1 text-xs leading-5 text-muted">الكمية والمنشأ والوجهة والسعر</p></div></article>
        <article className="flex items-center gap-3 rounded-2xl border border-border bg-surface p-4 shadow-sm"><span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-background text-primary"><Truck className="size-5" /></span><div><h2 className="text-sm font-bold">منصة واحدة للطرفين</h2><p className="mt-1 text-xs leading-5 text-muted">متابعة طلبات الشراء والبيع</p></div></article>
      </div>

      <section className="mx-auto max-w-5xl px-1 pb-8 pt-16 sm:px-8 sm:pt-20">
        <div className="mb-7 max-w-2xl"><p className="text-sm font-bold text-accent-foreground">رحلتك التجارية</p><h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">كل طرف يعرف خطوته التالية</h2><p className="mt-3 text-sm leading-6 text-muted">سجّل بصفتك مشترياً أو بائعاً، أرسل طلبك، ثم تابع التحديثات مع فريق وسيط.</p></div>
        <div className="grid gap-4 md:grid-cols-2">{pathways.map(({ icon: Icon, title, description, href, action }) => <article key={href} className="flex flex-col rounded-2xl border border-border bg-surface p-6 sm:p-7"><span className="flex size-11 items-center justify-center rounded-xl bg-background text-primary"><Icon className="size-5" /></span><h3 className="mt-5 text-xl font-extrabold">{title}</h3><p className="mt-2 flex-1 text-sm leading-6 text-muted">{description}</p><Link href={href} className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-bold text-primary hover:underline">{action}<ArrowLeft className="size-4" /></Link></article>)}</div>
      </section>
    </section>
    <footer className="border-t border-border px-4 py-6 text-center text-xs text-muted">وسيط · سوق تجارة السكر بين الشركات</footer>
  </main>
}
