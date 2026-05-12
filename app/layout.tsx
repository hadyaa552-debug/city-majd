import type { Metadata } from "next"
import { Cairo } from "next/font/google"
import "./globals.css"

const cairo = Cairo({ subsets: ["arabic", "latin"], weight: ["300","400","600","700","900"] })

export const metadata: Metadata = {
  title: "Park St. Signature – Citystars Park St. | Sky Innovo",
  description: "Park St. Signature — مكاتب إدارية بمعايير ضيافة راقية داخل Citystars Park St. في القاهرة الجديدة. تبدأ من 185,000 جنيه/م². 5% مقدم وتقسيط حتى 8 سنوات.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className={cairo.className}>{children}</body>
    </html>
  )
}
