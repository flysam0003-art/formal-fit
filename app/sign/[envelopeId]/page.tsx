import { PhaseOneScreen } from "@/components/waseet/phase-one"

export const metadata = { title: "مراجعة التوقيع | وسيط", description: "معاينة توقيع تجريبية دون إنشاء توقيع إلكتروني." }

export default async function EnvelopeSigningPage({ params }: { params: Promise<{ envelopeId: string }> }) {
  await params
  return <PhaseOneScreen screen="sign" />
}
