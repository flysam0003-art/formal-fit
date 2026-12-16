"use client"

import { type FormEvent, useState } from "react"
import { useRouter } from "next/navigation"

export function AdminBootstrapForm() {
  const [code, setCode] = useState("")
  const [message, setMessage] = useState("")
  const [busy, setBusy] = useState(false)
  const router = useRouter()

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setMessage("")
    try {
      const response = await fetch("/api/admin/bootstrap", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code }) })
      const result = await response.json()
      if (!response.ok) throw new Error(result.message ?? "تعذر تهيئة المسؤول.")
      setMessage("تم تفعيل حساب المسؤول. جارٍ فتح لوحة الإدارة...")
      router.replace("/admin")
      router.refresh()
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "تعذر إكمال العملية.")
    } finally {
      setBusy(false)
    }
  }

  return <form onSubmit={submit} className="mt-7 flex flex-col gap-4"><label className="flex flex-col gap-2 text-sm font-semibold">رمز مسؤول المنصة (لمرة واحدة)<input name="bootstrap_code" required minLength={32} autoComplete="one-time-code" type="password" value={code} onChange={(event) => setCode(event.target.value)} className="rounded-xl border border-border bg-surface px-4 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent" placeholder="أدخل الرمز السري" /></label>{message && <p role="status" aria-live="polite" className="rounded-xl bg-background px-4 py-3 text-sm leading-6">{message}</p>}<button type="submit" disabled={busy} className="rounded-xl bg-primary px-5 py-3.5 font-bold text-surface transition-colors hover:bg-primary/90 disabled:opacity-60">{busy ? "جارٍ التحقق..." : "تفعيل المسؤول الأول"}</button></form>
}
