/** @type {import('next').NextConfig} */
const production = process.env.NODE_ENV === 'production'
const contentSecurityPolicy = [
  "default-src 'self'",
  // Static App Router pages require Next's inline hydration scripts. Nonce-based CSP
  // would force dynamic rendering. Restrict external sources and disallow eval in production.
  "script-src 'self' 'unsafe-inline'" + (production ? '' : " 'unsafe-eval'"),
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'" + (production ? '' : ' ws:'),
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
  "form-action 'self' mailto:",
].join('; ')

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { qualities: [75] },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'Content-Security-Policy', value: contentSecurityPolicy },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ...(production ? [{ key: 'Strict-Transport-Security', value: 'max-age=31536000' }] : []),
      ],
    }]
  },
}
module.exports = nextConfig
