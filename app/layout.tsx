import type { Metadata, Viewport } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "وسيط | سوق السكر والتجارة الدولية",
  description: "منصة عربية تجمع سوق السكر البرازيلي مع أدوات وساطة ومتابعة صفقات تجارية بين الشركات.",
  keywords: ["وسيط", "سوق السكر", "خدمات الأعمال", "تجارة السكر", "ICUMSA 45", "طلبات شراء وبيع"],
  openGraph: {
    title: "وسيط | سوق السكر والتجارة الدولية",
    description: "تصفح عروض السكر الاسترشادية وتابع صفقاتك من مساحة وسيط.",
    locale: "ar_SA",
    type: "website",
  },
}

export const viewport: Viewport = { themeColor: "#174a37", width: "device-width", initialScale: 1 }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className="bg-background">
      <body className="min-h-screen bg-background font-sans text-foreground">{children}</body>
    </html>
  )
}
