"use client"

import { type FormEvent, useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"

type Mode = "login" | "signup"
export type AuthLanguage = "ar" | "en"

function safeNextPath() {
  const next = new URLSearchParams(window.location.search).get("next")
  return next?.startsWith("/") && !next.startsWith("//") && !next.includes("\\") ? next : "/workspace"
}

function authMessage(message: string, language: AuthLanguage) {
  const normalized = message.toLowerCase()
  const tr = (ar: string, en: string) => language === "en" ? en : ar
  if (normalized.includes("confirm") || normalized.includes("not confirmed")) return tr("تحقق من بريدك الإلكتروني عبر رابط التأكيد، ثم سجّل الدخول.", "Confirm your email using the link we sent, then sign in.")
  if (normalized.includes("password") && (normalized.includes("weak") || normalized.includes("short"))) return tr("كلمة المرور قصيرة؛ استخدم 8 أحرف على الأقل.", "Password is too short. Use at least 8 characters.")
  if (normalized.includes("rate limit") || normalized.includes("too many")) return tr("محاولات كثيرة خلال وقت قصير. انتظر قليلاً ثم أعد المحاولة.", "Too many attempts. Wait a moment and try again.")
  if (normalized.includes("invalid login") || normalized.includes("invalid credentials")) return tr("البريد الإلكتروني أو كلمة المرور غير صحيحة.", "Email or password is incorrect.")
  if (normalized.includes("already registered") || normalized.includes("already exists")) return tr("تعذر إنشاء الحساب بهذه البيانات. جرّب تسجيل الدخول أو استخدم بريداً آخر.", "Could not create this account. Try signing in or use another email.")
  return tr("تعذر إكمال العملية حالياً. تحقق من البيانات وحاول مجدداً.", "We couldn't complete that request. Check your details and try again.")
}

export function AuthForm({ language }: { language: AuthLanguage }) {
  const en = language === "en"
  const tr = (ar: string, english: string) => en ? english : ar
  const [mode, setMode] = useState<Mode>("signup")
  const [accountType, setAccountType] = useState<"buyer" | "seller">("buyer")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState<{ ar: string; en: string } | null>(null)
  const [busy, setBusy] = useState(false)
  const router = useRouter()

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage(null)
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
          setMessage({ ar: "أُنشئ الحساب. افتح رسالة التأكيد في بريدك الإلكتروني، ثم عد لتسجيل الدخول.", en: "Account created. Open the confirmation email, then return to sign in." })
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
      const errorText = error instanceof Error ? error.message : "unexpected"
      setMessage({ ar: authMessage(errorText, "ar"), en: authMessage(errorText, "en") })
    } finally {
      setBusy(false)
    }
  }

  return (
    <div id="auth-form">
      <div className="mb-7"><h2 className="font-serif text-2xl font-extrabold">{mode === "signup" ? tr("أنشئ حساب وسيط", "Create a WASEET account") : tr("مرحباً بعودتك", "Welcome back")}</h2><p className="mt-2 text-sm leading-6 text-muted">{mode === "signup" ? tr("أنشئ حسابك للوصول إلى الخدمات ومتابعة تداول السكر.", "Create an account to access services and track sugar trades.") : tr("سجّل الدخول لطلبات الخدمة ومساحة التداول.", "Sign in to view service requests and your trade workspace.")}</p></div>
      <div className="mb-6 flex rounded-xl bg-background p-1" role="tablist" aria-label={tr("نوع العملية", "Account action")}>
        <button type="button" role="tab" aria-selected={mode === "signup"} onClick={() => { setMode("signup"); setMessage(null) }} className={`flex-1 rounded-lg px-3 py-2.5 text-sm font-bold transition-colors ${mode === "signup" ? "bg-surface text-foreground shadow-sm" : "text-muted"}`}>{tr("إنشاء حساب", "Create account")}</button>
        <button type="button" role="tab" aria-selected={mode === "login"} onClick={() => { setMode("login"); setMessage(null) }} className={`flex-1 rounded-lg px-3 py-2.5 text-sm font-bold transition-colors ${mode === "login" ? "bg-surface text-foreground shadow-sm" : "text-muted"}`}>{tr("تسجيل الدخول", "Sign in")}</button>
      </div>
      <form onSubmit={submit} className="flex flex-col gap-4">
        {mode === "signup" && <>
          <label className="flex flex-col gap-2 text-sm font-semibold">{tr("الاسم الكامل", "Full name")}<input name="name" required minLength={2} maxLength={100} autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} className="rounded-xl border border-border bg-surface px-4 py-3 focus-visible:ring-2 focus-visible:ring-accent focus-visible:border-accent" placeholder={tr("الاسم كما يظهر في حسابك", "Name as it appears on your account")} /></label>
          <fieldset className="flex flex-col gap-2"><legend className="mb-2 text-sm font-semibold">{tr("نوع الحساب", "Account type")}</legend><div className="grid grid-cols-2 gap-3">
            {(["buyer", "seller"] as const).map((type) => <label key={type} className={`cursor-pointer rounded-xl border p-3 transition-colors focus-within:ring-2 focus-within:ring-accent ${accountType === type ? "border-accent bg-accent/5" : "border-border"}`}><input type="radio" name="accountType" value={type} checked={accountType === type} onChange={() => setAccountType(type)} className="sr-only" /><span className="block text-sm font-bold">{type === "buyer" ? tr("حساب مشتري", "Buyer account") : tr("حساب بائع", "Seller account")}</span><span className="mt-1 block text-xs leading-5 text-muted">{type === "buyer" ? tr("لإرسال طلبات شراء السكر", "Submit sugar purchase requests") : tr("لعرض الكميات المتاحة للبيع", "List available sugar quantities")}</span></label>)}
          </div></fieldset>
        </>}
        <label className="flex flex-col gap-2 text-sm font-semibold">{tr("البريد الإلكتروني", "Email address")}<input name="email" required type="email" autoComplete="email" spellCheck={false} value={email} onChange={(event) => setEmail(event.target.value)} className="rounded-xl border border-border bg-surface px-4 py-3 focus-visible:ring-2 focus-visible:ring-accent focus-visible:border-accent" placeholder="name@company.com" /></label>
        <label className="flex flex-col gap-2 text-sm font-semibold">{tr("كلمة المرور", "Password")}<input name="password" required type="password" minLength={8} autoComplete={mode === "signup" ? "new-password" : "current-password"} value={password} onChange={(event) => setPassword(event.target.value)} className="rounded-xl border border-border bg-surface px-4 py-3 focus-visible:ring-2 focus-visible:ring-accent focus-visible:border-accent" placeholder={tr("8 أحرف على الأقل", "At least 8 characters")} /></label>
        {message && <p role="status" aria-live="polite" className="rounded-xl bg-background px-4 py-3 text-sm leading-6 text-foreground">{message[language]}</p>}
        <button type="submit" disabled={busy} className="mt-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-bold text-surface transition-colors hover:opacity-90 disabled:cursor-wait disabled:opacity-60">{busy ? tr("جارٍ المعالجة...", "Working...") : mode === "signup" ? tr("إنشاء الحساب", "Create account") : tr("تسجيل الدخول", "Sign in")}</button>
      </form>
    </div>
  )
}
