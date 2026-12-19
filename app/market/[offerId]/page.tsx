import { PhaseOneScreen } from "@/components/waseet/phase-one"

export const metadata = { title: "تفاصيل عرض السكر | وسيط", description: "مواصفات عرض سكر تجريبي وسعر إرشادي غير ملزم." }

export default async function OfferDetailPage({ params }: { params: Promise<{ offerId: string }> }) {
  const { offerId } = await params
  return <PhaseOneScreen screen="offer" offerId={offerId} />
}
