import type { Metadata, Viewport } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "وسيط | سوق الخدمات والتجارة الدولية",
  description: "منصة عربية تجمع خدمات الأعمال المتخصصة مع مساحة موحدة لطلبات تجارة السكر الدولية ومتابعتها.",
  keywords: ["وسيط", "سوق الخدمات", "خدمات الأعمال", "تجارة السكر", "ICUMSA 45", "طلبات شراء وبيع"],
  openGraph: {
    title: "وسيط | سوق الخدمات والتجارة الدولية",
    description: "اكتشف خدمات الأعمال وتابع طلبات تجارة السكر من مساحة موحدة.",
    locale: "ar_SA",
    type: "website",
  },
}

export const viewport: Viewport = { themeColor: "#174a37", width: "device-width", initialScale: 1 }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className="bg-background">
      <head>
        <link rel="preconnect" href="https://hebbkx1anhila5yf.public.blob.vercel-storage.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground">{children}</body>
    </html>
  )
}
