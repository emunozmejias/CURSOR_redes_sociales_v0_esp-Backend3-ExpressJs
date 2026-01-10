import type React from "react"
import type { Metadata } from "next"
import { Geist } from "next/font/google"
import { AuthProvider } from "@/lib/auth-context"
import { SuppressFontWarnings } from "@/components/suppress-font-warnings"
import { ConditionalAnalytics } from "@/components/conditional-analytics"
import "./globals.css"

const geist = Geist({ 
  subsets: ["latin"],
  display: 'swap',
  // Preload configurado para evitar warnings
  preload: true,
  adjustFontFallback: true,
  // Fallback para evitar warnings de preload
  fallback: ['system-ui', 'arial'],
})

export const metadata: Metadata = {
  title: "SocialApp - Conecta con tu comunidad",
  description: "Una red social moderna para compartir momentos, conectar con personas y construir comunidad",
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
    <html lang="es" className={geist.className}>
      <body className={`${geist.className} antialiased`}>
        <SuppressFontWarnings />
        <AuthProvider>
          {children}
        </AuthProvider>
        <ConditionalAnalytics />
      </body>
    </html>
  )
}
