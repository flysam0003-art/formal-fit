import type { Metadata, Viewport } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "وسيط | سوق تجارة السكر بين الشركات",
  description: "منصة وساطة تجارية تربط المشترين والبائعين بواجهة موحدة لإنشاء طلبات السكر ومتابعتها بأمان ووضوح.",
  keywords: ["وسيط", "سوق السكر", "تجارة السكر", "ICUMSA 45", "طلبات شراء وبيع", "وساطة تجارية"],
  openGraph: {
    title: "وسيط | سوق تجارة السكر بين الشركات",
    description: "أنشئ طلب شراء أو بيع وتابع خطوات الصفقة عبر مساحة وسيط." ,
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
