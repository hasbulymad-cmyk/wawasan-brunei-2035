import type { Metadata } from "next"
import { Syne, Inter, JetBrains_Mono, Playfair_Display } from "next/font/google"
import { Cursor }         from "@/components/ui/Cursor"
import { SmoothScroll }   from "@/components/ui/SmoothScroll"
import { Preloader }      from "@/components/ui/Preloader"
import { ScrollProgress } from "@/components/ui/ScrollProgress"
import { BackToTop }      from "@/components/ui/BackToTop"
import "./globals.css"

const syne = Syne({
  subsets: ["latin"], weight: ["400","600","700","800"],
  variable: "--font-syne", display: "swap",
})
const inter = Inter({
  subsets: ["latin"], weight: ["300","400","500","600"],
  variable: "--font-inter", display: "swap",
})
const mono = JetBrains_Mono({
  subsets: ["latin"], weight: ["400","500"],
  variable: "--font-mono", display: "swap",
})
const playfair = Playfair_Display({
  subsets: ["latin"], style: ["italic"],
  variable: "--font-playfair", display: "swap",
})

export const metadata: Metadata = {
  title: "Wawasan Brunei 2035",
  description:
    "Brunei Darussalam's national vision — an educated people, quality of life, and a dynamic sustainable economy. 9 years remaining.",
  openGraph: {
    title: "Wawasan Brunei 2035",
    description: "A nation widely recognised for its educated people, quality of life, and dynamic economy. 9 years remaining.",
    type: "website",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${inter.variable} ${mono.variable} ${playfair.variable}`}
    >
      <body>
        <Preloader />
        <ScrollProgress />
        <Cursor />
        <SmoothScroll>{children}</SmoothScroll>
        <BackToTop />
      </body>
    </html>
  )
}
