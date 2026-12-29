import Link from 'next/link'
import { ArrowUpRight, Mail } from 'lucide-react'
import Brand from './Brand'
import { site } from '@/lib/site'

export default function Footer() {
  return (
    <footer className="mt-0 bg-[#10251f] text-white">
      <div className="section-container grid max-w-7xl grid-cols-2 gap-x-6 gap-y-9 py-12 md:grid-cols-[1.25fr_0.75fr_0.75fr_0.85fr] md:py-16">
        <div className="col-span-2 md:col-span-1">
          <Link href="/" className="inline-flex items-center gap-3">
            <Brand light />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">Research-led digital infrastructure for a more visible, trusted and inclusive economy. Built in South Africa, with an Africa-first outlook.</p>
          <a href={`mailto:${site.email}`} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#e2bd70] hover:text-white"><Mail size={16} /> {site.email}</a>
        </div>
        <div className="space-y-3 text-sm">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#e2bd70]">Explore</p>
          <Link href="/about" className="block text-white/70 transition hover:text-white">About Asili Tech</Link>
          <Link href="/products" className="block text-white/70 transition hover:text-white">Our products</Link>
          <Link href="/research" className="block text-white/70 transition hover:text-white">Research</Link>
          <Link href="/blog" className="block text-white/70 transition hover:text-white">Insights & journal</Link>
          <Link href="/explore" className="block text-white/70 transition hover:text-white">Search the site</Link>
          <Link href="/updates" className="block text-white/70 transition hover:text-white">Latest updates</Link>
        </div>
        <div className="space-y-3 text-sm">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#e2bd70]">Initiatives</p>
          <Link href="/amka" className="block text-white/70 transition hover:text-white">AMKA Finance</Link>
          <Link href="/skillvault" className="block text-white/70 transition hover:text-white">SkillVault</Link>
          <Link href="/opportunities" className="block text-white/70 transition hover:text-white">Asili Opportunities</Link>
          <Link href="/progress" className="block text-white/70 transition hover:text-white">Our progress</Link>
          <Link href="/collaborate" className="block text-white/70 transition hover:text-white">Collaborate</Link>
        </div>
        <div className="col-span-2 md:col-span-1">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#e2bd70]">Our commitment</p>
          <p className="text-sm leading-7 text-white/65">We build carefully, communicate product status honestly and treat privacy, security and user agency as essential foundations.</p>
          <Link href="/about" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#e2bd70]">How we work <ArrowUpRight size={15} /></Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="section-container flex max-w-7xl flex-col gap-2 py-5 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Asili Tech. All rights reserved.</p>
          <p>Johannesburg, South Africa · Africa-first ambition</p>
        </div>
      </div>
    </footer>
  )
}
