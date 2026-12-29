import type { MetadataRoute } from 'next'
import { directory } from '@/lib/directory'
import { listPublishedContent } from '@/lib/content'
import { siteUrl } from '@/lib/metadata'

export const revalidate = 60
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl()
  const { items } = await listPublishedContent()
  const routes: MetadataRoute.Sitemap = [...directory.map(entry => ({ url: base + entry.href })), { url: base + '/explore' }]
  return [...routes, ...items.map(item => ({
    url: base + '/updates/' + encodeURIComponent(item.slug),
    lastModified: new Date(item.updated_at),
  }))]
}
