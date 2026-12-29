import assert from 'node:assert/strict'
import { directory } from '../lib/directory.ts'

const origin = process.env.SMOKE_ORIGIN || 'http://127.0.0.1:3000'
const routes = [...directory.map(entry => entry.href), '/explore']
for (const route of routes) {
  const response = await fetch(origin + route)
  assert.equal(response.status, 200, route)
  assert.ok(response.headers.get('content-security-policy')?.includes("frame-ancestors 'none'"), route)
  assert.equal(response.headers.get('x-content-type-options'), 'nosniff', route)
  assert.equal(response.headers.get('x-powered-by'), null, route)
  const html = await response.text()
  assert.match(html, /<h1(?:\s|>)/, route)
  assert.match(html, /rel="canonical"/, route)
  assert.match(html, /id="main-content"/, route)
}
const sitemap = await fetch(origin + '/sitemap.xml')
assert.equal(sitemap.status, 200)
const xml = await sitemap.text()
for (const route of routes) assert.ok(xml.includes(route === '/' ? '<loc>' : route + '</loc>'), 'Sitemap: ' + route)
const robots = await fetch(origin + '/robots.txt')
assert.equal(robots.status, 200)
assert.match(await robots.text(), /sitemap\.xml/i)
const missing = await fetch(origin + '/a-page-that-does-not-exist')
assert.equal(missing.status, 404)
console.log(`Passed ${routes.length} public page checks, sitemap, robots and 404.`)
