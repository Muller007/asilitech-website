import Link from 'next/link'
import { ArrowUpRight, Mail } from 'lucide-react'
import { site } from '@/lib/site'

export default function Footer() {
  return (
    <footer className="mt-0 bg-[#10251f] text-white">
      <div className="section-container grid max-w-7xl gap-12 py-14 md:grid-cols-[1.25fr_0.75fr_0.75fr_0.85fr] md:py-16">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-lg font-black tracking-tight text-[#173e31]">A.</span>
            <span className="text-xl font-bold tracking-tight text-white">Asili Tech</span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">Make Every Contribution Count. Researching barriers to economic visibility, working alongside communities and developing practical ventures for a more inclusive economy.</p>
          <a href={`mailto:${site.email}`} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#e2bd70] hover:text-white"><Mail size={16} /> {site.email}</a>
        </div>
        <div className="space-y-3 text-sm">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#e2bd70]">Explore</p>
          <Link href="/about" className="block text-white/70 transition hover:text-white">About Asili Tech</Link>
          <Link href="/movement" className="block text-white/70 transition hover:text-white">The movement</Link>
          <Link href="/research" className="block text-white/70 transition hover:text-white">Research</Link>
          <Link href="/blog" className="block text-white/70 transition hover:text-white">Insights & journal</Link>
          <Link href="/updates" className="block text-white/70 transition hover:text-white">Latest updates</Link>
        </div>
        <div className="space-y-3 text-sm">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#e2bd70]">Ventures</p>
          <Link href="/products" className="block text-white/70 transition hover:text-white">All ventures</Link>
          <Link href="/amka" className="block text-white/70 transition hover:text-white">AMKA Finance</Link>
          <Link href="/skillvault" className="block text-white/70 transition hover:text-white">SkillVault</Link>
          <Link href="/opportunities" className="block text-white/70 transition hover:text-white">Asili Opportunities</Link>
        </div>
        <div>
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#e2bd70]">Our commitment</p>
          <p className="text-sm leading-7 text-white/65">We build with evidence, respect people's agency, communicate honestly and avoid treating visibility as a reason for surveillance or exclusion.</p>
          <Link href="/collaborate" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#e2bd70]">Get involved <ArrowUpRight size={15} /></Link>
        </div>
      </div>
      <div className="border-t border-white/10"><div className="section-container flex max-w-7xl flex-col gap-2 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between"><p>© {new Date().getFullYear()} Asili Tech. All rights reserved.</p><p>Johannesburg, South Africa · Africa-first ambition</p></div></div>
    </footer>
  )
}
