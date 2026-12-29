import SiteDirectory from '@/components/SiteDirectory'
import { directory, type DirectoryEntry } from '@/lib/directory'
import { listPublishedContent } from '@/lib/content'
import { pageMetadata } from '@/lib/metadata'

export const revalidate = 60
export const metadata = pageMetadata('/explore', 'Explore Asili Tech', 'Search products, research notes, insights and public updates from Asili Tech.')

export default async function ExplorePage() {
  const { items, status } = await listPublishedContent()
  const updates: DirectoryEntry[] = items.map(item => ({
    href: '/updates/' + encodeURIComponent(item.slug),
    title: item.title,
    description: item.summary || 'Public update from Asili Tech.',
    category: 'Updates',
  }))
  return (
    <>
      <section className="bg-asili-cream">
        <div className="section-container py-12 md:py-16">
          <h1>Find what you’re looking for.</h1>
          <p className="mt-4 max-w-2xl text-lg leading-7 text-gray-700">Explore products, research notes, founder insights and public updates in one place.</p>
        </div>
      </section>
      <section className="section-container py-10 md:py-14">
        {status !== 'available' && <p className="mb-5 rounded-lg bg-asili-cream p-4 text-sm text-gray-700">Live updates are temporarily unavailable. The website’s articles and product pages remain searchable.</p>}
        <SiteDirectory entries={[...directory, ...updates]} />
      </section>
    </>
  )
}
