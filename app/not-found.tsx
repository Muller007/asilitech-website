import Link from 'next/link'

export default function NotFound() {
  return <section className="section-container max-w-2xl py-20 md:py-28">
    <p className="mb-4 text-sm font-semibold text-asili-green">Page not found · 404</p>
    <h1>Let’s get you back on track.</h1>
    <p className="mt-4 leading-7 text-gray-600">This page may have moved or may no longer be public. You can search the website or return home.</p>
    <div className="mt-8 flex flex-wrap gap-3"><Link href="/explore" className="btn-primary">Search the website</Link><Link href="/" className="btn-secondary">Back to home</Link></div>
  </section>
}
