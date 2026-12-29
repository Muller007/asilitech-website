'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, Search, X } from 'lucide-react'
import Brand from './Brand'

const nav = [
  { name: 'Products', href: '/products', related: ['/amka', '/skillvault', '/opportunities'] },
  { name: 'Research', href: '/research' },
  { name: 'Insights', href: '/blog' },
  { name: 'Updates', href: '/updates', related: ['/progress'] },
  { name: 'About', href: '/about' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const trigger = useRef<HTMLButtonElement>(null)
  const active = (href: string) => pathname === href || pathname.startsWith(href + '/')
  useEffect(() => {
    if (!open) return
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        trigger.current?.focus()
      }
    }
    document.addEventListener('keydown', close)
    return () => document.removeEventListener('keydown', close)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-[#eae7df] bg-white/95 backdrop-blur-xl">
      <div className="section-container flex min-h-[76px] items-center justify-between gap-3 py-3">
        <Link href="/" aria-label="Asili Tech home" onClick={() => setOpen(false)}><Brand /></Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex xl:gap-7">
          {nav.map((item) => {
            const selected = active(item.href) || item.related?.some(active)
            return <Link key={item.href} href={item.href} aria-current={active(item.href) ? 'page' : undefined}
              className={`border-b-2 py-2 text-sm font-semibold transition-colors hover:text-asili-green ${selected ? 'border-asili-green text-asili-green' : 'border-transparent text-gray-600'}`}>{item.name}</Link>
          })}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/explore" aria-label="Search site" className="rounded-full p-3 text-asili-dark hover:bg-asili-cream" onClick={() => setOpen(false)}><Search size={21} aria-hidden="true" /></Link>
          <Link href="/collaborate" className="hidden items-center gap-2 rounded-full bg-asili-dark px-5 py-3 text-sm font-semibold text-white transition hover:bg-asili-green lg:inline-flex">Collaborate <ArrowUpRight size={15} aria-hidden="true" /></Link>
          <button ref={trigger} type="button" className="rounded-lg border border-[#e9e5dc] p-2.5 text-asili-dark hover:bg-asili-cream lg:hidden" onClick={() => setOpen(v => !v)} aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="mobile-navigation">
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!open} className="max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-[#eae7df] bg-white shadow-lg lg:hidden">
        <div className="section-container flex flex-col gap-1 py-4">
          {nav.map(item => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} aria-current={active(item.href) ? 'page' : undefined} className={`rounded-lg px-3 py-3 text-base font-semibold ${active(item.href) || item.related?.some(active) ? 'bg-asili-cream text-asili-green' : 'text-gray-700 hover:bg-gray-50'}`}>{item.name}</Link>)}
          <div className="my-2 grid grid-cols-2 gap-2 border-y border-[#eeeae1] py-4">
            {[
              ['AMKA Finance', '/amka'], ['SkillVault', '/skillvault'], ['Asili Opportunities', '/opportunities'], ['Our progress', '/progress']
            ].map(([name, href]) => <Link key={href} href={href} onClick={() => setOpen(false)} className="rounded-lg border border-[#e9e5dc] px-3 py-3 text-sm font-semibold text-asili-green">{name}</Link>)}
          </div>
          <Link href="/collaborate" onClick={() => setOpen(false)} className="btn-primary mt-2">Collaborate with us</Link>
        </div>
      </nav>
    </header>
  )
}
