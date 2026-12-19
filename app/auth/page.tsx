"use client"

import { useState } from "react"
import Link from "next/link"
import { AuthForm, type AuthLanguage } from "@/components/waseet/auth-form"
import { BrandMark } from "@/components/waseet/brand-mark"

export default function AuthPage() {
  const [language, setLanguage] = useState<AuthLanguage>("ar")
  const en = language === "en"
  const tr = (ar: string, english: string) => en ? english : ar
  return (
    <main id="main-content" lang={language} dir={en ? "ltr" : "rtl"} className="min-h-screen bg-background px-3 py-3 sm:px-5 sm:py-4 lg:px-8 lg:py-8">
      <a href="#auth-form" className={`sr-only focus:fixed ${en ? "focus:left-4" : "focus:right-4"} focus:top-4 focus:z-50 focus:not-sr-only focus:rounded-lg focus:bg-surface focus:px-4 focus:py-3 focus:text-foreground focus-visible:ring-2 focus-visible:ring-accent`}>
        {tr("تجاوز إلى نموذج الحساب", "Skip to account form")}
      </a>
      <div className="mx-auto grid min-h-[calc(100svh-1.5rem)] max-w-6xl overflow-hidden rounded-2xl border border-border bg-surface shadow-xl shadow-foreground/5 lg:min-h-[min(48rem,calc(100svh-4rem))] lg:grid-cols-[1.04fr_0.96fr]">
        <section aria-label={tr("عن منصة وسيط", "About WASEET")} className="flex flex-col justify-between bg-primary p-4 text-surface sm:p-6 lg:p-11">
          <div className="flex items-center justify-between gap-4">
            <BrandMark className="w-32 bg-surface sm:w-36 lg:w-44" preload />
            <div className="flex items-center gap-2">
              <span className="hidden border border-surface/25 px-3 py-1.5 text-xs font-semibold text-surface/85 lg:inline-flex">{tr("بوابة التجارة الرقمية", "Digital trade portal")}</span>
              <button type="button" onClick={() => setLanguage(en ? "ar" : "en")} aria-label={tr("تغيير اللغة", "Change language")} className="rounded-lg border border-surface/25 px-3 py-2 text-xs font-semibold text-surface hover:bg-surface/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">{en ? "العربية" : "English"}</button>
            </div>
          </div>
          <div className="mt-5 grid grid-cols-[minmax(0,1fr)_5rem] items-center gap-3 sm:grid-cols-[minmax(0,1fr)_6rem] lg:mt-0 lg:grid-cols-[minmax(0,1fr)_11rem]">
            <div>
              <p className="text-sm font-bold text-accent">{tr("وساطة موثوقة، عبر الحدود", "Trusted brokerage, across borders")}</p>
              <h1 className="mt-3 max-w-xl text-balance font-serif text-2xl font-extrabold leading-tight sm:text-3xl lg:text-4xl">
                {tr("طلباتك التجارية، بخطوات أوضح.", "Clearer steps for your trade.")}
              </h1>
              <p className="mt-3 max-w-lg text-pretty text-sm leading-6 text-surface/80">
                {tr("منصة واحدة لإنشاء طلب شراء أو بيع السكر ومتابعته مع فريق وسيط.", "Create sugar buy or sell requests and track them with the WASEET team.")}
              </p>
            </div>
          </div>
          <div className="mt-5 flex items-center gap-3 border-t border-surface/20 pt-3">
            <span aria-hidden="true" className="h-px w-9 bg-accent" />
            <p className="text-xs font-medium tracking-wide text-surface/75">{tr("تواصل · تفاوض · تصدير", "Connect · Negotiate · Export")}</p>
          </div>
        </section>
        <section aria-label={tr("نموذج الحساب", "Account form")} className="flex flex-col justify-center px-5 py-8 sm:px-9 md:px-10 lg:px-12">
          <AuthForm language={language} />
          <div className="mt-8 border-t border-border pt-5 text-center">
            <Link href="/admin/setup" className="text-xs font-semibold text-muted underline-offset-4 hover:text-primary hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
              {tr("تهيئة حساب مسؤول المنصة الأول", "Set up the first platform administrator")}
            </Link>
          </div>
        </section>
      </div>
    </main>
  )
}
