import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Briefcase, ShieldCheck, Wallet, Users } from 'lucide-react'
import { site } from '@/lib/site'

import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata("/products", "Products", "Explore AMKA Finance, SkillVault and Asili Opportunities: three initiatives for financial visibility, trusted work and economic opportunity.", "/logo.png", "website")
export default function Products() {
  return (
    <div>
      <section className="relative overflow-hidden bg-asili-dark text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_10%,rgba(212,160,63,0.2),transparent_35%)]" />
        <div className="section-container relative max-w-7xl py-16 md:py-24">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-asili-gold">Our products</p>
          <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-white md:text-6xl">Tools for the way people really work and earn.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">Three connected product initiatives. One shared ambition: make financial lives easier to understand, professional capabilities easier to recognise and economic opportunities easier to discover.</p>
        </div>
      </section>

      <section className="section-container max-w-7xl space-y-12 py-16 md:py-24">
        <article className="grid overflow-hidden rounded-[2rem] border border-gray-200 bg-white shadow-sm md:grid-cols-2">
          <div className="relative min-h-[300px] md:min-h-[480px]">
            <Image src="/blog/amka-market-business.webp" alt="Small business owner working with her phone" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-asili-dark/55 via-transparent to-transparent" />
            <p className="absolute bottom-6 left-6 rounded-full bg-white/90 px-4 py-2 text-xs font-bold uppercase tracking-wider text-asili-green">Financial intelligence</p>
          </div>
          <div className="flex flex-col justify-center p-8 md:p-12">
            <div className="flex flex-wrap items-center gap-3"><span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">Early product initiative</span><span className="text-xs font-semibold uppercase tracking-wider text-gray-600">01 / AMKA</span></div>
            <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-4xl">AMKA Finance</h2>
            <p className="mt-5 leading-8 text-gray-600">AMKA is a WhatsApp-first financial assistant for people in the informal economy. The product direction is to make it easier to record income and expenses, understand cash flow across activities and make decisions using a clearer picture of their finances.</p>
            <p className="mt-4 leading-8 text-gray-600">The longer-term ambition is to turn consented, appropriately protected financial records into useful insights. Any financial or credit-related use must be developed with suitable safeguards and partners; AMKA does not promise access to loans or improved credit outcomes.</p>
            <div className="mt-7 flex items-center gap-3 text-sm text-asili-green"><Wallet size={19} /><span className="font-semibold">Accessible financial understanding</span></div>
            <div className="mt-7 rounded-2xl border border-amber-100 bg-[#fbf8ef] p-5 md:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-asili-green">The AMKA idea</p>
                <span className="rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-800">Illustrative journey</span>
              </div>
              <p className="mt-2 text-sm leading-6 text-gray-600">From scattered money activity to a clearer picture for everyday decisions.</p>
              <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-white p-3 shadow-sm">
                  <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-amber-100 text-asili-green"><Wallet size={18} /></div>
                  <p className="mt-2 text-xs font-bold text-gray-800">Record</p>
                  <p className="mt-1 text-[10px] leading-4 text-gray-500">Income & costs</p>
                </div>
                <div className="rounded-xl bg-white p-3 shadow-sm">
                  <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-amber-100 text-asili-green"><svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 18V6m0 12h16M7 15l4-4 3 2 5-6" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
                  <p className="mt-2 text-xs font-bold text-gray-800">Understand</p>
                  <p className="mt-1 text-[10px] leading-4 text-gray-500">Cash flow</p>
                </div>
                <div className="rounded-xl bg-white p-3 shadow-sm">
                  <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-amber-100 text-asili-green"><svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 12h14m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
                  <p className="mt-2 text-xs font-bold text-gray-800">Decide</p>
                  <p className="mt-1 text-[10px] leading-4 text-gray-500">With context</p>
                </div>
              </div>
              <p className="mt-4 border-t border-amber-100 pt-3 text-[11px] leading-5 text-gray-500">A product direction—not a representation of currently available features or financial advice.</p>
            </div>
            <a href={`mailto:${site.email}?subject=AMKA%20enquiry`} className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-asili-green px-6 py-3 font-bold text-white transition hover:bg-asili-dark">Enquire about AMKA <ArrowRight size={17} /></a>
          </div>
        </article>

        <article className="grid overflow-hidden rounded-[2rem] border border-gray-200 bg-white shadow-sm md:grid-cols-2">
          <div className="relative min-h-[300px] md:order-2 md:min-h-[480px]">
            <Image src="/blog/skillvault-service-professional.webp" alt="Independent service professional at work" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-asili-dark/55 via-transparent to-transparent" />
            <p className="absolute bottom-6 left-6 rounded-full bg-white/90 px-4 py-2 text-xs font-bold uppercase tracking-wider text-asili-green">Professional identity & opportunity</p>
          </div>
          <div className="flex flex-col justify-center p-8 md:p-12">
            <div className="flex flex-wrap items-center gap-3"><span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-800">MVP definition and validation</span><span className="text-xs font-semibold uppercase tracking-wider text-gray-600">02 / SKILLVAULT</span></div>
            <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-4xl">SkillVault</h2>
            <p className="mt-5 leading-8 text-gray-600">SkillVault is being designed as a services marketplace and digital professional identity platform. It will help customers discover and engage service professionals while helping workers build a credible record of skills, portfolio evidence, completed engagements and customer feedback.</p>
            <p className="mt-4 leading-8 text-gray-600">The first pilot is focused on personal services—hair, beauty and grooming professionals—in a limited Johannesburg area. The planned core journey is professional profile → customer request → application → selection and agreement → communication → completion → eligible feedback.</p>
            <p className="mt-4 leading-8 text-gray-600">The initial product is planned as a mobile-friendly web application. Verification will be transparent and evidence-based. AI assistance, payments and advanced matching will be considered only when they are useful, safe and feasible.</p>
            <div className="mt-7 flex items-center gap-3 text-sm text-asili-green"><Users size={19} /><span className="font-semibold">Skills, reputation and trusted work</span></div>
            <div className="mt-7 rounded-2xl border border-amber-100 bg-[#fbf8ef] p-5 md:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-asili-green">The SkillVault idea</p>
                <span className="rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-800">Illustrative journey</span>
              </div>
              <p className="mt-2 text-sm leading-6 text-gray-600">A professional’s work and reputation can tell a richer story than a CV alone.</p>
              <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                <div className="rounded-xl bg-white p-3 text-center shadow-sm">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-asili-green"><Users size={19} /></div>
                  <p className="mt-2 text-xs font-bold text-gray-800">Show skills</p>
                  <p className="mt-1 text-[10px] leading-4 text-gray-500">Profile & craft</p>
                </div>
                <div className="rounded-xl bg-white p-3 text-center shadow-sm">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-asili-green"><svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5zM4 7.5l8 4.5 8-4.5M12 12v9" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
                  <p className="mt-2 text-xs font-bold text-gray-800">Build a record</p>
                  <p className="mt-1 text-[10px] leading-4 text-gray-500">Work evidence</p>
                </div>
                <div className="rounded-xl bg-white p-3 text-center shadow-sm">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-asili-green"><svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 12h18M7 8l-4 4 4 4m10-8 4 4-4 4" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
                  <p className="mt-2 text-xs font-bold text-gray-800">Connect</p>
                  <p className="mt-1 text-[10px] leading-4 text-gray-500">Customer requests</p>
                </div>
                <div className="rounded-xl bg-white p-3 text-center shadow-sm">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-asili-green"><svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m5 12 4 4L19 6" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
                  <p className="mt-2 text-xs font-bold text-gray-800">Earn trust</p>
                  <p className="mt-1 text-[10px] leading-4 text-gray-500">Eligible feedback</p>
                </div>
              </div>
              <p className="mt-4 border-t border-amber-100 pt-3 text-[11px] leading-5 text-gray-500">A planned product direction—not a live feature set or a guarantee of work, verification or outcomes.</p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4"><Link href="/skillvault" className="inline-flex w-fit items-center gap-2 rounded-full bg-asili-green px-6 py-3 font-bold text-white transition hover:bg-asili-dark">Explore SkillVault <ArrowRight size={17} /></Link><a href={`mailto:${site.email}?subject=SkillVault%20pilot%20interest`} className="inline-flex w-fit items-center gap-2 font-semibold text-asili-green hover:text-asili-dark">Express pilot interest <ArrowRight size={17} /></a></div>
          </div>
        </article>
        <article className="grid overflow-hidden rounded-[2rem] border border-gray-200 bg-white shadow-sm md:grid-cols-2">
          <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_78%_18%,rgba(214,168,79,0.3),transparent_35%),linear-gradient(135deg,#173e31,#10251f)] md:min-h-[480px]">
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.18) 1px, transparent 1px)', backgroundSize: '42px 42px' }} />
            <div className="relative flex h-32 w-32 items-center justify-center rounded-[2.25rem] border border-white/20 bg-white/10 text-asili-gold shadow-2xl"><Briefcase size={58} strokeWidth={1.4} /></div>
            <p className="absolute bottom-6 left-6 rounded-full bg-white/90 px-4 py-2 text-xs font-bold uppercase tracking-wider text-asili-green">Business opportunity discovery</p>
          </div>
          <div className="flex flex-col justify-center p-8 md:p-12">
            <div className="flex flex-wrap items-center gap-3"><span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">Research & early development</span><span className="text-xs font-semibold uppercase tracking-wider text-gray-600">03 / ASILI OPPORTUNITIES</span></div>
            <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-4xl">Asili Opportunities</h2>
            <p className="mt-5 leading-8 text-gray-600">Asili Opportunities is a discovery platform being developed to help small and micro businesses find relevant funding, procurement opportunities and business support. The aim is to reduce the effort spent searching across disconnected sources and make important information easier to assess.</p>
            <p className="mt-4 leading-8 text-gray-600">The product direction centres on open browsing, transparent rule-based matching and clear listing information: who provides the opportunity, who may qualify, key dates, source links and when the information was last checked.</p>
            <p className="mt-4 leading-8 text-gray-600">The first research and validation focus is South African small and micro businesses. Listings will only be presented as verified when their source and current status have been checked. The platform will not guarantee eligibility, funding, contracts or application outcomes.</p>
            <div className="mt-7 flex items-center gap-3 text-sm text-asili-green"><Briefcase size={19} /><span className="font-semibold">Funding, procurement and business support discovery</span></div>
            <div className="mt-7 rounded-2xl border border-amber-100 bg-[#fbf8ef] p-5 md:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-asili-green">The Asili Opportunities idea</p>
              <p className="mt-2 text-sm leading-6 text-gray-600">Find an opportunity, understand its requirements and follow the original source to take the next step.</p>
              <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-white p-3 shadow-sm"><p className="text-xs font-bold text-gray-800">Discover</p><p className="mt-1 text-[10px] leading-4 text-gray-500">Relevant opportunities</p></div>
                <div className="rounded-xl bg-white p-3 shadow-sm"><p className="text-xs font-bold text-gray-800">Assess</p><p className="mt-1 text-[10px] leading-4 text-gray-500">Eligibility & dates</p></div>
                <div className="rounded-xl bg-white p-3 shadow-sm"><p className="text-xs font-bold text-gray-800">Act</p><p className="mt-1 text-[10px] leading-4 text-gray-500">Visit source provider</p></div>
              </div>
              <p className="mt-4 border-t border-amber-100 pt-3 text-[11px] leading-5 text-gray-500">A planned product direction. It is not yet a live directory of verified opportunities.</p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4"><Link href="/opportunities" className="inline-flex w-fit items-center gap-2 rounded-full bg-asili-green px-6 py-3 font-bold text-white transition hover:bg-asili-dark">Explore the concept <ArrowRight size={17} /></Link><a href={`mailto:${site.email}?subject=Asili%20Opportunities%20research`} className="inline-flex w-fit items-center gap-2 font-semibold text-asili-green hover:text-asili-dark">Share your business experience <ArrowRight size={17} /></a></div>
          </div>
        </article>
      </section>

      <section className="bg-asili-cream">
        <div className="section-container grid max-w-7xl gap-8 py-14 md:grid-cols-3 md:py-16">
          <div className="flex items-start gap-4"><ShieldCheck className="mt-1 shrink-0 text-asili-green" size={24} /><div><h3 className="text-lg font-bold">Trust by design</h3><p className="mt-2 text-sm leading-6 text-gray-600">Privacy, clear verification and safeguards are part of product thinking from the beginning.</p></div></div>
          <div className="flex items-start gap-4"><Wallet className="mt-1 shrink-0 text-asili-green" size={24} /><div><h3 className="text-lg font-bold">Built for real constraints</h3><p className="mt-2 text-sm leading-6 text-gray-600">We consider affordability, access, irregular income and mobile-first use.</p></div></div>
          <div className="flex items-start gap-4"><Users className="mt-1 shrink-0 text-asili-green" size={24} /><div><h3 className="text-lg font-bold">Designed with people</h3><p className="mt-2 text-sm leading-6 text-gray-600">Product direction must be tested with the people whose problems we aim to solve.</p></div></div>
        </div>
      </section>

      <section className="section-container max-w-7xl py-16">
        <div className="mx-auto max-w-3xl rounded-3xl border border-gray-200 p-8 text-center md:p-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-asili-green">A note on product status</p>
          <h2 className="mt-4 text-2xl font-bold md:text-3xl">Ambition, clearly separated from availability.</h2>
          <p className="mt-4 leading-7 text-gray-600">These descriptions communicate product direction, not a claim that every feature is already available. We will update this page as prototypes, pilots and validated capabilities become real.</p>
          <Link href="/progress" className="mt-7 inline-flex items-center gap-2 font-bold text-asili-green hover:text-asili-dark">Follow our progress <ArrowRight size={17} /></Link>
        </div>
      </section>
    </div>
  )
}
