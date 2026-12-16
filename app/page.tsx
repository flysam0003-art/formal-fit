import Link from "next/link"
import { BrandMark } from "@/components/waseet/brand-mark"
import { ServiceMarketplace, type ServiceListing } from "@/components/waseet/service-marketplace"
import { cms } from "@/lib/cms"

export default async function MarketplaceHome() {
  const entries = await cms.getEntries("services")
  const services = entries.filter((entry) => entry.data.status === "published").map((entry) => ({
    slug: entry.slug,
    title: entry.data.title,
    description: entry.data.description,
    category: entry.data.category,
    provider: entry.data.provider,
    priceLabel: entry.data.priceLabel,
    rating: entry.data.rating,
  })) as ServiceListing[]

  return <main className="min-h-screen">
    <a href="#services" className="sr-only focus:fixed focus:right-4 focus:top-4 focus:z-50 focus:not-sr-only focus:rounded-lg focus:bg-surface focus:px-4 focus:py-3 focus:text-foreground focus-visible:ring-2 focus-visible:ring-accent">تجاوز إلى سوق الخدمات</a>
    <header className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-5 sm:px-8">
      <Link href="/" aria-label="وسيط، الصفحة الرئيسية" className="flex items-center"><BrandMark className="w-36 bg-surface" /></Link>
      <nav aria-label="التنقل الرئيسي" className="flex items-center gap-2 sm:gap-4">
        <a href="#services" className="hidden rounded-lg px-3 py-2 text-sm font-semibold text-muted hover:text-foreground sm:inline-flex">استكشف الخدمات</a>
        <Link href="/market" className="hidden rounded-lg px-3 py-2 text-sm font-semibold text-muted hover:text-foreground sm:inline-flex">سوق السكر</Link>
        <Link href="/workspace" className="hidden rounded-lg px-3 py-2 text-sm font-semibold text-muted hover:text-foreground sm:inline-flex">مساحة الأعمال</Link>
        <Link href="/auth?next=/workspace" className="rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-surface hover:opacity-90">تسجيل الدخول</Link>
      </nav>
    </header>

    <section className="mx-auto flex max-w-7xl flex-col gap-9 px-4 py-10 sm:px-8 sm:py-16 lg:flex-row lg:items-center lg:justify-between lg:py-20">
      <div className="max-w-2xl">
        <p className="mb-3 text-sm font-bold text-accent">وسيط · سوق خدمات الأعمال والتجارة الدولية</p>
        <h1 className="text-balance text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">خدمات متخصصة، ومساحة أوضح للتجارة.</h1>
        <p className="mt-5 max-w-xl text-pretty text-base leading-7 text-muted">اكتشف خدمات مهنية تناسب احتياج عملك، أو ادخل إلى مساحة وسيط لمتابعة طلبات شراء وبيع السكر مع فريق المنصة.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#services" className="rounded-xl bg-primary px-5 py-3 text-sm font-bold text-surface hover:opacity-90">استكشف سوق الخدمات</a>
          <Link href="/market" className="rounded-xl border border-border bg-surface px-5 py-3 text-sm font-bold hover:bg-background">استكشف سوق السكر</Link>
          <Link href="/workspace" className="rounded-xl border border-border bg-surface px-5 py-3 text-sm font-bold hover:bg-background">ادخل إلى مساحة الأعمال</Link>
        </div>
      </div>
      <div className="flex w-full max-w-lg flex-col gap-3">
        <article className="rounded-3xl bg-primary p-6 text-surface sm:p-8">
          <p className="text-sm font-bold text-accent">سوق الخدمات</p>
          <h2 className="mt-2 text-2xl font-extrabold">خبرات مستقلة لأعمالك</h2>
          <p className="mt-2 text-sm leading-6 text-surface/75">تصفّح المجالات ومعلومات مقدمي الخدمات قبل إرسال طلبك.</p>
          <a href="#services" className="mt-5 inline-flex rounded-lg border border-surface/20 px-4 py-2 text-sm font-bold hover:bg-surface/10">عرض الخدمات</a>
        </article>
        <article className="rounded-3xl border border-border bg-surface p-6 sm:p-8">
          <p className="text-sm font-bold text-accent">مساحة التداول</p>
          <h2 className="mt-2 text-xl font-extrabold">طلبات الشراء والبيع في مكان واحد</h2>
          <p className="mt-2 text-sm leading-6 text-muted">أنشئ طلباً وتابع تحديثاته بعد تسجيل الدخول.</p>
          <Link href="/workspace" className="mt-4 inline-flex text-sm font-bold text-primary hover:underline">افتح مساحة الأعمال</Link>
        </article>
      </div>
    </section>

    <div className="mx-auto max-w-7xl px-4 pb-14 sm:px-8">
      <ServiceMarketplace services={services} requests={[]} authenticated={false} showRequests={false} />
    </div>
    <footer className="border-t border-border px-4 py-6 text-center text-xs text-muted">وسيط · سوق الخدمات والتجارة الدولية</footer>
  </main>
}
