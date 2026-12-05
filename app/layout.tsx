import type { Metadata, Viewport } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "وسيط | تداول السكر العالمي",
  description: "وسيط منصة عربية لتجارة السكر الدولية، تجمع المشترين والبائعين وتسهّل متابعة طلبات التوريد والتصدير.",
  keywords: ["وسيط", "تجارة السكر", "ICUMSA 45", "تجارة دولية", "طلبات شراء وبيع"],
  openGraph: {
    title: "وسيط | تداول السكر العالمي",
    description: "بوابة موثوقة لتجارة السكر الدولية والتواصل بين المشترين والبائعين.",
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
