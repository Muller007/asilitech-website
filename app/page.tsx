import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, BookOpen, ShieldCheck, Users } from 'lucide-react'
import { listPublishedContent } from '@/lib/content'
import { pageMetadata } from '@/lib/metadata'

export const revalidate = 60
export const metadata = pageMetadata('/', 'Digital infrastructure for economic participation', 'Asili Tech is an Africa-first technology and research venture developing tools for financial visibility, professional identity and economic opportunity.', '/research/research-market.png')

const products = [
  { name: 'AMKA Finance', area: 'Financial clarity', status: 'Early product initiative', description: 'A WhatsApp-first financial intelligence concept to help people understand money coming in, money going out and everyday cash flow.', href: '/amka', image: '/blog/amka-market-business.webp', alt: 'A small-business owner using a smartphone' },
  { name: 'SkillVault', area: 'Work and reputation', status: 'MVP definition & validation', description: 'A planned professional record and services marketplace built around real skills, credible evidence and customer relationships.', href: '/skillvault', image: '/blog/skillvault-service-professional.webp', alt: 'An independent service professional at work' },
  { name: 'Asili Opportunities', area: 'Business opportunity', status: 'Research & early development', description: 'A discovery platform concept for small businesses to find funding, procurement and business support with clearer eligibility information.', href: '/opportunities', image: '/blog/asili-founder-johannesburg.webp', alt: 'Johannesburg skyline' },
]

export default async function Home() {
  const updates = await listPublishedContent(3)
  return (
    <>
      <section className="bg-[#f7f5ef]">
        <div className="section-container grid items-center gap-10 py-12 md:grid-cols-[1fr_0.95fr] md:gap-14 md:py-20 lg:py-24">
          <div>
            <p className="eyebrow mb-6 text-asili-green">Research-led technology · Built in South Africa</p>
            <h1 className="max-w-3xl text-[2.65rem] font-semibold leading-[1.07] tracking-[-0.05em] text-asili-dark sm:text-5xl lg:text-[4.25rem]">Building for the way people <span className="text-asili-green">work, earn and grow.</span></h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-gray-700 md:text-lg">Asili Tech develops practical digital infrastructure for financial visibility, professional identity and economic opportunity, starting with real needs in African communities.</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/products" className="btn-primary gap-2">Explore our products <ArrowRight size={18} aria-hidden="true" /></Link>
              <Link href="/research" className="btn-secondary gap-2">Our research <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="relative aspect-[5/4] overflow-hidden rounded-3xl bg-asili-dark shadow-soft md:aspect-[5/5]">
            <Image src="/research/research-market.png" fill priority sizes="(max-width: 767px) 100vw, (max-width: 1280px) 48vw, 590px" alt="A small-business owner working at a market stall" className="object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-6 pb-6 pt-20 md:px-8 md:pb-8">
              <p className="max-w-md text-xl font-medium leading-snug text-white md:text-2xl">A person’s economic life is bigger than a payslip or a CV.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-container grid gap-7 border-b border-[#e9e5dc] py-8 md:grid-cols-3 md:gap-10">
        {[
          { icon: ShieldCheck, title: 'Trust by design', description: 'Privacy, security and user agency from the start.' },
          { icon: BookOpen, title: 'Research before scale', description: 'Evidence informs what we build and what we leave out.' },
          { icon: Users, title: 'People set the direction', description: 'Technology should fit the realities of everyday life.' }
        ].map(({ icon: Icon, title, description }) => <div key={title} className="flex items-start gap-4">
          <span className="rounded-xl bg-asili-cream p-3 text-asili-green"><Icon size={22} aria-hidden="true" /></span>
          <div><h2 className="text-base font-semibold">{title}</h2><p className="mt-1 text-sm leading-6 text-gray-600">{description}</p></div>
        </div>)}
      </section>

      <section className="section-container py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3 text-asili-green">Our product initiatives</p>
            <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">Three focused products. One shared purpose.</h2>
            <p className="mt-4 leading-7 text-gray-600">Independent initiatives tackling distinct challenges. Each is being developed and validated at its own pace.</p>
          </div>
          <Link href="/products" className="content-link">Compare products <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {products.map(product => <article key={product.href} className="group flex flex-col overflow-hidden rounded-2xl border border-[#e9e5dc] bg-white shadow-sm">
            <div className="relative aspect-video overflow-hidden bg-asili-cream">
              <Image src={product.image} alt={product.alt} fill sizes="(max-width: 767px) 100vw, (max-width: 1280px) 43vw, 520px" className="origin-top scale-[1.3] object-cover transition duration-500 group-hover:scale-[1.35]" />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="text-xs font-semibold text-asili-green">{product.area}</p>
              <h3 className="mt-2 text-2xl font-semibold">{product.name}</h3>
              <p className="mt-2 text-xs font-medium text-gray-600">{product.status}</p>
              <p className="mt-4 flex-1 leading-7 text-gray-600">{product.description}</p>
              <Link href={product.href} className="content-link mt-6">Discover {product.name} <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
          </article>)}
        </div>
      </section>

      <section className="bg-asili-dark text-white">
        <div className="section-container grid items-center gap-9 py-14 md:grid-cols-[1fr_1fr] md:py-20">
          <div>
            <p className="eyebrow mb-4 text-[#e2bd70]">Asili Research</p>
            <h2 className="max-w-xl text-3xl font-semibold text-white md:text-5xl">Understand the system before trying to change it.</h2>
            <p className="mt-5 max-w-xl leading-8 text-white/80">We investigate multi-income livelihoods, financial decisions, professional evidence and access to opportunity. Our research explains methods, assumptions and limitations—not just conclusions.</p>
            <Link href="/research" className="mt-7 inline-flex items-center gap-2 font-semibold text-[#e2bd70] underline-offset-4 hover:underline">Visit the research hub <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
          <div className="rounded-2xl border border-white/20 bg-white/[0.07] p-7 md:p-9">
            <p className="text-sm font-semibold text-[#e2bd70]">Research Note 005 · Proposed study</p>
            <h3 className="mt-4 text-2xl font-semibold leading-snug text-white md:text-3xl">What makes a worker trustworthy?</h3>
            <p className="mt-4 leading-7 text-white/75">An exploratory research protocol on trust and evidence in independent handyman and minor home-repair services in Johannesburg.</p>
            <Link href="/research/005-worker-trust-study" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#e2bd70] px-5 py-3 font-semibold text-asili-dark hover:bg-white">Read the study protocol <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="section-container py-16 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="eyebrow mb-3 text-asili-green">From the team</p><h2 className="text-3xl font-semibold md:text-4xl">Follow our progress</h2></div>
          <Link href="/updates" className="content-link">All updates <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        {updates.items.length ? <div className="mt-7 grid gap-5 md:grid-cols-3">
          {updates.items.map(item => <article className="card flex flex-col" key={item.id}><p className="text-xs font-semibold uppercase tracking-wider text-asili-green">{item.content_type.replace(/_/g, ' ')}</p><h3 className="mt-3 text-xl font-semibold">{item.title}</h3>{item.summary && <p className="mt-3 flex-1 leading-7 text-gray-600">{item.summary}</p>}<Link href={`/updates/${encodeURIComponent(item.slug)}`} className="content-link mt-5">Read update <ArrowRight size={16} aria-hidden="true" /></Link></article>)}
        </div> : <div className="mt-7 grid gap-4 sm:grid-cols-2">
          <Link href="/progress" className="card flex items-start justify-between gap-4"><div><h3 className="text-xl">Product and research progress</h3><p className="mt-2 text-sm leading-6 text-gray-600">See what is being defined, validated and developed.</p></div><ArrowUpRight aria-hidden="true" className="shrink-0 text-asili-green" size={20} /></Link>
          <Link href="/blog" className="card flex items-start justify-between gap-4"><div><h3 className="text-xl">Insights and founder notes</h3><p className="mt-2 text-sm leading-6 text-gray-600">Read our thinking on work, money and economic participation.</p></div><ArrowUpRight aria-hidden="true" className="shrink-0 text-asili-green" size={20} /></Link>
        </div>}
      </section>
      <section className="border-t border-[#e9e5dc] bg-asili-cream">
        <div className="section-container flex flex-col items-start justify-between gap-7 py-12 md:flex-row md:items-center md:py-16">
          <div className="max-w-2xl"><h2 className="text-3xl font-semibold md:text-4xl">Help shape technology that works for more people.</h2><p className="mt-4 leading-7 text-gray-700">We welcome workers, customers, researchers and partners who want to share feedback or collaborate.</p></div>
          <Link href="/collaborate" className="btn-primary shrink-0 gap-2">Start a conversation <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  )
}
