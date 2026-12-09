import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, BookOpen, Handshake, HeartHandshake, ShieldCheck, Users, Wallet, BriefcaseBusiness, Globe2 } from 'lucide-react'
import { getPublishedContent } from '@/lib/content'

export const metadata = {
  title: 'Asili Tech | Make Every Contribution Count',
  description: 'Asili Tech is an African research, innovation and economic development organisation advancing economic visibility, recognition and participation.',
}

export default async function Home() {
  const updates = (await getPublishedContent()).slice(0, 3)

  return (
    <div className="overflow-hidden">
      <section className="relative isolate bg-[#10251f] text-white">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_16%,rgba(214,168,79,0.2),transparent_30%),radial-gradient(circle_at_5%_90%,rgba(52,119,91,0.28),transparent_34%),linear-gradient(135deg,#10251f_0%,#173e31_56%,#0c211b_100%)]" />
        <div className="section-container grid max-w-7xl items-center gap-14 py-16 md:grid-cols-[1.02fr_0.98fr] md:py-24 lg:py-28">
          <div className="relative z-10">
            <span className="eyebrow mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#e2bd70]"><Globe2 size={14} /> African-rooted · Research-led</span>
            <h1 className="max-w-3xl text-4xl font-semibold leading-[1.04] tracking-[-0.04em] text-white sm:text-5xl md:text-6xl lg:text-[4.4rem]">Make every <span className="text-[#e2bd70]">contribution count.</span></h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-white/75 md:text-lg">Across our economies, people build businesses, develop skills, create livelihoods and support communities in many different ways. Too often, their contributions are difficult to see, demonstrate or have recognised. Asili Tech exists to help change that.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/movement" className="inline-flex items-center gap-3 rounded-full bg-[#e2bd70] px-6 py-3.5 text-sm font-bold text-[#142820] shadow-lg shadow-black/15 transition hover:-translate-y-0.5 hover:bg-white">Explore the movement <ArrowRight size={17} /></Link>
              <Link href="/research" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10">Explore our research <ArrowUpRight size={16} /></Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold uppercase tracking-[0.12em] text-white/55">
              <span className="inline-flex items-center gap-2"><BookOpen size={15} className="text-[#e2bd70]" /> Evidence before claims</span>
              <span className="inline-flex items-center gap-2"><Users size={15} className="text-[#e2bd70]" /> People shape the work</span>
              <span className="inline-flex items-center gap-2"><ShieldCheck size={15} className="text-[#e2bd70]" /> Dignity and data agency</span>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-2xl">
            <div className="absolute -inset-6 rounded-[2.5rem] bg-[#d6a84f]/15 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/[0.08] p-2 shadow-2xl shadow-black/30">
              <Image src="/research/research-market.png" alt="Small-business owner working at a market stall" width={1648} height={928} priority className="h-[320px] w-full rounded-[1.5rem] object-cover sm:h-[390px] md:h-[480px]" />
              <div className="absolute inset-x-6 bottom-6 rounded-2xl border border-white/15 bg-[#10251f]/85 p-5 text-white shadow-xl backdrop-blur-xl md:inset-x-8 md:bottom-8">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#e2bd70]">The belief behind our work</p>
                <p className="mt-2 max-w-lg text-lg font-semibold leading-snug md:text-xl">A person's economic value should not be invisible because their work falls outside traditional systems.</p>
              </div>
            </div>
            <div className="absolute -left-4 -top-5 hidden rounded-2xl border border-white/15 bg-white p-4 text-[#173e31] shadow-xl sm:block"><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#1d5946]">Asili Tech</p><p className="mt-1 text-sm font-bold">Research · Recognition · Action</p></div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#e9e5dc] bg-white">
        <div className="section-container grid max-w-7xl gap-7 py-8 md:grid-cols-3 md:py-9">
          <div className="flex items-start gap-4"><span className="rounded-2xl bg-[#f5f1e7] p-3 text-asili-green"><BookOpen size={22} /></span><div><h2 className="text-base font-bold">Research what is overlooked</h2><p className="mt-1 text-sm leading-6 text-gray-500">Build evidence about the barriers that keep contributions unseen or undervalued.</p></div></div>
          <div className="flex items-start gap-4"><span className="rounded-2xl bg-[#f5f1e7] p-3 text-asili-green"><HeartHandshake size={22} /></span><div><h2 className="text-base font-bold">Work alongside communities</h2><p className="mt-1 text-sm leading-6 text-gray-500">Listen, learn and create practical initiatives with the people affected.</p></div></div>
          <div className="flex items-start gap-4"><span className="rounded-2xl bg-[#f5f1e7] p-3 text-asili-green"><BriefcaseBusiness size={22} /></span><div><h2 className="text-base font-bold">Turn evidence into action</h2><p className="mt-1 text-sm leading-6 text-gray-500">Develop ventures and solutions that address real, validated needs.</p></div></div>
        </div>
      </section>

      <section className="section-container max-w-7xl py-20 md:py-28">
        <div className="grid items-end gap-7 md:grid-cols-[0.95fr_1.05fr]">
          <div><p className="eyebrow mb-4 text-asili-green">The challenge we are exploring</p><h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight md:text-5xl">Economic contribution should be <span className="text-asili-green">visible, credible and valued.</span></h2></div>
          <p className="max-w-xl text-base leading-8 text-gray-600 md:justify-self-end">A worker may have years of practical experience without a formal credential. A small business may serve its community without clear financial records. A capable entrepreneur may struggle to find relevant support. We are researching when and why these gaps matter—and what can fairly improve them.</p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl border border-[#e8e4da] bg-white p-7 shadow-sm"><span className="mb-6 inline-flex rounded-2xl bg-[#f5f1e7] p-3 text-asili-green"><Wallet size={23} /></span><p className="text-xs font-bold uppercase tracking-[0.16em] text-asili-gold">01 / Financial visibility</p><h3 className="mt-3 text-xl font-bold">Understand the money</h3><p className="mt-3 text-sm leading-7 text-gray-600">Help small businesses make sense of income, costs, cash flow and the records that support better decisions.</p><Link href="/amka" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-asili-green">Explore AMKA <ArrowRight size={16} /></Link></div>
          <div className="rounded-3xl border border-[#e8e4da] bg-white p-7 shadow-sm"><span className="mb-6 inline-flex rounded-2xl bg-[#f5f1e7] p-3 text-asili-green"><BriefcaseBusiness size={23} /></span><p className="text-xs font-bold uppercase tracking-[0.16em] text-asili-gold">02 / Skills recognition</p><h3 className="mt-3 text-xl font-bold">Show the work</h3><p className="mt-3 text-sm leading-7 text-gray-600">Make practical skills, completed work and professional experience easier to demonstrate and assess.</p><Link href="/skillvault" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-asili-green">Explore SkillVault <ArrowRight size={16} /></Link></div>
          <div className="rounded-3xl border border-[#e8e4da] bg-white p-7 shadow-sm"><span className="mb-6 inline-flex rounded-2xl bg-[#f5f1e7] p-3 text-asili-green"><Handshake size={23} /></span><p className="text-xs font-bold uppercase tracking-[0.16em] text-asili-gold">03 / Opportunity access</p><h3 className="mt-3 text-xl font-bold">Find a fair next step</h3><p className="mt-3 text-sm leading-7 text-gray-600">Make relevant funding, procurement and business support easier to discover and evaluate.</p><Link href="/opportunities" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-asili-green">Explore opportunities <ArrowRight size={16} /></Link></div>
        </div>
        <p className="mt-5 text-xs leading-6 text-gray-500">These are areas of work and product initiatives at different stages of development—not claims that all services are already live or that improved outcomes have been demonstrated.</p>
      </section>

      <section className="bg-[#f5f1e7]">
        <div className="section-container max-w-7xl py-20 md:py-24">
          <div className="mx-auto mb-12 max-w-3xl text-center"><p className="eyebrow mb-4 text-asili-green">How Asili works</p><h2 className="text-3xl font-semibold tracking-tight md:text-5xl">One mission. Three connected functions.</h2><p className="mt-5 leading-8 text-gray-600">We bring together research, community participation and practical ventures. Each has a different role, and each should strengthen the others.</p></div>
          <div className="grid gap-6 md:grid-cols-3">
            <article className="rounded-[1.75rem] border border-white bg-white p-8 shadow-sm"><BookOpen size={30} className="text-asili-green" /><p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-asili-gold">01 / Research</p><h3 className="mt-3 text-2xl font-bold">Understand the barriers</h3><p className="mt-4 text-sm leading-7 text-gray-600">Investigate economic invisibility, skills recognition, financial visibility, trust and access to opportunity. Publish methods, findings and limitations.</p><Link href="/research" className="mt-6 inline-flex items-center gap-2 font-bold text-asili-green">Visit research <ArrowRight size={16} /></Link></article>
            <article className="rounded-[1.75rem] border border-white bg-white p-8 shadow-sm"><Users size={30} className="text-asili-green" /><p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-asili-gold">02 / Movement</p><h3 className="mt-3 text-2xl font-bold">Make contributions count</h3><p className="mt-4 text-sm leading-7 text-gray-600">Create space for people to share experiences, shape priorities and advocate for fairer recognition of economic contribution.</p><Link href="/movement" className="mt-6 inline-flex items-center gap-2 font-bold text-asili-green">Explore the movement <ArrowRight size={16} /></Link></article>
            <article className="rounded-[1.75rem] border border-white bg-white p-8 shadow-sm"><BriefcaseBusiness size={30} className="text-asili-green" /><p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-asili-gold">03 / Ventures</p><h3 className="mt-3 text-2xl font-bold">Put ideas into practice</h3><p className="mt-4 text-sm leading-7 text-gray-600">Develop sustainable products and services from problems that research and community validation show are worth solving.</p><Link href="/products" className="mt-6 inline-flex items-center gap-2 font-bold text-asili-green">Explore our ventures <ArrowRight size={16} /></Link></article>
          </div>
        </div>
      </section>

      <section className="section-container grid max-w-7xl items-center gap-12 py-20 md:grid-cols-[0.9fr_1.1fr] md:py-24">
        <div><p className="eyebrow mb-4 text-asili-green">Our research agenda</p><h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-5xl">Understand the system before trying to change it.</h2><p className="mt-5 leading-8 text-gray-600">Our emerging research programme asks how African economies can better recognise, understand and unlock the contributions of people whose work, skills and businesses are poorly represented in traditional systems. We begin with South African evidence and will be careful about the limits of what it can tell us.</p><Link href="/research" className="mt-7 inline-flex items-center gap-2 font-bold text-asili-green">Explore the research hub <ArrowRight size={17} /></Link></div>
        <div className="relative overflow-hidden rounded-[1.8rem] bg-[#173e31] p-8 text-white md:p-10"><div className="absolute -right-14 -top-14 h-56 w-56 rounded-full border border-white/10" /><div className="absolute -right-4 -top-4 h-36 w-36 rounded-full border border-white/10" /><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e2bd70]">A principle we will protect</p><blockquote className="relative mt-6 text-2xl font-semibold leading-snug md:text-3xl">Visibility must create agency—not surveillance, exclusion or another unfair score.</blockquote><p className="mt-7 text-sm text-white/55">Asili Tech · Research and design principles</p></div>
      </section>

      {updates.length > 0 && <section className="bg-[#faf9f6]"><div className="section-container max-w-7xl py-20"><div className="mb-9 flex items-end justify-between gap-4"><div><p className="eyebrow mb-3 text-asili-green">Latest from Asili Tech</p><h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Latest updates</h2></div><Link href="/updates" className="hidden items-center gap-2 font-bold text-asili-green sm:inline-flex">All updates <ArrowRight size={17} /></Link></div><div className="grid gap-5 md:grid-cols-3">{updates.map((item) => <article className="rounded-2xl border border-[#e9e5dc] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg" key={item.id}><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-asili-green">{item.content_type.replace(/_/g, ' ')}</p><h3 className="mt-4 text-xl font-bold">{item.title}</h3>{item.summary && <p className="mt-3 text-sm leading-6 text-gray-600">{item.summary}</p>}<Link href={`/updates/${encodeURIComponent(item.slug)}`} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-asili-green">Read update <ArrowRight size={16} /></Link></article>)}</div></div></section>}

      <section className="bg-[#10251f] text-white"><div className="section-container flex max-w-7xl flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-center md:py-20"><div className="max-w-2xl"><p className="eyebrow mb-3 text-[#e2bd70]">Be part of the work</p><h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">The next economy should recognise more of the people who power it.</h2><p className="mt-4 leading-7 text-white/70">We welcome workers, entrepreneurs, researchers, community organisations and institutions who want to help understand the challenge and build practical responses.</p></div><Link href="/collaborate" className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#e2bd70] px-7 py-4 font-bold text-[#142820] transition hover:bg-white">Get involved <ArrowRight size={18} /></Link></div></section>
    </div>
  )
}
