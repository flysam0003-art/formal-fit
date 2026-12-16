import Link from "next/link"
import { ArrowRight, ClipboardCheck, FileClock, ShieldAlert } from "lucide-react"

type Mode = "compliance" | "audit"

export function AdminOperations({ mode }: { mode: Mode }) {
  const compliance = mode === "compliance"
  const title = compliance ? "مراجعة الامتثال" : "سجل التدقيق"
  const rows = compliance ? [
    ["شركة برازيليا للسكر", "KYB وتفويض الموقّع", "بانتظار المراجعة", "16 ديسمبر 2026"],
    ["مؤسسة الخليج للتوريد", "مطابقة بيانات الشركة", "مطلوب مستند إضافي", "15 ديسمبر 2026"],
    ["صفقة WST-2026-1038", "تحقق الأداة البنكية", "لم يبدأ التحقق البنكي", "14 ديسمبر 2026"],
  ] : [
    ["WST-2026-1042", "إنشاء طلب شراء", "مستخدم تجريبي", "16 ديسمبر 2026 · 10:42"],
    ["WAS-SUP · v1", "إنشاء مسودة نموذج", "مكتب التداول", "16 ديسمبر 2026 · 10:18"],
    ["WST-2026-1038", "تحديث مرحلة الصفقة", "مسؤول المنصة", "15 ديسمبر 2026 · 17:06"],
  ]
  return <main className="min-h-screen bg-background text-foreground" dir="rtl"><header className="flex items-center justify-between border-b border-border bg-surface px-4 py-4 sm:px-8"><Link href="/admin" className="inline-flex items-center gap-2 text-sm font-bold text-primary"><ArrowRight className="size-4"/>إدارة المنصة</Link><span className="text-sm font-semibold text-muted">{compliance ? "الامتثال" : "سجل التدقيق"}</span></header><div className="mx-auto max-w-7xl px-4 py-8 sm:px-8"><p className="text-sm font-bold text-accent">مكتب العمليات</p><h1 className="mt-1 text-3xl font-extrabold">{title}</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{compliance ? "قائمة عرض توضيحية لبوابات KYB وصلاحيات الموقّعين والتحقق من الأدوات البنكية. أي اعتماد حقيقي يتطلب تحققاً مستقلاً موثقاً." : "أمثلة واجهة لسجل أحداث غير قابل للتعديل. لم يتم تفعيل تخزين أحداث التدقيق في هذه المرحلة."}</p><div className="mt-6 grid gap-4 sm:grid-cols-3"><article className="rounded-2xl border border-border bg-surface p-5"><div className="flex items-center gap-2 text-accent"><ShieldAlert className="size-5"/><span className="text-sm font-bold">{compliance ? "بنود تحتاج مراجعة" : "النطاق"}</span></div><p className="mt-3 text-2xl font-extrabold">{compliance ? "3" : "نموذج"}</p></article><article className="rounded-2xl border border-border bg-surface p-5"><div className="flex items-center gap-2 text-primary"><ClipboardCheck className="size-5"/><span className="text-sm font-bold">البوابة التالية</span></div><p className="mt-3 text-sm font-bold">{compliance ? "مراجعة مستندات الشركة" : "عرض سجل الأحداث"}</p></article><article className="rounded-2xl border border-border bg-surface p-5"><div className="flex items-center gap-2 text-muted"><FileClock className="size-5"/><span className="text-sm font-bold">البيانات</span></div><p className="mt-3 text-sm font-bold">بيانات نموذجية فقط</p></article></div><section className="mt-6 overflow-hidden rounded-2xl border border-border bg-surface"><div className="divide-y divide-border">{rows.map((row) => <article key={row.join("-")} className="grid gap-2 p-5 sm:grid-cols-[1fr_1.2fr_1fr_auto] sm:items-center"><h2 className="font-bold">{row[0]}</h2><p className="text-sm text-muted">{row[1]}</p><span className="w-fit rounded-full bg-background px-3 py-1 text-xs font-bold">{row[2]}</span><time className="text-xs text-muted">{row[3]}</time></article>)}</div></section><p className="mt-5 text-xs leading-6 text-muted">حالة واجهة أولية فقط. لا تُعتبر هذه البيانات سجلاً أو قرار امتثال فعلياً.</p></div></main>
}
