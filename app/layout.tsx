import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  metadataBase: new URL('https://asilitech.com'),
  title: {
    default: 'Asili Tech | Digital infrastructure for economic participation',
    template: '%s | Asili Tech',
  },
  description: 'Asili Tech is an Africa-first technology and research venture exploring trusted digital infrastructure for financial visibility, professional identity and economic participation.',
  applicationName: 'Asili Tech',
  icons: { icon: '/icon.svg', shortcut: '/icon.svg' },
  openGraph: {
    title: 'Asili Tech | Digital infrastructure for economic participation',
    description: 'Research-led technology for financial visibility, professional identity and trusted economic participation.',
    url: 'https://asilitech.com',
    siteName: 'Asili Tech',
    type: 'website',
    images: [{ url: '/asili-logo.svg', width: 620, height: 150, alt: 'Asili Tech' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Asili Tech | Digital infrastructure for economic participation',
    description: 'Research-led technology for financial visibility, professional identity and trusted economic participation.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA">
      <body className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
