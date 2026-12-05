import Image from "next/image"
import Link from "next/link"
import { AuthForm } from "@/components/waseet/auth-form"

export default function AuthPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-5xl overflow-hidden rounded-[2rem] border border-slate-200 bg-surface shadow-xl shadow-slate-900/5 md:grid md:grid-cols-[0.9fr_1.1fr]">
        <section className="flex flex-col justify-between bg-primary p-8 text-surface md:p-10">
          <div className="flex items-center gap-3">
            <Image src="/brand/waseet-logo.png" alt="شعار وسيط" width={58} height={58} className="size-14 rounded-2xl bg-surface object-contain p-1" priority />
            <div><p className="text-xl font-extrabold tracking-[0.16em]">WASEET</p><p className="text-xs text-surface/70">تجارة السكر العالمية</p></div>
          </div>
          <div className="my-12">
            <p className="mb-3 text-sm font-bold text-accent">سوق عالمي، بخطوة أوثق</p>
            <h1 className="text-balance text-3xl font-extrabold leading-tight md:text-4xl">منصة واحدة تجمع المشتري والبائع.</h1>
            <p className="mt-5 max-w-md text-sm leading-7 text-surface/75">أنشئ حسابك، أرسل طلب تداول السكر، وتابع تقدمه عبر فريق وسيط.</p>
          </div>
          <p className="text-xs text-surface/55">تواصل · تفاوض · تصدير</p>
        </section>
        <section className="p-6 sm:p-10 md:p-12"><AuthForm /><div className="mt-8 border-t border-slate-100 pt-5 text-center"><Link href="/admin/setup" className="text-xs font-semibold text-muted underline-offset-4 hover:text-foreground hover:underline">تهيئة حساب مسؤول المنصة الأول</Link></div></section>
      </div>
    </main>
  )
}
