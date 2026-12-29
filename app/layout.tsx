import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { siteUrl } from '@/lib/metadata'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: 'Asili Tech | Digital infrastructure for economic participation',
    template: '%s | Asili Tech',
  },
  description: 'Research-led technology for financial visibility, professional identity and economic participation.',
  applicationName: 'Asili Tech',
  icons: { icon: '/logo.png', apple: '/logo.png' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA">
      <body className="flex min-h-screen flex-col">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header />
        <main id="main-content" tabIndex={-1} className="min-w-0 flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
