import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import './globals.css'

const geist = Geist({ subsets: ["latin"], variable: '--font-geist-sans' });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: '--font-geist-mono' });

export const metadata: Metadata = {
  title: 'M2M Ferries | Maharashtra\'s Premier Ro-Pax Ferry Service',
  description: 'Book your M2M Ferry tickets online. Travel between Mumbai and Alibaug with car, bikes & buses. Year-round operation even during monsoons.',
  keywords: 'ferry, Alibaug, Mumbai, RORO, speed boat, charter, M2M, ferries',
  authors: [{ name: 'M2M Ferries' }],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://www.m2mferries.com',
    siteName: 'M2M Ferries',
    title: 'M2M Ferries | Maharashtra\'s Premier Ro-Pax Ferry Service',
    description: 'Book your M2M Ferry tickets online. Travel between Mumbai and Alibaug with car, bikes & buses.',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#003d7a',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${geist.variable} ${geistMono.variable} font-sans antialiased`}>
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
