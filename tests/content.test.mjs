import { test } from 'node:test'
import assert from 'node:assert/strict'
import { listPublishedContent, getPublishedContentBySlug } from '../lib/content.ts'

const keys = ['NEXT_PUBLIC_SUPABASE_URL', 'NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY', 'NEXT_PUBLIC_SUPABASE_ANON_KEY']
const originalFetch = globalThis.fetch
const row = {
  id: 'one', slug: 'research-update', title: 'Research update', summary: 'Short summary',
  content_type: 'research', published_at: '2026-12-23T09:00:00Z',
  updated_at: '2026-12-24T09:00:00Z', status: 'published', visibility: 'public',
}

function setup(t) {
  const saved = Object.fromEntries(keys.map(key => [key, process.env[key]]))
  for (const key of keys) delete process.env[key]
  t.after(() => {
    for (const key of keys) {
      if (saved[key] === undefined) delete process.env[key]
      else process.env[key] = saved[key]
    }
    globalThis.fetch = originalFetch
  })
}

function configure() {
  process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://example.supabase.co'
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_example'
}

test('missing configuration leaves the static site usable without network calls', async t => {
  setup(t)
  globalThis.fetch = () => assert.fail('unexpected network call')
  assert.deepEqual(await listPublishedContent(), { status: 'unconfigured', items: [] })
})

test('list reads public summary fields only, with deterministic sorting and bounded limit', async t => {
  setup(t)
  configure()
  globalThis.fetch = async (url, options) => {
    assert.equal(url.pathname, '/rest/v1/public_content')
    assert.equal(url.searchParams.get('status'), 'eq.published')
    assert.equal(url.searchParams.get('visibility'), 'eq.public')
    assert.equal(url.searchParams.get('limit'), '3')
    assert.equal(url.searchParams.get('select').includes('body'), false)
    assert.match(url.searchParams.get('order'), /published_at.desc/)
    assert.equal(options.headers.apikey, 'sb_publishable_example')
    assert.equal(options.redirect, 'error')
    assert.equal(options.next.revalidate, 60)
    assert.ok(options.signal)
    return Response.json([{ ...row, owner_id: 'private', body: 'not part of the list' }])
  }
  const result = await listPublishedContent(3)
  assert.equal(result.status, 'available')
  assert.equal(result.items[0].title, row.title)
  assert.equal('owner_id' in result.items[0], false)
  assert.equal('body' in result.items[0], false)
})

test('HTTP and malformed JSON failures are not treated as an empty successful feed', async t => {
  setup(t)
  configure()
  globalThis.fetch = async () => new Response('error', { status: 503 })
  assert.equal((await listPublishedContent()).status, 'unavailable')
  globalThis.fetch = async () => new Response('not json')
  assert.equal((await listPublishedContent()).status, 'unavailable')
})

test('invalid configuration and service-role or secret keys fail closed', async t => {
  setup(t)
  configure()
  globalThis.fetch = () => assert.fail('unexpected network call')
  process.env.NEXT_PUBLIC_SUPABASE_URL = 'not a url'
  assert.equal((await listPublishedContent()).status, 'unavailable')
  process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://example.supabase.co'
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = 'sb_secret_example'
  assert.equal((await listPublishedContent()).status, 'unavailable')
  delete process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  const jwt = role => 'header.' + Buffer.from(JSON.stringify({ role })).toString('base64url') + '.signature'
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = jwt('service_role')
  assert.equal((await listPublishedContent()).status, 'unavailable')
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = jwt('anon')
  globalThis.fetch = async () => Response.json([])
  assert.equal((await listPublishedContent()).status, 'available')
})

test('private rows are never exposed even if returned by a misconfigured API', async t => {
  setup(t)
  configure()
  globalThis.fetch = async () => Response.json([{ ...row, visibility: 'private' }])
  assert.deepEqual(await listPublishedContent(), { status: 'unavailable', items: [] })
  globalThis.fetch = async () => Response.json([{ ...row, status: 'draft', body: 'private text' }])
  assert.deepEqual(await getPublishedContentBySlug(row.slug), { status: 'unavailable', item: null })
})

test('a direct slug lookup loads only that article, not the list', async t => {
  setup(t)
  configure()
  globalThis.fetch = async url => {
    assert.equal(url.searchParams.get('slug'), 'eq.research-update')
    assert.equal(url.searchParams.get('limit'), '2')
    assert.match(url.searchParams.get('select'), /body/)
    return Response.json([{ ...row, body: 'Article content' }])
  }
  const result = await getPublishedContentBySlug(row.slug)
  assert.equal(result.item.body, 'Article content')
  globalThis.fetch = async () => Response.json([])
  assert.deepEqual(await getPublishedContentBySlug('missing'), { status: 'available', item: null })
})

test('malformed slugs and duplicate public slugs cannot select arbitrary articles', async t => {
  setup(t)
  configure()
  globalThis.fetch = () => assert.fail('unexpected network call')
  assert.deepEqual(await getPublishedContentBySlug('a/b?x=1'), { status: 'available', item: null })
  globalThis.fetch = async () => Response.json([{ ...row, body: 'First' }, { ...row, id: 'two', body: 'Second' }])
  assert.deepEqual(await getPublishedContentBySlug(row.slug), { status: 'unavailable', item: null })
  assert.deepEqual((await listPublishedContent()).items, [])
})
