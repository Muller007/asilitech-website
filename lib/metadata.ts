import type { Metadata } from 'next'
import { site } from './site'

export function pageMetadata(path: string, title: string, description: string, image = '/logo.png', type: 'website' | 'article' = 'website'): Metadata {
  const fullTitle = title + ' | ' + site.name
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: site.name,
      title: fullTitle,
      description,
      locale: 'en_ZA',
      images: [{ url: image, alt: site.name }],
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [image] },
  }
}

export function siteUrl(): string {
  try {
    const url = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://' + site.domain)
    if (url.protocol === 'https:' && !url.username && !url.password && !url.search && !url.hash && url.pathname === '/') return url.origin
  } catch { /* Fall back to the configured public domain. */ }
  return 'https://' + site.domain
}
