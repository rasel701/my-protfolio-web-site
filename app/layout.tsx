import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import CustomCursor from "@/components/custom-cursor"
import { ThemeProvider } from "@/components/theme-provider"
import { LenisScroll } from "@/lib/lenis-scroll"
import ScrollProgress from "@/components/scroll-progress"
import FloatingParticles from "@/components/floating-particles"
import Preloader from "@/components/preloader"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Rasel - Frontend Developer Portfolio",
  description:
    "Professional portfolio of Rasel, a passionate Frontend Developer specializing in modern web technologies",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans antialiased`} style={{ minHeight: "100vh" }}>
        <ThemeProvider>
          <Preloader />
          <ScrollProgress />
          <LenisScroll />
          <FloatingParticles />
          <CustomCursor />
          <div className="relative z-0">{children}</div>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
