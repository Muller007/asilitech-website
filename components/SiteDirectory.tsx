'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Search } from 'lucide-react'
import type { DirectoryEntry } from '@/lib/directory'

const categories = ['All', 'Products', 'Research', 'Insights', 'Updates', 'Pages'] as const
type Category = (typeof categories)[number]

export default function SiteDirectory({ entries }: { entries: DirectoryEntry[] }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<Category>('All')
  const terms = query.trim().toLocaleLowerCase('en-ZA').split(/\s+/).filter(Boolean)
  const results = entries.filter(entry => {
    const text = (entry.title + ' ' + entry.description + ' ' + entry.category).toLocaleLowerCase('en-ZA')
    return (category === 'All' || entry.category === category) && terms.every(term => text.includes(term))
  })

  return (
    <div>
      <label htmlFor="site-search" className="block text-base font-semibold">Search by topic, product or title</label>
      <div className="mt-3 flex items-center gap-3 rounded-xl border border-gray-300 bg-white px-4 focus-within:border-asili-green focus-within:ring-2 focus-within:ring-asili-green/20">
        <Search size={22} className="shrink-0 text-asili-green" aria-hidden="true" />
        <input id="site-search" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="e.g. financial literacy, SkillVault, trust" className="min-w-0 flex-1 bg-transparent py-4 text-base outline-none" />
      </div>
      <div aria-label="Filter by content type" className="mt-5 flex flex-wrap gap-2" role="group">
        {categories.map(item => <button key={item} onClick={() => setCategory(item)} aria-pressed={category === item} className={`min-h-11 rounded-full border px-4 py-2 text-sm font-medium ${category === item ? 'border-asili-green bg-asili-green text-white' : 'border-gray-300 bg-white text-gray-700 hover:bg-asili-cream'}`}>{item}</button>)}
      </div>
      <p role="status" aria-live="polite" className="mt-7 text-sm text-gray-600">{results.length} {results.length === 1 ? 'result' : 'results'}</p>
      {results.length ? <ul className="mt-4 grid gap-4 md:grid-cols-2">
        {results.map(entry => <li key={entry.href} className="min-w-0">
          <Link href={entry.href} className="group flex h-full gap-3 rounded-xl border border-[#e9e5dc] p-5 hover:border-asili-green hover:bg-[#f7f5ef]">
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-asili-green">{entry.category}</p>
              <h2 className="mt-2 break-words text-xl font-semibold">{entry.title}</h2>
              <p className="mt-2 break-words text-sm leading-6 text-gray-600">{entry.description}</p>
            </div>
            <ArrowUpRight size={20} aria-hidden="true" className="mt-1 shrink-0 text-asili-green" />
          </Link>
        </li>)}
      </ul> : <div className="mt-5 rounded-xl border border-dashed border-gray-300 p-8 text-center">
        <h2 className="text-xl">No matching pages</h2>
        <p className="mt-2 text-gray-600">Try a shorter search or choose another content type.</p>
        <button className="btn-secondary mt-5" onClick={() => { setQuery(''); setCategory('All') }}>Clear filters</button>
      </div>}
    </div>
  )
}
