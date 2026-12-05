import Image from "next/image"
import Link from "next/link"
import { AuthForm } from "@/components/waseet/auth-form"
import { BrandMark } from "@/components/waseet/brand-mark"

export default function AuthPage() {
  return (
    <main id="main-content" className="min-h-screen bg-background px-3 py-3 sm:px-5 sm:py-4 lg:px-8 lg:py-8">
      <a href="#auth-form" className="sr-only focus:fixed focus:right-4 focus:top-4 focus:z-50 focus:not-sr-only focus:rounded-lg focus:bg-surface focus:px-4 focus:py-3 focus:text-foreground focus-visible:ring-2 focus-visible:ring-accent">
        تجاوز إلى نموذج الحساب
      </a>
      <div className="mx-auto grid min-h-[calc(100svh-1.5rem)] max-w-6xl overflow-hidden rounded-2xl border border-border bg-surface shadow-xl shadow-foreground/5 lg:min-h-[min(48rem,calc(100svh-4rem))] lg:grid-cols-[1.04fr_0.96fr]">
        <section aria-label="عن منصة وسيط" className="flex flex-col justify-between bg-primary p-4 text-surface sm:p-6 lg:p-11">
          <div className="flex items-center justify-between gap-4">
            <BrandMark className="w-32 bg-surface sm:w-36 lg:w-44" preload />
            <span className="hidden border border-surface/25 px-3 py-1.5 text-xs font-semibold text-surface/85 lg:inline-flex">
              بوابة التجارة الرقمية
            </span>
          </div>
          <div className="mt-5 grid grid-cols-[minmax(0,1fr)_5rem] items-center gap-3 sm:grid-cols-[minmax(0,1fr)_6rem] lg:mt-0 lg:grid-cols-[minmax(0,1fr)_11rem]">
            <div>
              <p className="text-sm font-bold text-accent">وساطة موثوقة، عبر الحدود</p>
              <h1 className="mt-3 max-w-xl text-balance font-serif text-2xl font-extrabold leading-tight sm:text-3xl lg:text-4xl">
                تجارة السكر، بوضوح من أول طلب.
              </h1>
              <p className="mt-3 max-w-lg text-pretty text-sm leading-6 text-surface/80">
                مساحة تجمع المشترين والبائعين، وتتيح متابعة طلبات التوريد والتصدير مع فريق وسيط.
              </p>
            </div>
            <Image
              src="/brand/waseet-brand-poster.png"
              alt=""
              aria-hidden="true"
              width={1248}
              height={1252}
              sizes="(max-width: 640px) 80px, (max-width: 1024px) 96px, 176px"
              className="h-auto w-full border border-surface/20 object-contain"
            />
          </div>
          <div className="mt-5 flex items-center gap-3 border-t border-surface/20 pt-3">
            <span aria-hidden="true" className="h-px w-9 bg-accent" />
            <p className="text-xs font-medium tracking-wide text-surface/75">تواصل · تفاوض · تصدير</p>
          </div>
        </section>
        <section className="flex flex-col justify-center px-5 py-8 sm:px-9 md:px-10 lg:px-12">
          <AuthForm />
          <div className="mt-8 border-t border-border pt-5 text-center">
            <Link href="/admin/setup" className="text-xs font-semibold text-muted underline-offset-4 hover:text-primary hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
              تهيئة حساب مسؤول المنصة الأول
            </Link>
          </div>
        </section>
      </div>
    </main>
  )
}
