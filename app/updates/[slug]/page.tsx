import Link from 'next/link'
import { notFound } from 'next/navigation'
import { cache } from 'react'
import { getPublishedContentBySlug } from '@/lib/content'
import { pageMetadata } from '@/lib/metadata'
import MarkdownContent from '@/components/markdown-content'

type Props = { params: Promise<{ slug: string }> }
const lookup = cache(getPublishedContentBySlug)

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const { item } = await lookup(slug)
  if (!item) return { title: 'Update unavailable', robots: { index: false, follow: true } }
  return pageMetadata('/updates/' + encodeURIComponent(item.slug), item.title, item.summary || 'An update from Asili Tech.', '/logo.png', 'article')
}

export default async function UpdateDetailPage({ params }: Props) {
  const { slug } = await params
  const { status, item } = await lookup(slug)
  if (status !== 'available') throw new Error('The public updates feed is temporarily unavailable')
  if (!item) notFound()

  return (
    <article className="section-container max-w-3xl py-14 md:py-20">
      <Link href="/updates" className="content-link mb-8">← All updates</Link>
      <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-asili-green">
        {item.content_type.replace(/_/g, ' ')}
        {item.published_at && <> · {new Date(item.published_at).toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Africa/Johannesburg' })}</>}
      </p>
      <h1 className="mb-6 break-words">{item.title}</h1>
      {item.summary && <p className="mb-8 text-xl leading-relaxed text-gray-600">{item.summary}</p>}
      {item.body ? <MarkdownContent content={item.body} /> : <p className="text-gray-600">This update does not have a full article body.</p>}
    </article>
  )
}
