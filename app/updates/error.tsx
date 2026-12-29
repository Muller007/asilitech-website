'use client'
import Link from 'next/link'

export default function UpdatesError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <section className="section-container max-w-2xl py-20">
    <h1>Updates are temporarily unavailable.</h1>
    <p className="mt-4 leading-7 text-gray-600">You can still browse our research, product information and progress while the publishing service reconnects.</p>
    <div className="mt-7 flex flex-wrap gap-3">
      <button className="btn-primary" onClick={reset}>Try again</button>
      <Link href="/research" className="btn-secondary">Read our research</Link>
    </div>
  </section>
}
