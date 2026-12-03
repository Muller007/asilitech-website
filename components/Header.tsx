'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const nav = [
  { name: 'About', href: '/about' },
  { name: 'Products', href: '/products' },
  { name: 'Research', href: '/research' },
  { name: 'Insights', href: '/blog' },
  { name: 'Progress', href: '/progress' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  const isActive = (href: string) => href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header className="sticky top-0 z-50 border-b border-[#eae7df] bg-white/95 shadow-[0_4px_24px_rgba(20,40,32,0.04)] backdrop-blur-xl">
      <div className="section-container flex min-h-[78px] max-w-7xl items-center justify-between gap-5 py-3">
        <Link href="/" aria-label="Asili Tech home" className="flex shrink-0 items-center gap-3" onClick={() => setOpen(false)}>
          <Image src="/logo.png" alt="Asili Tech" width={220} height={72} priority className="h-14 w-auto max-w-[205px] object-contain saturate-[1.3] contrast-[1.08] md:h-16 md:max-w-[240px]" />
          <span className="hidden border-l border-[#e5e1d7] pl-3 text-[9px] font-bold uppercase leading-4 tracking-[0.18em] text-[#718078] xl:block">Technology for<br />economic participation</span>
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex xl:gap-7">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? 'page' : undefined} className={`whitespace-nowrap text-[13px] font-semibold transition-colors duration-200 hover:text-asili-green ${isActive(item.href) ? 'text-asili-green' : 'text-[#42534b]'}`}>{item.name}</Link>
          ))}
          <Link href="/collaborate" className="inline-flex items-center gap-2 rounded-full bg-asili-dark px-5 py-2.5 text-xs font-bold text-white transition hover:-translate-y-0.5 hover:bg-asili-green">Collaborate <ArrowUpRight size={14} /></Link>
        </nav>
        <button type="button" className="rounded-xl border border-[#e9e5dc] p-2.5 text-asili-dark transition hover:bg-[#f5f1e7] lg:hidden" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="mobile-navigation">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="border-t border-[#eae7df] bg-white px-5 pb-6 pt-4 shadow-xl lg:hidden">
          <div className="section-container flex max-w-7xl flex-col gap-1">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} aria-current={isActive(item.href) ? 'page' : undefined} className={`rounded-xl px-3 py-3 text-sm font-semibold transition ${isActive(item.href) ? 'bg-[#f5f1e7] text-asili-green' : 'text-[#42534b] hover:bg-gray-50'}`}>{item.name}</Link>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#eeeae1] pt-4">
              <Link href="/amka" onClick={() => setOpen(false)} className="rounded-xl border border-[#e9e5dc] px-3 py-3 text-sm font-semibold text-asili-green">AMKA Finance</Link>
              <Link href="/skillvault" onClick={() => setOpen(false)} className="rounded-xl border border-[#e9e5dc] px-3 py-3 text-sm font-semibold text-asili-green">SkillVault</Link>
              <Link href="/opportunities" onClick={() => setOpen(false)} className="col-span-2 rounded-xl border border-[#e9e5dc] px-3 py-3 text-sm font-semibold text-asili-green">Asili Opportunities</Link>
            </div>
            <Link href="/collaborate" onClick={() => setOpen(false)} className="mt-2 rounded-full bg-asili-dark px-5 py-3 text-center text-sm font-bold text-white">Collaborate with us</Link>
          </div>
        </nav>
      )}
    </header>
  )
}
