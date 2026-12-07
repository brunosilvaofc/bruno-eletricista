import React from "react"
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { business } from '@/lib/site'
import './globals.css'

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

export const metadata: Metadata = {
  title: `${business.name} | Serviços elétricos | ${business.city}`,
  description: `Instalação, manutenção e reparos elétricos para sua casa ou empresa. Área de atendimento: ${business.location}. Fale com Bruno: ${business.phone}. ${business.hours}.`,
  keywords: ['eletricista', 'serviços elétricos', 'instalação elétrica', business.city, business.region, 'reparos elétricos'].filter(Boolean),
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.className} ${inter.variable} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
