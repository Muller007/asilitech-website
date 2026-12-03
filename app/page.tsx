import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, BookOpen, Briefcase, Globe2, ShieldCheck, Sparkles, Users, Wallet } from 'lucide-react'
import { getPublishedContent } from '@/lib/content'

export const metadata = {
  title: 'Asili Tech | Digital infrastructure for economic participation',
  description: 'Asili Tech is an Africa-first technology and research venture exploring trusted digital infrastructure for financial visibility, professional identity and economic participation.',
}

export default async function Home() {
  const updates = (await getPublishedContent()).slice(0, 3)

  return (
    <div className="overflow-hidden">
      <section className="relative isolate bg-[#10251f] text-white">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_16%,rgba(214,168,79,0.2),transparent_30%),radial-gradient(circle_at_5%_90%,rgba(52,119,91,0.28),transparent_34%),linear-gradient(135deg,#10251f_0%,#173e31_56%,#0c211b_100%)]" />
        <div className="section-container grid max-w-7xl items-center gap-14 py-16 md:grid-cols-[1.02fr_0.98fr] md:py-24 lg:py-28">
          <div className="relative z-10">
            <span className="eyebrow mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#e2bd70]"><Sparkles size={14} /> Research-led · Africa-first</span>
            <h1 className="max-w-3xl text-4xl font-semibold leading-[1.04] tracking-[-0.04em] text-white sm:text-5xl md:text-6xl lg:text-[4.4rem]">Building the digital infrastructure for <span className="text-[#e2bd70]">economic participation.</span></h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-white/75 md:text-lg">People build livelihoods in many ways. The systems around money, work and opportunity should be able to recognise that reality. Asili Tech is developing practical technology and research to help make it possible.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/products" className="inline-flex items-center gap-3 rounded-full bg-[#e2bd70] px-6 py-3.5 text-sm font-bold text-[#142820] shadow-lg shadow-black/15 transition hover:-translate-y-0.5 hover:bg-white">Explore our work <ArrowRight size={17} /></Link>
              <Link href="/research" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10">Explore research <ArrowUpRight size={16} /></Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold uppercase tracking-[0.12em] text-white/55">
              <span className="inline-flex items-center gap-2"><ShieldCheck size={15} className="text-[#e2bd70]" /> Trust by design</span>
              <span className="inline-flex items-center gap-2"><BookOpen size={15} className="text-[#e2bd70]" /> Evidence over hype</span>
              <span className="inline-flex items-center gap-2"><Globe2 size={15} className="text-[#e2bd70]" /> Built in Africa, for Africa</span>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-2xl">
            <div className="absolute -inset-6 rounded-[2.5rem] bg-[#d6a84f]/15 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/[0.08] p-2 shadow-2xl shadow-black/30">
              <Image src="/research/research-market.png" alt="A small-business owner working at a market stall" width={1648} height={928} priority className="h-[320px] w-full rounded-[1.5rem] object-cover sm:h-[390px] md:h-[480px]" />
              <div className="absolute inset-x-6 bottom-6 rounded-2xl border border-white/15 bg-[#10251f]/85 p-5 text-white shadow-xl backdrop-blur-xl md:inset-x-8 md:bottom-8">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#e2bd70]">The belief behind our work</p>
                <p className="mt-2 max-w-lg text-lg font-semibold leading-snug md:text-xl">A person’s economic life is bigger than a payslip, a CV or a single transaction.</p>
              </div>
            </div>
            <div className="absolute -left-4 -top-5 hidden rounded-2xl border border-white/15 bg-white p-4 text-[#173e31] shadow-xl sm:block"><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#1d5946]">Asili Tech</p><p className="mt-1 text-sm font-bold">People. Progress. Possibility.</p></div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#e9e5dc] bg-white">
        <div className="section-container grid max-w-7xl gap-7 py-8 md:grid-cols-3 md:py-9">
          <div className="flex items-start gap-4"><span className="rounded-2xl bg-[#f5f1e7] p-3 text-asili-green"><ShieldCheck size={22} /></span><div><h2 className="text-base font-bold">Trust is infrastructure</h2><p className="mt-1 text-sm leading-6 text-gray-500">Privacy, agency and accountable systems are foundational.</p></div></div>
          <div className="flex items-start gap-4"><span className="rounded-2xl bg-[#f5f1e7] p-3 text-asili-green"><BookOpen size={22} /></span><div><h2 className="text-base font-bold">Research before scale</h2><p className="mt-1 text-sm leading-6 text-gray-500">Evidence should shape what we build and what we leave out.</p></div></div>
          <div className="flex items-start gap-4"><span className="rounded-2xl bg-[#f5f1e7] p-3 text-asili-green"><Users size={22} /></span><div><h2 className="text-base font-bold">People set the direction</h2><p className="mt-1 text-sm leading-6 text-gray-500">Technology should fit real lives, not force people into rigid systems.</p></div></div>
        </div>
      </section>

      <section className="section-container max-w-7xl py-20 md:py-28">
        <div className="grid items-end gap-7 md:grid-cols-[0.95fr_1.05fr]">
          <div><p className="eyebrow mb-4 text-asili-green">The infrastructure vision</p><h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight md:text-5xl">Make economic activity more <span className="text-asili-green">visible, understood and trusted.</span></h2></div>
          <p className="max-w-xl text-base leading-8 text-gray-600 md:justify-self-end">We are exploring how useful digital records, clear permissions and trustworthy evidence can help people understand their finances, demonstrate their capabilities and participate with greater confidence.</p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl border border-[#e8e4da] bg-white p-7 shadow-sm"><span className="mb-6 inline-flex rounded-2xl bg-[#f5f1e7] p-3 text-asili-green"><Wallet size={23} /></span><p className="text-xs font-bold uppercase tracking-[0.16em] text-asili-gold">01 / Financial visibility</p><h3 className="mt-3 text-xl font-bold">Understand the money</h3><p className="mt-3 text-sm leading-7 text-gray-600">Support clearer records and practical understanding of income, costs and cash flow across different activities.</p><Link href="/amka" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-asili-green hover:gap-3">Explore AMKA <ArrowRight size={16} /></Link></div>
          <div className="rounded-3xl border border-[#e8e4da] bg-white p-7 shadow-sm"><span className="mb-6 inline-flex rounded-2xl bg-[#f5f1e7] p-3 text-asili-green"><Briefcase size={23} /></span><p className="text-xs font-bold uppercase tracking-[0.16em] text-asili-gold">02 / Professional visibility</p><h3 className="mt-3 text-xl font-bold">Show the work</h3><p className="mt-3 text-sm leading-7 text-gray-600">Help people present skills, work examples and credible professional history beyond a traditional CV.</p><Link href="/skillvault" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-asili-green hover:gap-3">Explore SkillVault <ArrowRight size={16} /></Link></div>
          <div className="rounded-3xl border border-[#e8e4da] bg-white p-7 shadow-sm"><span className="mb-6 inline-flex rounded-2xl bg-[#f5f1e7] p-3 text-asili-green"><ShieldCheck size={23} /></span><p className="text-xs font-bold uppercase tracking-[0.16em] text-asili-gold">03 / Trust foundations</p><h3 className="mt-3 text-xl font-bold">Keep people in control</h3><p className="mt-3 text-sm leading-7 text-gray-600">Design for consent, clear evidence, appropriate verification, security and user-controlled sharing.</p><Link href="/about" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-asili-green hover:gap-3">Our principles <ArrowRight size={16} /></Link></div>
        </div>
        <p className="mt-5 text-xs leading-6 text-gray-500">These are shared design foundations we are working towards—not a claim that a unified infrastructure platform is already deployed. AMKA and SkillVault remain distinct product initiatives with separate data domains.</p>
      </section>

      <section className="bg-[#f5f1e7]">
        <div className="section-container max-w-7xl py-20 md:py-24">
          <div className="mx-auto mb-12 max-w-3xl text-center"><p className="eyebrow mb-4 text-asili-green">Product initiatives</p><h2 className="text-3xl font-semibold tracking-tight md:text-5xl">Three focused products. A shared purpose.</h2><p className="mt-5 leading-8 text-gray-600">We are developing three connected product initiatives addressing financial visibility, trusted work and access to economic opportunity—starting in South Africa and learning before expanding.</p></div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            <article className="group overflow-hidden rounded-[1.75rem] border border-white bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="relative h-60 overflow-hidden"><Image src="/blog/amka-market-business.webp" alt="Small business owner managing her daily work" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" /><span className="absolute left-5 top-5 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-asili-green">Financial intelligence</span></div>
              <div className="p-7 md:p-8"><div className="flex flex-wrap items-center justify-between gap-3"><h3 className="text-2xl font-bold">AMKA Finance</h3><span className="rounded-full bg-amber-50 px-3 py-1 text-[11px] font-bold text-amber-800">Early product initiative</span></div><p className="mt-4 leading-7 text-gray-600">A WhatsApp-first financial intelligence concept designed to help people record money activity, understand cash flow and build confidence in everyday financial decisions.</p><Link href="/amka" className="mt-6 inline-flex items-center gap-2 font-bold text-asili-green">Discover AMKA <ArrowRight size={17} /></Link></div>
            </article>
            <article className="group overflow-hidden rounded-[1.75rem] border border-white bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="relative h-60 overflow-hidden"><Image src="/blog/skillvault-service-professional.webp" alt="Independent service professional at work" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" /><span className="absolute left-5 top-5 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-asili-green">Skills & opportunity</span></div>
              <div className="p-7 md:p-8"><div className="flex flex-wrap items-center justify-between gap-3"><h3 className="text-2xl font-bold">SkillVault</h3><span className="rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold text-blue-800">MVP definition & validation</span></div><p className="mt-4 leading-7 text-gray-600">A planned services marketplace and independent professional record built around skills, work evidence and trusted customer relationships.</p><Link href="/skillvault" className="mt-6 inline-flex items-center gap-2 font-bold text-asili-green">Discover SkillVault <ArrowRight size={17} /></Link></div>
            </article>
            <article className="group overflow-hidden rounded-[1.75rem] border border-white bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="relative flex h-60 items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_80%_15%,rgba(214,168,79,0.3),transparent_34%),linear-gradient(135deg,#173e31,#10251f)]">
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.18) 1px, transparent 1px)', backgroundSize: '34px 34px' }} />
                <div className="relative flex h-24 w-24 items-center justify-center rounded-[2rem] border border-white/20 bg-white/10 text-[#e2bd70] shadow-2xl"><Briefcase size={42} strokeWidth={1.5} /></div>
                <span className="absolute left-5 top-5 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-asili-green">Business opportunity discovery</span>
              </div>
              <div className="p-7 md:p-8"><div className="flex flex-wrap items-center justify-between gap-3"><h3 className="text-2xl font-bold">Asili Opportunities</h3><span className="rounded-full bg-amber-50 px-3 py-1 text-[11px] font-bold text-amber-800">Research & early development</span></div><p className="mt-4 leading-7 text-gray-600">A discovery platform concept to help small and micro businesses find relevant funding, procurement opportunities and practical business support—with clear eligibility information and source transparency.</p><Link href="/opportunities" className="mt-6 inline-flex items-center gap-2 font-bold text-asili-green">Discover Asili Opportunities <ArrowRight size={17} /></Link></div>
            </article>
          </div>
        </div>
      </section>

      <section className="section-container grid max-w-7xl items-center gap-12 py-20 md:grid-cols-[0.9fr_1.1fr] md:py-28">
        <div><p className="eyebrow mb-4 text-asili-green">Research & learning</p><h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-5xl">Understand the system before trying to change it.</h2><p className="mt-5 leading-8 text-gray-600">Our research agenda explores multi-income livelihoods, financial decision-making, professional reputation and the conditions that make digital systems useful and trustworthy. We publish questions, methods and limitations—not just conclusions.</p><Link href="/research" className="mt-7 inline-flex items-center gap-2 font-bold text-asili-green">Visit the research hub <ArrowRight size={17} /></Link></div>
        <div className="relative overflow-hidden rounded-[1.8rem] bg-[#173e31] p-8 text-white md:p-10"><div className="absolute -right-14 -top-14 h-56 w-56 rounded-full border border-white/10" /><div className="absolute -right-4 -top-4 h-36 w-36 rounded-full border border-white/10" /><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e2bd70]">Research principle</p><blockquote className="relative mt-6 text-2xl font-semibold leading-snug md:text-3xl">“Good technology begins with a better understanding of the people and systems it touches.”</blockquote><p className="mt-7 text-sm text-white/55">Asili Tech · Research-led product development</p></div>
      </section>

      <section className="border-y border-[#e9e5dc] bg-white">
        <div className="section-container max-w-7xl py-16 md:py-20"><div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-center"><div><p className="eyebrow mb-4 text-asili-green">How we work</p><h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Build carefully. Prove value. Earn trust.</h2></div><div className="grid gap-5 sm:grid-cols-3"><div><p className="text-sm font-bold text-asili-gold">01 / LISTEN</p><h3 className="mt-2 text-lg font-bold">Start with people</h3><p className="mt-2 text-sm leading-6 text-gray-600">Understand needs, constraints and existing workarounds.</p></div><div><p className="text-sm font-bold text-asili-gold">02 / TEST</p><h3 className="mt-2 text-lg font-bold">Validate assumptions</h3><p className="mt-2 text-sm leading-6 text-gray-600">Use focused prototypes and honest measures of usefulness.</p></div><div><p className="text-sm font-bold text-asili-gold">03 / IMPROVE</p><h3 className="mt-2 text-lg font-bold">Scale responsibly</h3><p className="mt-2 text-sm leading-6 text-gray-600">Expand only when evidence, safety and resources support it.</p></div></div></div></div>
      </section>

      {updates.length > 0 && <section className="bg-[#faf9f6]"><div className="section-container max-w-7xl py-20"><div className="mb-9 flex items-end justify-between gap-4"><div><p className="eyebrow mb-3 text-asili-green">From the Command Centre</p><h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Latest updates</h2></div><Link href="/updates" className="hidden items-center gap-2 font-bold text-asili-green sm:inline-flex">All updates <ArrowRight size={17} /></Link></div><div className="grid gap-5 md:grid-cols-3">{updates.map((item) => <article className="rounded-2xl border border-[#e9e5dc] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg" key={item.id}><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-asili-green">{item.content_type.replace(/_/g, ' ')}</p><h3 className="mt-4 text-xl font-bold">{item.title}</h3>{item.summary && <p className="mt-3 text-sm leading-6 text-gray-600">{item.summary}</p>}<Link href={`/updates/${encodeURIComponent(item.slug)}`} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-asili-green">Read update <ArrowRight size={16} /></Link></article>)}</div></div></section>}

      <section className="bg-[#10251f] text-white"><div className="section-container flex max-w-7xl flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-center md:py-20"><div className="max-w-2xl"><p className="eyebrow mb-3 text-[#e2bd70]">Build with us</p><h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">The next economy should work for more people.</h2><p className="mt-4 leading-7 text-white/70">We welcome conversations with workers, customers, researchers and partners who want to help shape useful, trustworthy technology for Africa.</p></div><Link href="/collaborate" className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#e2bd70] px-7 py-4 font-bold text-[#142820] transition hover:bg-white">Start a conversation <ArrowRight size={18} /></Link></div></section>
    </div>
  )
}
