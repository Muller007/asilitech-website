import Link from 'next/link'
import { ArrowRight, ArrowUpRight, BadgeCheck, Briefcase, BookOpen, Search, ShieldCheck, Users } from 'lucide-react'
import { site } from '@/lib/site'

import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata("/opportunities", "Asili Opportunities | Discover business opportunities", "A research-led Asili Tech initiative to help South African small and micro businesses discover funding, procurement opportunities and business support.", "/blog/asili-founder-johannesburg.webp", "website")
const opportunityTypes = [
  { icon: Briefcase, title: 'Funding', body: 'Discover grants, finance programmes and other funding opportunities, with clear information about providers and eligibility.' },
  { icon: BookOpen, title: 'Procurement', body: 'Find public and private procurement opportunities and understand the requirements and important dates before applying.' },
  { icon: Users, title: 'Business support', body: 'Explore practical support such as mentorship, training, incubation and business development programmes.' },
]

const principles = [
  { icon: Search, title: 'Relevant discovery', body: 'A focused way to explore opportunities by business context, location and stated requirements.' },
  { icon: ShieldCheck, title: 'Source transparency', body: 'Listings should point back to the original provider and show when information was last checked.' },
  { icon: BadgeCheck, title: 'Explainable matching', body: 'Clear rules should explain why an opportunity may be relevant. A match is not an approval or eligibility decision.' },
]

export default function OpportunitiesPage() {
  return (
    <div>
      <section className="relative isolate overflow-hidden bg-asili-dark text-white">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_82%_12%,rgba(214,168,79,0.24),transparent_32%),radial-gradient(circle_at_5%_90%,rgba(52,119,91,0.3),transparent_35%)]" />
        <div className="section-container grid max-w-7xl items-center gap-12 py-16 md:grid-cols-[1.05fr_0.95fr] md:py-24">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-asili-gold">An Asili Tech product initiative</p>
            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white/85">Research & early development</span>
            <h1 className="mt-6 max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-white md:text-6xl">Make the right opportunities easier to find.</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/75">Asili Opportunities is being developed to help small and micro businesses discover funding, procurement opportunities and practical business support—without having to search across disconnected sources alone.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={`mailto:${site.email}?subject=Asili%20Opportunities%20business%20research`} className="inline-flex items-center justify-center gap-2 rounded-full bg-asili-gold px-6 py-3 font-bold text-asili-dark transition hover:bg-white">Share your experience <ArrowRight size={17} /></a>
              <Link href="/products" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/35 px-6 py-3 font-bold text-white transition hover:bg-white/10">Explore all products <ArrowUpRight size={17} /></Link>
            </div>
            <p className="mt-5 text-xs leading-5 text-white/55">This is a product concept under research and development. The opportunity directory is not yet open to the public.</p>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] border border-asili-gold/25" />
            <div className="relative overflow-hidden rounded-[1.7rem] border border-white/10 bg-white/[0.06] p-6 shadow-2xl md:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-5"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-asili-gold">A simpler discovery journey</p><h2 className="mt-2 text-xl font-bold text-white">From search to next step</h2></div><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-asili-gold"><Search size={25} /></div></div>
              <div className="mt-6 space-y-4">
                {[
                  ['01', 'Discover', 'Browse funding, procurement and support opportunities.'],
                  ['02', 'Understand', 'Review the provider, requirements, dates and source.'],
                  ['03', 'Take action', 'Continue with the original organisation offering the opportunity.'],
                ].map(([number, title, body]) => <div key={number} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-4"><span className="pt-0.5 text-sm font-extrabold tracking-[0.16em] text-asili-gold">{number}</span><div><h3 className="font-bold text-white">{title}</h3><p className="mt-1 text-sm leading-6 text-white/65">{body}</p></div></div>)}
              </div>
              <p className="mt-5 text-xs leading-5 text-white/70">Illustrative concept only. No live listings or matching decisions are represented here.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-container max-w-7xl py-16 md:py-20">
        <div className="mx-auto max-w-3xl text-center"><p className="text-xs font-bold uppercase tracking-[0.2em] text-asili-green">What we are exploring</p><h2 className="mt-4 text-3xl font-bold tracking-tight text-asili-dark md:text-4xl">Three opportunity areas. One clearer starting point.</h2><p className="mt-5 leading-8 text-gray-600">Small businesses often hear about support through different networks, portals and announcements. We are researching whether a transparent discovery experience can make relevant options easier to find and assess.</p></div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {opportunityTypes.map(({ icon: Icon, title, body }) => <article key={title} className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-asili-green"><Icon size={23} /></div><h3 className="mt-5 text-xl font-bold">{title}</h3><p className="mt-3 text-sm leading-7 text-gray-600">{body}</p></article>)}
        </div>
      </section>

      <section className="bg-asili-cream">
        <div className="section-container max-w-7xl py-16 md:py-20">
          <div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.2em] text-asili-green">How it should earn trust</p><h2 className="mt-4 text-3xl font-bold tracking-tight text-asili-dark md:text-4xl">Useful information. Clear sources. No false promises.</h2><p className="mt-5 leading-8 text-gray-600">The product will only be valuable if business owners can understand where an opportunity came from, whether it is current and why it may be relevant to their situation.</p></div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {principles.map(({ icon: Icon, title, body }) => <article key={title} className="rounded-2xl border border-amber-100 bg-white p-6"><Icon size={24} className="text-asili-green" /><h3 className="mt-4 text-lg font-bold">{title}</h3><p className="mt-2 text-sm leading-7 text-gray-600">{body}</p></article>)}
          </div>
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-amber-200 bg-white/70 p-5"><BookOpen className="mt-0.5 shrink-0 text-asili-green" size={21} /><p className="text-sm leading-6 text-gray-600">Before a listing is described as verified, its original source, provider, eligibility details, key dates and last-checked date must be reviewed. Users will always be directed to the original provider for authoritative information.</p></div>
        </div>
      </section>

      <section className="section-container max-w-7xl py-16 md:py-20">
        <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-center">
          <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-asili-green">Help shape the research</p><h2 className="mt-4 text-3xl font-bold tracking-tight text-asili-dark md:text-4xl">Tell us how your business finds opportunities today.</h2><p className="mt-5 leading-8 text-gray-600">We want to hear from small and micro business owners about where they look for support, what makes an opportunity trustworthy, and what gets in the way of applying.</p><a href={`mailto:${site.email}?subject=Asili%20Opportunities%20research%20conversation`} className="mt-7 inline-flex items-center gap-2 rounded-full bg-asili-green px-6 py-3 font-bold text-white transition hover:bg-asili-dark">Start a research conversation <ArrowRight size={17} /></a></div>
          <div className="rounded-[2rem] border border-gray-200 bg-white p-7 shadow-sm md:p-9"><p className="text-xs font-bold uppercase tracking-[0.18em] text-asili-green">Research questions</p><ul className="mt-5 space-y-4 text-sm leading-7 text-gray-700"><li>Where do you currently discover funding, tenders or business support?</li><li>How do you check whether an opportunity is genuine and still open?</li><li>What information do you need before deciding whether to apply?</li><li>What would make a discovery platform worth returning to?</li></ul></div>
        </div>
      </section>

      <section className="bg-asili-dark text-white">
        <div className="section-container max-w-7xl py-14 md:py-16"><div className="mx-auto max-w-3xl text-center"><p className="text-xs font-bold uppercase tracking-[0.2em] text-asili-gold">Product status</p><h2 className="mt-4 text-2xl font-bold tracking-tight text-white md:text-3xl">Research first. Verified value before scale.</h2><p className="mt-4 leading-7 text-white/70">Asili Opportunities is an early product initiative. This page describes the intended direction, not a live listing service. We will only communicate capabilities and opportunity information that have been built, checked and validated.</p><Link href="/progress" className="mt-7 inline-flex items-center gap-2 font-bold text-asili-gold hover:text-white">Follow Asili Tech progress <ArrowRight size={17} /></Link></div></div>
      </section>
    </div>
  )
}
