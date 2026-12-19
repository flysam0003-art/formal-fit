import type { Metadata, Viewport } from "next"
import { IBM_Plex_Sans_Arabic, Inter } from "next/font/google"
import "./globals.css"

const arabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic", "latin"], variable: "--font-arabic", weight: ["400", "500", "600", "700"] })
const latin = Inter({ subsets: ["latin"], variable: "--font-latin" })

export const metadata: Metadata = {
  title: "WASEET | وساطة تجارة السكر بين الشركات",
  description: "وسيط تجاري يربط شركات السكر في البرازيل والإمارات. استعرض عروضاً إرشادية وتابع الصفقات والعقود في مكان واحد.",
  keywords: ["وسيط", "WASEET", "سوق السكر", "تجارة السكر", "ICUMSA", "وساطة تجارية"],
  openGraph: {
    title: "وسيط | سوق تجارة السكر بين الشركات",
    description: "أنشئ طلب شراء أو بيع وتابع خطوات الصفقة عبر مساحة وسيط.",
    locale: "ar_AE",
    type: "website",
  },
}

export const viewport: Viewport = { themeColor: "#0F4D2A", width: "device-width", initialScale: 1 }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className={`bg-background ${arabic.variable} ${latin.variable}`}>
      <body className="min-h-screen bg-background font-sans text-foreground">{children}</body>
    </html>
  )
}
