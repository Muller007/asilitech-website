import Link from "next/link";

import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata("/research/005-worker-trust-study", "Research Note 005: What Makes a Worker Trustworthy?", "A proposed exploratory study of trust and evidence in Johannesburg’s independent handyman and minor home-repair services.", "/logo.png", "article")


const groups = [
  {
    title: "Customers and hiring decision-makers",
    description:
      "Explore how people find handymen and minor home-repair workers, what they check before hiring, which evidence changes confidence, and what happens when a job is disputed.",
  },
  {
    title: "Independent service providers",
    description:
      "Understand how handymen and minor home-repair workers demonstrate practical ability, record completed work, respond to customer concerns and protect their information.",
  },
];

const steps = [
  ["01", "Define the question", "What evidence makes a customer confident enough to hire a handyman or minor home-repair worker?"],
  ["02", "Establish safeguards", "Confirm ethics review, permissions, consent and data protection before recruitment."],
  ["03", "Listen to both sides", "Use interviews and fictional profile examples to understand real decision-making."],
  ["04", "Report what is learned", "Separate participant accounts, interpretation, limitations and product hypotheses."],
];

export default function ResearchNote005Page() {
  return (
    <div className="bg-white text-slate-900">
      <section className="bg-[#123d31] text-white">
        <div className="mx-auto max-w-5xl px-6 py-16 md:px-10 md:py-24">
          <Link href="/research" className="text-sm font-medium text-emerald-200 hover:text-white">← Research library</Link>
          <p className="mt-10 text-xs font-bold uppercase tracking-[0.22em] text-[#e5bd68]">ASILI TECH RESEARCH · NOTE 005 · PROPOSED STUDY</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">What Makes a Worker Trustworthy?</h1>
          <p className="mt-5 max-w-3xl text-xl leading-8 text-white/80">A Johannesburg exploratory study protocol on customer hiring decisions and evidence of capability in handyman and minor home-repair services.</p>
          <div className="mt-8 flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-wider">
            <span className="rounded-full border border-white/20 px-4 py-2">Protocol in development</span>
            <span className="rounded-full border border-white/20 px-4 py-2">No participant data collected</span>
            <span className="rounded-full border border-white/20 px-4 py-2">Johannesburg, South Africa</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-14 md:px-10 md:py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">The research question</p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight md:text-4xl">When hiring an independent handyman or minor home-repair provider, what evidence do customers consider credible?</h2>
          <p className="mt-6 text-base leading-8 text-slate-600">Research Note 004 identified a gap between the evidence workers can provide and the information customers need to make hiring decisions. This proposed study focuses on independent handymen and minor home-repair workers in Johannesburg, exploring that gap before Asili Tech turns assumptions into SkillVault features.</p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {groups.map((group) => (
            <article key={group.title} className="rounded-2xl border border-slate-200 p-6 md:p-8">
              <h3 className="text-xl font-semibold">{group.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{group.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-5xl px-6 py-14 md:px-10 md:py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">Proposed approach</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight">A small exploratory study, not a market survey.</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-white p-6">
              <p className="text-3xl font-semibold text-emerald-700">8–12</p>
              <p className="mt-2 font-semibold">Independent providers</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">Indicative interviews with adults who have independently offered handyman or minor home-repair services in Johannesburg.</p>
            </div>
            <div className="rounded-2xl bg-white p-6">
              <p className="text-3xl font-semibold text-emerald-700">8–12</p>
              <p className="mt-2 font-semibold">Customers or hiring decision-makers</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">Indicative interviews with adults who have recently hired or considered hiring a handyman or minor home-repair worker.</p>
            </div>
          </div>
          <p className="mt-6 text-sm leading-7 text-slate-500">The scope is independent handyman work and small, routine, non-specialist home repairs—not major renovations or regulated/specialist contracting. These are planning ranges for discovering themes, not a representative sample or a basis for population estimates. Final task examples and recruitment feasibility remain to be assessed.</p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-14 md:px-10 md:py-20">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">Study pathway</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight">Evidence before product decisions.</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {steps.map(([number, title, description]) => (
            <article key={number} className="rounded-2xl border border-slate-200 p-6">
              <span className="text-sm font-bold text-emerald-700">{number}</span>
              <h3 className="mt-3 text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#f7f4ec]">
        <div className="mx-auto max-w-5xl px-6 py-14 md:px-10 md:py-20">
          <h2 className="text-3xl font-semibold tracking-tight">Trust must come before data collection.</h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-slate-700">This protocol is not ethics approval. Recruitment and interviews must wait until the appropriate review route, any required permissions, informed consent and POPIA safeguards have been established. No participant information will be collected through this website or through ordinary product use.</p>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600">The proposed study will minimise personal data, avoid identity-document collection, separate contact details from research notes, and protect participants from being identifiable in published outputs. Audio recording would require separate permission.</p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-14 md:px-10 md:py-20">
        <h2 className="text-3xl font-semibold tracking-tight">What this study can—and cannot—tell us.</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-emerald-200 p-6">
            <h3 className="font-semibold text-emerald-800">It can help us understand</h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-slate-600">
              <li>Evidence customers say they rely on.</li>
              <li>Proof workers can realistically provide.</li>
              <li>Privacy, fairness and safety concerns.</li>
              <li>Questions for later product validation.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-200 p-6">
            <h3 className="font-semibold">It cannot establish</h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-slate-600">
              <li>Market-wide demand or prevalence.</li>
              <li>That a profile increases hiring or income.</li>
              <li>That reviews prove technical competence.</li>
              <li>That findings represent all workers or customers.</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 rounded-2xl bg-slate-950 p-7 text-white md:p-9">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">Research integrity</p>
          <p className="mt-3 text-sm leading-7 text-white/80">This is a proposed protocol only. No participants have been recruited, no interviews have been conducted and no original empirical findings are being claimed.</p>
          <Link href="/research/004-beyond-credentials" className="mt-6 inline-flex rounded-lg bg-white px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-emerald-50">Read Research Note 004</Link>
        </div>
      </section>
    </div>
  );
}
