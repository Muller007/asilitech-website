/** Public website CMS adapter. No private account or write access is needed. */
export type PublishedSummary = {
  id: string
  slug: string
  title: string
  summary: string | null
  content_type: string
  published_at: string | null
  updated_at: string
}

export type PublishedContent = PublishedSummary & { body: string | null }
type Availability = 'available' | 'unconfigured' | 'unavailable'
type ContentList = { status: Availability; items: PublishedSummary[] }
type ContentDetail = { status: Availability; item: PublishedContent | null }

const summaryFields = 'id,slug,title,summary,content_type,published_at,updated_at,status,visibility'
// Slugs are a single URL segment, never a path or a PostgREST expression.
const validSlug = (value: unknown): value is string =>
  typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/i.test(value) && value.length <= 160

function publicKey(key: string): boolean {
  if (key.startsWith('sb_publishable_')) return key.length > 'sb_publishable_'.length
  // Legacy Supabase JWTs are accepted only if they claim the anon role.
  try {
    const parts = key.split('.')
    if (parts.length !== 3) return false
    return JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8')).role === 'anon'
  } catch {
    return false
  }
}

function parseSummary(value: unknown): PublishedSummary | null {
  if (typeof value !== 'object' || value === null) return null
  const row = value as Record<string, unknown>
  if (
    row.status !== 'published' || row.visibility !== 'public' ||
    typeof row.id !== 'string' || !validSlug(row.slug) ||
    typeof row.title !== 'string' || !row.title.trim() ||
    (row.summary !== null && typeof row.summary !== 'string') ||
    typeof row.content_type !== 'string' ||
    (row.published_at !== null && (typeof row.published_at !== 'string' || !Number.isFinite(Date.parse(row.published_at)))) ||
    typeof row.updated_at !== 'string' || !Number.isFinite(Date.parse(row.updated_at))
  ) return null
  return { id: row.id, slug: row.slug, title: row.title, summary: row.summary, content_type: row.content_type, published_at: row.published_at, updated_at: row.updated_at } as PublishedSummary
}

async function requestRows(params: Record<string, string>): Promise<{ status: Availability; rows: unknown[] }> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url && !key) return { status: 'unconfigured', rows: [] }
  if (!url || !key || !publicKey(key)) return { status: 'unavailable', rows: [] }

  try {
    const project = new URL(url)
    if (project.protocol !== 'https:' || project.username || project.password || project.search || project.hash || project.pathname !== '/') {
      return { status: 'unavailable', rows: [] }
    }
    const endpoint = new URL('/rest/v1/public_content', project)
    endpoint.searchParams.set('status', 'eq.published')
    endpoint.searchParams.set('visibility', 'eq.public')
    for (const [name, value] of Object.entries(params)) endpoint.searchParams.set(name, value)
    const response = await fetch(endpoint, {
      headers: { apikey: key, Accept: 'application/json' },
      redirect: 'error',
      signal: AbortSignal.timeout(4500),
      next: { revalidate: 60 },
    })
    if (!response.ok) return { status: 'unavailable', rows: [] }
    const rows: unknown = await response.json()
    return Array.isArray(rows) ? { status: 'available', rows } : { status: 'unavailable', rows: [] }
  } catch {
    // Fail closed without leaking API responses, credentials or configuration into the page.
    return { status: 'unavailable', rows: [] }
  }
}

export async function listPublishedContent(limit = 100): Promise<ContentList> {
  const { status, rows } = await requestRows({
    select: summaryFields,
    order: 'published_at.desc.nullslast,updated_at.desc,id.asc',
    limit: String(Math.min(100, Math.max(1, Number.isFinite(limit) ? Math.floor(limit) : 100))),
  })
  const items = rows.map(parseSummary)
  if (items.some(item => item === null)) return { status: 'unavailable', items: [] }
  const valid = items.filter((item): item is PublishedSummary => item !== null)
  const seen = new Set<string>()
  const duplicate = new Set<string>()
  for (const item of valid) {
    if (seen.has(item.slug)) duplicate.add(item.slug)
    seen.add(item.slug)
  }
  return { status, items: valid.filter(item => !duplicate.has(item.slug)) }
}

export async function getPublishedContentBySlug(slug: string): Promise<ContentDetail> {
  if (!validSlug(slug)) return { status: 'available', item: null }
  const { status, rows } = await requestRows({
    select: summaryFields + ',body',
    slug: 'eq.' + slug,
    limit: '2',
  })
  if (status !== 'available') return { status, item: null }
  if (rows.length === 0) return { status, item: null }
  // The legacy CMS enforces owner + slug uniqueness rather than global uniqueness.
  // Do not choose an arbitrary author's entry if two public rows share a slug.
  if (rows.length !== 1) return { status: 'unavailable', item: null }
  const summary = parseSummary(rows[0])
  const body = (rows[0] as Record<string, unknown>)?.body
  if (!summary || summary.slug !== slug || (body !== null && typeof body !== 'string')) {
    return { status: 'unavailable', item: null }
  }
  return { status, item: { ...summary, body } }
}
