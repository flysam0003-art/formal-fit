"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { ArrowRight, LogOut, ShieldCheck } from "lucide-react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"

type Status = "pending" | "reviewing" | "accepted" | "rejected" | "completed"
export type AdminTrade = { id: string; user_id: string; trade_type: "buy" | "sell"; product_name: string; quantity_mt: number | string; origin_country: string; destination_port: string; target_price: number | string | null; notes: string; status: Status; created_at: string; display_name: string }
const labels: Record<Status, string> = { pending: "بانتظار المراجعة", reviewing: "قيد المراجعة", accepted: "مقبول", rejected: "مرفوض", completed: "مكتمل" }

export function AdminPanel({ initialTrades }: { initialTrades: AdminTrade[] }) {
  const [trades, setTrades] = useState(initialTrades)
  const [message, setMessage] = useState("")
  const [busyId, setBusyId] = useState<string | null>(null)
  const router = useRouter()

  async function updateStatus(id: string, status: Status) {
    setBusyId(id)
    setMessage("")
    try {
      const response = await fetch("/api/admin/trades", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, status }) })
      if (!response.ok) throw new Error("تعذر تحديث حالة الطلب. تحقق من صلاحيات الحساب.")
      setTrades((current) => current.map((trade) => trade.id === id ? { ...trade, status } : trade))
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "حدث خطأ غير متوقع.")
    } finally {
      setBusyId(null)
    }
  }

  async function signOut() {
    await createClient().auth.signOut()
    router.replace("/auth")
    router.refresh()
  }

  return <main className="min-h-screen"><header className="flex items-center justify-between border-b border-slate-200 bg-surface px-4 py-4 sm:px-8"><Link href="/" className="flex items-center gap-3"><Image src="/brand/waseet-logo.png" alt="شعار وسيط" width={42} height={42} className="size-10 rounded-xl object-contain" /><span className="font-extrabold">WASEET <span className="mr-2 text-sm font-medium text-muted">إدارة المنصة</span></span></Link><div className="flex items-center gap-3"><span className="hidden items-center gap-2 text-xs font-semibold text-muted sm:flex"><ShieldCheck className="size-4 text-accent" />صلاحيات مسؤول</span><button type="button" onClick={signOut} aria-label="تسجيل الخروج" className="rounded-lg border border-slate-200 p-2 text-muted"><LogOut className="size-4" /></button></div></header>
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-8"><Link href="/" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-foreground"><ArrowRight className="size-4" />العودة للمنصة</Link><div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-sm font-bold text-accent">مكتب العمليات</p><h1 className="mt-1 text-3xl font-extrabold">طلبات البيع والشراء</h1><p className="mt-2 text-sm text-muted">راجع الطلبات الواردة وحدّث حالة المتابعة.</p></div><span className="w-fit rounded-full bg-surface px-4 py-2 text-sm font-bold shadow-sm">{trades.length} طلب</span></div>
    {message && <p role="alert" className="mb-4 rounded-xl border border-slate-200 bg-surface px-4 py-3 text-sm">{message}</p>}
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-surface"><div className="divide-y divide-slate-100">{trades.map((trade) => <article key={trade.id} className="grid gap-4 p-5 lg:grid-cols-[1.2fr_1fr_1fr_auto] lg:items-center lg:px-6"><div><div className="mb-1 flex items-center gap-2"><h2 className="font-bold">{trade.product_name}</h2><span className="rounded-full bg-background px-2 py-0.5 text-[11px] font-bold">{trade.trade_type === "buy" ? "شراء" : "بيع"}</span></div><p className="text-sm text-muted">{trade.display_name} · {Number(trade.quantity_mt).toLocaleString("ar")} طن متري</p></div><p className="text-sm text-muted">{trade.origin_country || "بلد المنشأ غير محدد"}{trade.destination_port ? ` · ${trade.destination_port}` : ""}</p><div><p className="text-sm font-semibold">{trade.target_price === null ? "السعر: تفاوض" : `السعر المستهدف: ${Number(trade.target_price).toLocaleString("ar")}`}</p><p className="mt-1 text-xs text-muted">{new Date(trade.created_at).toLocaleDateString("ar")}</p></div><label className="flex items-center gap-2 text-xs font-bold text-muted">الحالة<select aria-label={`حالة الطلب: ${trade.product_name}`} value={trade.status} disabled={busyId === trade.id} onChange={(event) => updateStatus(trade.id, event.target.value as Status)} className="rounded-lg border border-slate-200 bg-surface px-2 py-2 text-xs text-foreground"><option value="pending">{labels.pending}</option><option value="reviewing">{labels.reviewing}</option><option value="accepted">{labels.accepted}</option><option value="rejected">{labels.rejected}</option><option value="completed">{labels.completed}</option></select></label>{trade.notes && <p className="text-sm leading-6 text-muted lg:col-span-4">ملاحظات: {trade.notes}</p>}</article>)}{!trades.length && <p className="px-5 py-16 text-center text-sm text-muted">لا توجد طلبات تداول حتى الآن.</p>}</div></section></div></main>
}
