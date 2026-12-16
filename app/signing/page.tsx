import { PhaseOneScreen } from "@/components/waseet/phase-one"

export const metadata = { title: "مراجعة التوقيع التجريبي | وسيط", description: "معاينة توقيع تجريبية دون إنشاء توقيع قانوني." }

export default function SigningPage() {
  return <PhaseOneScreen screen="sign" />
}
