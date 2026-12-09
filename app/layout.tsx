import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  metadataBase: new URL('https://asilitech.com'),
  title: {
    default: 'Asili Tech | Make Every Contribution Count',
    template: '%s | Asili Tech',
  },
  description: 'Asili Tech is an African research, innovation and economic development organisation advancing economic visibility, recognition and participation.',
  applicationName: 'Asili Tech',
  openGraph: {
    title: 'Asili Tech | Make Every Contribution Count',
    description: 'Researching barriers to economic visibility, working alongside communities and developing practical ventures for a more inclusive economy.',
    url: 'https://asilitech.com',
    siteName: 'Asili Tech',
    type: 'website',
    images: [{ url: '/logo.png', width: 526, height: 526, alt: 'Asili Tech' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Asili Tech | Make Every Contribution Count',
    description: 'Research, recognition and practical action for more inclusive economies.',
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
