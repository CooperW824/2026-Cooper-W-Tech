import { Geist, Geist_Mono, Nunito_Sans, Inter } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
import { Header } from "@/components/layout/header"
import Footer from "@/components/layout/footer"
import { Metadata } from "next"

const interHeading = Inter({ subsets: ["latin"], variable: "--font-heading" })

const nunitoSans = Nunito_Sans({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "Cooper Werner's Portfolio",
  description: "I am an Electrical Engineer and lifelong learner with a strong work ethic, an unyielding attention to detail, and a passion for designing the next generation of computing technology.",
  creator: "Cooper Werner",
  keywords: ["Electrical Engineering", "Engineering", "PCB Designer", "IC Designer", "Embedded Systems Engineer"]
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        nunitoSans.variable,
        interHeading.variable
      )}
    >
      <body className="flex flex-col h-svh">
        <ThemeProvider>
          <Header />
          <div className="shrink grow basis-auto flex-col">{children}</div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
