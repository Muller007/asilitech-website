import Link from 'next/link'
import { ArrowRight, BookOpen, HeartHandshake, Users, ShieldCheck, Megaphone } from 'lucide-react'

export const metadata = {
  title: 'Make Every Contribution Count | Asili Tech',
  description: 'Explore Asili Tech’s emerging movement for economic visibility, recognition and participation.',
}

const commitments = [
  { title: 'Recognise diverse work', body: 'Value the many ways people contribute: through small businesses, independent work, practical skills, care, services and community enterprise.' },
  { title: 'Listen before designing', body: 'Make room for workers, entrepreneurs and communities to describe their own realities and shape the questions we investigate.' },
  { title: 'Build fairer evidence', body: 'Explore ways to demonstrate skills, work and business activity without reducing people to opaque scores or excluding those with fewer records.' },
  { title: 'Turn recognition into opportunity', body: 'Work with relevant partners to test whether better evidence and understanding can improve access to customers, work, finance and support.' },
]

export default function Movement() {
  return (
    <div>
      <section className="relative overflow-hidden bg-asili-dark py-20 text-white md:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_10%,rgba(212,160,63,0.2),transparent_35%),radial-gradient(circle_at_5%_95%,rgba(52,119,91,0.3),transparent_38%)]" />
        <div className="section-container relative max-w-4xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-asili-gold">A developing public movement</p>
          <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-white md:text-6xl">Make Every <span className="text-asili-gold">Contribution Count.</span></h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-white/80">People power economies in ways that are not always recognised by traditional systems. We believe every person should have a fair opportunity to make their work, skills and economic contribution visible, credible and valued.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/collaborate" className="inline-flex items-center gap-3 rounded-full bg-asili-gold px-6 py-3.5 font-bold text-asili-dark transition hover:bg-white">Help shape the movement <ArrowRight size={17} /></Link>
            <Link href="/research" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10">Read the research</Link>
          </div>
        </div>
      </section>

      <section className="section-container max-w-7xl py-16 md:py-20">
        <div className="grid gap-10 md:grid-cols-[0.85fr_1.15fr]">
          <div><p className="eyebrow mb-4 text-asili-green">Why this matters</p><h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl">Contribution is everywhere. Recognition is not.</h2></div>
          <div className="space-y-5 text-base leading-8 text-gray-600">
            <p>A skilled worker may have years of experience but no formal certificate. A small business may serve customers every day without records that help explain its financial position. A capable entrepreneur may struggle to identify or access the right opportunities.</p>
            <p>These are examples of questions we want to investigate—not assumptions about every person or every institution. The barriers differ by place, industry, gender, age, disability, access and circumstance. We want our work to reflect that complexity.</p>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f1e7]">
        <div className="section-container max-w-7xl py-16 md:py-20">
          <div className="max-w-3xl"><p className="eyebrow mb-4 text-asili-green">What we stand for</p><h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Four commitments guide the work.</h2></div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {commitments.map((item, index) => <article key={item.title} className="rounded-3xl border border-white bg-white p-7 shadow-sm"><p className="text-xs font-bold uppercase tracking-[0.16em] text-asili-gold">0{index + 1}</p><h3 className="mt-3 text-xl font-bold text-asili-dark">{item.title}</h3><p className="mt-3 text-sm leading-7 text-gray-600">{item.body}</p></article>)}
          </div>
        </div>
      </section>

      <section className="section-container max-w-7xl py-16 md:py-20">
        <div className="mx-auto max-w-3xl text-center"><p className="eyebrow mb-4 text-asili-green">How to take part</p><h2 className="text-3xl font-semibold tracking-tight md:text-4xl">A movement is built through participation.</h2><p className="mt-5 leading-8 text-gray-600">We are at the beginning of this work. We are inviting people and organisations to help define the questions, share experience responsibly and test practical ideas. Participation does not require using an Asili product.</p></div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <article className="rounded-3xl border border-gray-200 p-7"><Users size={28} className="text-asili-green" /><h3 className="mt-5 text-xl font-bold">Share experience</h3><p className="mt-3 text-sm leading-7 text-gray-600">Help us understand how work, skills and businesses are recognised in everyday life.</p></article>
          <article className="rounded-3xl border border-gray-200 p-7"><BookOpen size={28} className="text-asili-green" /><h3 className="mt-5 text-xl font-bold">Contribute knowledge</h3><p className="mt-3 text-sm leading-7 text-gray-600">Bring research, local insight, methods or constructive criticism to the conversation.</p></article>
          <article className="rounded-3xl border border-gray-200 p-7"><HeartHandshake size={28} className="text-asili-green" /><h3 className="mt-5 text-xl font-bold">Build together</h3><p className="mt-3 text-sm leading-7 text-gray-600">Explore community partnerships and practical pilots that can be evaluated honestly.</p></article>
        </div>
      </section>

      <section className="border-y border-[#e9e5dc] bg-white">
        <div className="section-container grid max-w-7xl gap-8 py-14 md:grid-cols-2 md:items-center">
          <div><p className="eyebrow mb-4 text-asili-green">A principle we will protect</p><h2 className="text-3xl font-semibold tracking-tight">Visibility must strengthen people's agency.</h2></div>
          <div className="flex items-start gap-4"><ShieldCheck className="mt-1 shrink-0 text-asili-green" size={27} /><p className="text-sm leading-7 text-gray-600">We reject extractive data practices, opaque reputation scores and the idea that people should lose control over their information to become visible. Evidence should be relevant, explainable, correctable and shared with meaningful permission.</p></div>
        </div>
      </section>

      <section className="bg-asili-dark text-white"><div className="section-container flex max-w-7xl flex-col items-start justify-between gap-7 py-16 md:flex-row md:items-center"><div className="max-w-2xl"><p className="eyebrow mb-3 text-asili-gold">Start with a conversation</p><h2 className="text-3xl font-semibold text-white md:text-4xl">Help us make every contribution count.</h2><p className="mt-4 leading-7 text-white/70">We are building this with care. Bring your experience, questions or organisation to the conversation.</p></div><Link href="/collaborate" className="inline-flex items-center gap-3 rounded-full bg-asili-gold px-7 py-4 font-bold text-asili-dark transition hover:bg-white">Get involved <Megaphone size={18} /></Link></div></section>
    </div>
  )
}
