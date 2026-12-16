import { PhaseOneScreen } from "@/components/waseet/phase-one"

export const metadata = { title: "غرفة الصفقة | وسيط", description: "غرفة صفقة تجريبية مع مراحل العمل ومركز العقود." }

export default async function DealRoomPage({ params }: { params: Promise<{ dealId: string }> }) {
  const { dealId } = await params
  return <PhaseOneScreen screen="deal" offerId={dealId} />
}
