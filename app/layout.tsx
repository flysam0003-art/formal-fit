import type { Metadata, Viewport } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "وسيط | تجارة السكر العالمية",
  description: "منصة وسيط لتجارة السكر العالمية — حسابات مشترين وبائعين، طلبات تداول، وإدارة عمليات آمنة.",
  keywords: ["وسيط", "تجارة السكر", "ICUMSA 45", "تجارة دولية", "طلبات شراء وبيع"],
}

export const viewport: Viewport = { themeColor: "#173650", width: "device-width", initialScale: 1 }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar" dir="rtl" className="bg-background"><body className="min-h-screen bg-background font-sans text-foreground">{children}</body></html>
}
