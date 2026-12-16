"use client"

import Link from "next/link"
import { useEffect, useRef, useState, type FormEvent } from "react"
import { useRouter } from "next/navigation"
import { ArrowUpLeft, Check, Clock3, Sparkles, Star, X } from "lucide-react"

export type ServiceListing = {
  slug: string
  title: string
  description: string
  category: string
  provider: string
  priceLabel: string
  rating?: number
}

export type ServiceRequest = {
  id: string
  service_title: string
  status: "pending" | "reviewing" | "accepted" | "rejected" | "completed"
  created_at: string
}

const statusLabels: Record<ServiceRequest["status"], string> = {
  pending: "بانتظار المراجعة",
  reviewing: "قيد المراجعة",
  accepted: "مقبول",
  rejected: "مرفوض",
  completed: "مكتمل",
}

export function ServiceMarketplace({ services, requests, authenticated = true, showRequests = true }: { services: ServiceListing[]; requests: ServiceRequest[]; authenticated?: boolean; showRequests?: boolean }) {
  const [selectedService, setSelectedService] = useState<ServiceListing | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const [notice, setNotice] = useState("")
  const dialogRef = useRef<HTMLDialogElement>(null)
  const router = useRouter()

  useEffect(() => {
    if (selectedService && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal()
    }
  }, [selectedService])

  function openRequest(service: ServiceListing) {
    setError("")
    setNotice("")
    setSelectedService(service)
  }

  function closeRequest() {
    dialogRef.current?.close()
    setSelectedService(null)
    setError("")
  }

  async function submitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!selectedService) return
    const form = event.currentTarget
    const details = String(new FormData(form).get("details") ?? "").trim()
    setBusy(true)
    setError("")

    try {
      const response = await fetch("/api/service-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ serviceSlug: selectedService.slug, details }),
      })
      const result = await response.json().catch(() => null)
      if (!response.ok) throw new Error(result?.message ?? "تعذر إرسال طلبك. حاول مجدداً.")
      setNotice("وصل طلبك إلى فريق وسيط، ويمكنك متابعة حالته أدناه.")
      closeRequest()
      router.refresh()
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "تعذر الاتصال بالمنصة. حاول مجدداً.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <section id="services" className="mt-12 scroll-mt-24">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-sm font-bold text-accent">سوق الخدمات</p>
            <h2 className="text-2xl font-extrabold sm:text-3xl">خبرات تكمل أعمالك</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">تصفّح الخدمات المهنية واطلب تواصلاً من فريق وسيط لمتابعة احتياجك.</p>
          </div>
          <span className="w-fit rounded-full bg-surface px-3 py-1.5 text-xs font-bold text-muted">{services.length} خدمات متاحة</span>
        </div>

        {services.length ? <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => <article key={service.slug} className="flex min-h-[310px] flex-col rounded-2xl border border-border bg-surface p-5 transition-shadow hover:shadow-lg hover:shadow-primary/5 sm:p-6">
            <div className="mb-5 flex items-center justify-between gap-3">
              <span className="rounded-full bg-background px-3 py-1.5 text-xs font-bold text-muted">{service.category}</span>
              <span aria-label={service.rating ? `تقييم ${service.rating} من 5` : "خدمة جديدة"} className="inline-flex items-center gap-1.5 rounded-full bg-background px-3 py-1.5 text-sm font-bold"><Star aria-hidden="true" className="size-4 text-accent" />{service.rating?.toFixed(1) ?? "جديد"}</span>
            </div>
            <h3 className="text-lg font-extrabold">{service.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-6 text-muted">{service.description}</p>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
              <div><p className="text-xs text-muted">مقدم الخدمة</p><p className="mt-1 text-sm font-bold">{service.provider}</p></div>
              <p className="text-sm font-extrabold text-primary">{service.priceLabel}</p>
            </div>
            {authenticated ? <button type="button" onClick={() => openRequest(service)} className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-surface transition-opacity hover:opacity-90">
              اطلب الخدمة <ArrowUpLeft className="size-4" />
            </button> : <Link href="/auth?next=/workspace" className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-surface transition-opacity hover:opacity-90">
              سجّل الدخول لطلب الخدمة <ArrowUpLeft className="size-4" />
            </Link>}
          </article>)}
        </div> : <div className="rounded-2xl border border-border bg-surface px-6 py-12 text-center text-sm text-muted">لا توجد خدمات منشورة حالياً.</div>}
      </section>

      {showRequests && <section id="service-requests" className="mt-10 scroll-mt-24 overflow-hidden rounded-2xl border border-border bg-surface">
        <div className="flex flex-col justify-between gap-3 border-b border-border p-5 sm:flex-row sm:items-center sm:p-6">
          <div><p className="mb-1 text-sm font-bold text-accent">متابعة الطلبات</p><h2 className="text-lg font-extrabold">طلبات الخدمات</h2><p className="mt-1 text-sm text-muted">تابع حالة تواصلك مع مقدمي الخدمات.</p></div>
          <span className="w-fit rounded-full bg-background px-3 py-1.5 text-xs font-bold text-muted">{requests.length} طلب</span>
        </div>
        {notice && <p role="status" aria-live="polite" className="m-5 rounded-xl border border-border bg-background px-4 py-3 text-sm sm:mx-6">{notice}</p>}
        {requests.length ? <div className="divide-y divide-border">{requests.map((request) => <article key={request.id} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div><h3 className="font-bold">{request.service_title}</h3><p className="mt-1 flex items-center gap-1.5 text-xs text-muted"><Clock3 className="size-3.5" />طلب خدمة</p></div>
          <div className="flex items-center gap-3"><span className="rounded-full bg-background px-3 py-1.5 text-xs font-bold">{statusLabels[request.status]}</span><time className="text-xs text-muted" dateTime={request.created_at}>{new Date(request.created_at).toLocaleDateString("ar-SA")}</time></div>
        </article>)}</div> : <div className="px-6 py-10 text-center"><div className="mx-auto mb-3 flex size-11 items-center justify-center rounded-xl bg-background text-muted"><Sparkles className="size-5" /></div><p className="font-bold">لم تطلب خدمة بعد</p><p className="mt-1 text-sm text-muted">اختر خدمة مناسبة وسيظهر طلبك هنا لمتابعته.</p></div>}
      </section>}

      <dialog ref={dialogRef} onClose={() => { setSelectedService(null); setError("") }} aria-labelledby="service-request-heading" className="m-auto w-[calc(100%-2rem)] max-w-xl rounded-3xl border border-border bg-surface p-0 text-foreground shadow-2xl backdrop:bg-foreground/40">
        {selectedService && <div className="p-6 sm:p-8">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div><p className="text-sm font-bold text-accent">طلب خدمة جديدة</p><h2 id="service-request-heading" className="mt-1 text-2xl font-extrabold">{selectedService.title}</h2><p className="mt-2 text-sm text-muted">{selectedService.provider} · {selectedService.priceLabel}</p></div>
            <button type="button" aria-label="إغلاق" onClick={closeRequest} className="rounded-lg p-2 hover:bg-background"><X className="size-5" /></button>
          </div>
          <form onSubmit={submitRequest} className="flex flex-col gap-4">
            <label htmlFor="service-details" className="flex flex-col gap-2 text-sm font-semibold">اشرح احتياجك للفريق<textarea id="service-details" name="details" required minLength={10} maxLength={2000} rows={5} className="rounded-xl border border-border bg-background px-4 py-3 text-foreground" placeholder="اكتب نبذة عن المطلوب، النطاق، وأي تفاصيل تساعدنا على متابعتك." /></label>
            {error && <p role="alert" className="rounded-xl border border-border bg-background px-4 py-3 text-sm">{error}</p>}
            <p className="flex items-center gap-2 text-xs leading-5 text-muted"><Star className="size-4 shrink-0 text-accent" />سيطّلع فريق وسيط على طلبك ويتواصل معك بشأن الخطوة التالية.</p>
            <button type="submit" disabled={busy} className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 font-bold text-surface disabled:opacity-60">{busy ? "جارٍ إرسال الطلب..." : <><Check className="size-4" />إرسال الطلب</>}</button>
          </form>
        </div>}
      </dialog>
    </>
  )
}
