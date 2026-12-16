"use client"

import { type FormEvent, useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"

type Mode = "login" | "signup"

function safeNextPath() {
  const next = new URLSearchParams(window.location.search).get("next")
  return next?.startsWith("/") && !next.startsWith("//") && !next.includes("\\") ? next : "/workspace"
}

function authMessage(message: string) {
  const normalized = message.toLowerCase()
  if (normalized.includes("confirm") || normalized.includes("not confirmed")) return "تحقق من بريدك الإلكتروني عبر رابط التأكيد، ثم سجّل الدخول."
  if (normalized.includes("password") && (normalized.includes("weak") || normalized.includes("short"))) return "كلمة المرور قصيرة؛ استخدم 8 أحرف على الأقل."
  if (normalized.includes("rate limit") || normalized.includes("too many")) return "محاولات كثيرة خلال وقت قصير. انتظر قليلاً ثم أعد المحاولة."
  if (normalized.includes("invalid login") || normalized.includes("invalid credentials")) return "البريد الإلكتروني أو كلمة المرور غير صحيحة."
  if (normalized.includes("already registered") || normalized.includes("already exists")) return "تعذر إنشاء الحساب بهذه البيانات. جرّب تسجيل الدخول أو استخدم بريداً آخر."
  return "تعذر إكمال العملية حالياً. تحقق من البيانات وحاول مجدداً."
}

export function AuthForm() {
  const [mode, setMode] = useState<Mode>("signup")
  const [accountType, setAccountType] = useState<"buyer" | "seller">("buyer")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState("")
  const [busy, setBusy] = useState(false)
  const router = useRouter()

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage("")
    setBusy(true)
    const supabase = createClient()
    try {
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: (() => {
              const callbackUrl = new URL(process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ?? "/auth/callback", window.location.origin)
              callbackUrl.searchParams.set("next", safeNextPath())
              return callbackUrl.toString()
            })(),
            data: { display_name: name.trim(), account_type: accountType },
          },
        })
        if (error) throw error
        if (!data.session) {
          setMessage("أُنشئ الحساب. افتح رسالة التأكيد في بريدك الإلكتروني، ثم عد لتسجيل الدخول.")
          setMode("login")
        } else {
          router.replace(safeNextPath())
          router.refresh()
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
        if (error) throw error
        router.replace(safeNextPath())
        router.refresh()
      }
    } catch (error) {
      setMessage(authMessage(error instanceof Error ? error.message : "unexpected"))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div id="auth-form">
      <div className="mb-7"><h2 className="font-serif text-2xl font-extrabold">{mode === "signup" ? "أنشئ حساب وسيط" : "مرحباً بعودتك"}</h2><p className="mt-2 text-sm leading-6 text-muted">{mode === "signup" ? "أنشئ حسابك للوصول إلى الخدمات ومتابعة تداول السكر." : "سجّل الدخول لطلبات الخدمة ومساحة التداول."}</p></div>
      <div className="mb-6 flex rounded-xl bg-background p-1" role="tablist" aria-label="نوع العملية">
        <button type="button" role="tab" aria-selected={mode === "signup"} onClick={() => { setMode("signup"); setMessage("") }} className={`flex-1 rounded-lg px-3 py-2.5 text-sm font-bold transition-colors ${mode === "signup" ? "bg-surface text-foreground shadow-sm" : "text-muted"}`}>إنشاء حساب</button>
        <button type="button" role="tab" aria-selected={mode === "login"} onClick={() => { setMode("login"); setMessage("") }} className={`flex-1 rounded-lg px-3 py-2.5 text-sm font-bold transition-colors ${mode === "login" ? "bg-surface text-foreground shadow-sm" : "text-muted"}`}>تسجيل الدخول</button>
      </div>
      <form onSubmit={submit} className="flex flex-col gap-4">
        {mode === "signup" && <>
          <label className="flex flex-col gap-2 text-sm font-semibold">الاسم الكامل<input name="name" required minLength={2} maxLength={100} autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} className="rounded-xl border border-border bg-surface px-4 py-3 focus-visible:ring-2 focus-visible:ring-accent focus-visible:border-accent" placeholder="الاسم كما يظهر في حسابك" /></label>
          <fieldset className="flex flex-col gap-2"><legend className="mb-2 text-sm font-semibold">نوع الحساب</legend><div className="grid grid-cols-2 gap-3">
            {(["buyer", "seller"] as const).map((type) => <label key={type} className={`cursor-pointer rounded-xl border p-3 transition-colors focus-within:ring-2 focus-within:ring-accent ${accountType === type ? "border-accent bg-accent/5" : "border-border"}`}><input type="radio" name="accountType" value={type} checked={accountType === type} onChange={() => setAccountType(type)} className="sr-only" /><span className="block text-sm font-bold">{type === "buyer" ? "حساب مشتري" : "حساب بائع"}</span><span className="mt-1 block text-xs leading-5 text-muted">{type === "buyer" ? "لإرسال طلبات شراء السكر" : "لعرض الكميات المتاحة للبيع"}</span></label>)}
          </div></fieldset>
        </>}
        <label className="flex flex-col gap-2 text-sm font-semibold">البريد الإلكتروني<input name="email" required type="email" autoComplete="email" spellCheck={false} value={email} onChange={(event) => setEmail(event.target.value)} className="rounded-xl border border-border bg-surface px-4 py-3 focus-visible:ring-2 focus-visible:ring-accent focus-visible:border-accent" placeholder="name@company.com" /></label>
        <label className="flex flex-col gap-2 text-sm font-semibold">كلمة المرور<input name="password" required type="password" minLength={8} autoComplete={mode === "signup" ? "new-password" : "current-password"} value={password} onChange={(event) => setPassword(event.target.value)} className="rounded-xl border border-border bg-surface px-4 py-3 focus-visible:ring-2 focus-visible:ring-accent focus-visible:border-accent" placeholder="8 أحرف على الأقل" /></label>
        {message && <p role="status" aria-live="polite" className="rounded-xl bg-background px-4 py-3 text-sm leading-6 text-foreground">{message}</p>}
        <button type="submit" disabled={busy} className="mt-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-bold text-surface transition-colors hover:opacity-90 disabled:cursor-wait disabled:opacity-60">{busy ? "جارٍ المعالجة..." : mode === "signup" ? "إنشاء الحساب" : "تسجيل الدخول"}</button>
      </form>
    </div>
  )
}
