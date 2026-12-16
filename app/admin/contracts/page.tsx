import { redirect } from "next/navigation"
import { ContractCenter } from "@/components/waseet/contract-center"
import { createClient } from "@/lib/supabase/server"

export const dynamic = "force-dynamic"
export const metadata = { title: "مركز العقود | وسيط" }

export default async function ContractsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/auth?next=/admin/contracts")
  if (user.app_metadata?.platform_role !== "admin") redirect("/workspace")
  return <ContractCenter />
}
