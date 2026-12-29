import Link from "next/link";
import Image from "next/image";

import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata("/research", "Research", "Asili Tech research into economic livelihoods, financial visibility, professional recognition and access to opportunity.", "/research/research-market.png", "website")


const phases = [
  {
    number: "01",
    title: "Descriptive analysis",
    period: "Indicative months 1–4",
    status: "Planned",
    description:
      "Understand how people combine income-generating activities, what they earn, the time they commit and the costs they face.",
    output: "A grounded picture of multi-income work and its constraints.",
  },
  {
    number: "02",
    title: "Behaviour and decision-making",
    period: "Indicative months 5–8",
    status: "Planned",
    description:
      "Explore how workers make choices when returns, costs, available time and information change. The final design will depend on the approved research question and method.",
    output: "A clearer account of the factors shaping allocation decisions.",
  },
  {
    number: "03",
    title: "Allocation model",
    period: "Indicative months 9–14",
    status: "Planned",
    description:
      "Develop and assess a model for reasoning about how limited time and resources might be allocated across income-generating activities.",
    output: "A model with explicit assumptions, constraints and limitations.",
  },
  {
    number: "04",
    title: "Social and information constraints",
    period: "Indicative months 15–18",
    status: "Planned",
    description:
      "Consider how networks, access to information, uncertainty and practical constraints may influence the choices available to workers.",
    output: "An analysis of factors that a purely mathematical model may overlook.",
  },
  {
    number: "05",
    title: "Evaluation and write-up",
    period: "Indicative months 19–24",
    status: "Planned",
    description:
      "Evaluate the proposed approach using an appropriate, ethically approved method if the required permissions and data access are secured, then document findings and limitations.",
    output: "A transparent evaluation and research write-up, subject to approval and feasibility.",
  },
];

const principles = [
  {
    title: "Start with lived realities",
    description:
      "Model the decisions people actually face, including irregular income, limited time, changing costs and uncertainty.",
  },
  {
    title: "Make assumptions visible",
    description:
      "State what the model assumes, what it leaves out and where its recommendations may not apply.",
  },
  {
    title: "Evaluate responsibly",
    description:
      "Use suitable comparison and evaluation methods only where the research design, permissions and data support them.",
  },
];

export default function ResearchPage() {
  return (
    <div className="bg-white text-slate-900">
      <section className="mx-auto grid max-w-7xl gap-10 px-6 pb-16 pt-14 md:grid-cols-[1.02fr_0.98fr] md:items-center md:px-10 md:pb-24 md:pt-20">
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.22em] text-emerald-700">
            ASILI TECH RESEARCH · ECONOMIC PARTICIPATION
          </p>
          <h1 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-slate-950 md:text-6xl">
            Understanding how people create, demonstrate and grow economic value.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
            Asili Tech investigates how people earn, manage money, demonstrate their
            capabilities and access opportunities across informal and independent
            work. We use research to understand these realities before turning
            assumptions into products.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-800">
              Independent research direction
            </span>
            <span className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600">
              In preparation
            </span>
          </div>
          <p className="mt-6 max-w-xl text-sm leading-6 text-slate-500">
            This is an independent Asili Tech research direction. It is not an
            approved, supervised or endorsed WorldQuant University project.
            The topic may inform a future MSc Financial Engineering capstone
            proposal, subject to programme requirements, eligibility and
            institutional approval.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-3xl bg-slate-100 shadow-sm">
          <Image
            src="/research/research-market.png"
            alt="A small-business vendor reviewing records at her market stall"
            width={1648}
            height={928}
            priority
            className="h-full min-h-[320px] w-full object-cover md:min-h-[520px]"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 to-transparent p-6 pt-20">
            <p className="max-w-md text-sm leading-6 text-white/90">
              Better models begin by understanding the realities behind the
              numbers.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
          <div className="grid gap-10 md:grid-cols-[0.72fr_1.28fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
                One financial engineering research direction
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
                Portfolio optimisation for multi-income informal workers in South Africa
              </h2>
            </div>
            <div className="space-y-5 text-base leading-8 text-slate-600">
              <p>
                Many people do not depend on one predictable salary. They may
                combine trading, services, casual work and other activities,
                each with different returns, costs, time requirements and
                levels of uncertainty.
              </p>
              <p>
                This is one proposed quantitative research direction within Asili Tech’s wider research agenda, not the whole programme. It asks how constrained quantitative and optimisation
                methods could help describe these trade-offs and support more
                informed allocation decisions. It will consider limited working
                time, operating capital, costs, irregular demand and uncertainty,
                without assuming that every worker has the same goals, constraints
                or opportunities.
              </p>
              <p className="rounded-2xl border border-emerald-100 bg-white p-5 text-sm leading-7 text-slate-600">
                <strong className="text-slate-900">Current position:</strong>{" "}
                The proposal and methodology are still being developed. No
                research analysis has been completed, and no research dataset
                has been collected or published through this project.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-[#123d31] text-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
          <div className="grid items-center gap-12 lg:grid-cols-[0.82fr_1.18fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f0ca80]">A conceptual framework</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight md:text-4xl">One livelihood. Multiple moving parts.</h2>
              <p className="mt-5 max-w-lg text-base leading-8 text-white/75">A person may combine different ways of earning. Each activity competes for time and working capital, carries its own costs and faces changing demand. The research asks how these trade-offs can be understood without reducing people’s lives to a single number.</p>
              <p className="mt-5 text-xs leading-6 text-white/55">Illustrative framework only. The activities and relationships shown are conceptual; they are not measured data or research findings.</p>
            </div>
            <div className="rounded-[2rem] border border-white/15 bg-white/[0.06] p-5 shadow-2xl shadow-black/20 md:p-8">
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                <div className="rounded-2xl bg-[#f7f4ec] p-4 text-[#173f33]"><span className="text-[10px] font-bold uppercase tracking-wider text-[#8b6726]">Income stream 01</span><p className="mt-2 text-sm font-bold">Trading</p><p className="mt-1 text-xs text-slate-600">Stock · sales · demand</p></div>
                <div className="rounded-2xl bg-[#f7f4ec] p-4 text-[#173f33]"><span className="text-[10px] font-bold uppercase tracking-wider text-[#8b6726]">Income stream 02</span><p className="mt-2 text-sm font-bold">Services</p><p className="mt-1 text-xs text-slate-600">Time · skills · clients</p></div>
                <div className="rounded-2xl bg-[#f7f4ec] p-4 text-[#173f33]"><span className="text-[10px] font-bold uppercase tracking-wider text-[#8b6726]">Income stream 03</span><p className="mt-2 text-sm font-bold">Casual work</p><p className="mt-1 text-xs text-slate-600">Shifts · availability</p></div>
                <div className="rounded-2xl bg-[#f7f4ec] p-4 text-[#173f33]"><span className="text-[10px] font-bold uppercase tracking-wider text-[#8b6726]">Income stream 04</span><p className="mt-2 text-sm font-bold">Other work</p><p className="mt-1 text-xs text-slate-600">Seasonal · variable</p></div>
              </div>
              <div className="flex justify-center py-3 text-[#f0ca80]" aria-hidden="true"><svg viewBox="0 0 520 42" className="h-10 w-full max-w-xl" fill="none"><path d="M65 2V18H455V2M195 2V18M325 2V18M260 18V38" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="m253 31 7 7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg></div>
              <div className="mx-auto max-w-sm rounded-2xl border border-[#e5bd68]/50 bg-[#e5bd68]/15 px-5 py-4 text-center"><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#f0ca80]">The allocation challenge</p><p className="mt-2 text-lg font-semibold">How should limited resources be shared?</p></div>
              <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
                {['Time','Working capital','Operating costs','Uncertainty'].map((item, index) => <div key={item} className="rounded-xl border border-white/15 bg-white/[0.04] px-3 py-3 text-center"><span className="mb-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#e5bd68]/15 text-xs font-bold text-[#f0ca80]">{index + 1}</span><p className="text-xs font-semibold text-white/85">{item}</p></div>)}
              </div>
              <div className="mt-5 rounded-xl bg-white/[0.08] px-4 py-3 text-center"><p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#f0ca80]">Research aim</p><p className="mt-1 text-sm text-white/80">Understand trade-offs before proposing a model</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">Research programme</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">Three connected questions. One commitment to evidence.</h2>
            <p className="mt-5 text-base leading-7 text-slate-600">Our research agenda connects the realities of informal work with the design of useful, responsible technology. These are evolving areas of inquiry, not claims of completed research.</p>
          </div>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            <article className="rounded-2xl border border-slate-200 p-6">
              <span className="text-sm font-semibold text-emerald-700">01 · ECONOMIC REALITIES</span>
              <h3 className="mt-3 text-xl font-semibold text-slate-950">How people make a living</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">Understand multiple income activities, livelihood strategies, seasonality, risk, time constraints and the choices people actually face.</p>
            </article>
            <article className="rounded-2xl border border-slate-200 p-6">
              <span className="text-sm font-semibold text-emerald-700">02 · FINANCIAL INTELLIGENCE</span>
              <h3 className="mt-3 text-xl font-semibold text-slate-950">How money is managed</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">Explore financial visibility, cash-flow practices, business decision-making and the usefulness of accessible financial information.</p>
            </article>
            <article className="rounded-2xl border border-slate-200 p-6">
              <span className="text-sm font-semibold text-emerald-700">03 · OPPORTUNITY & TRUST</span>
              <h3 className="mt-3 text-xl font-semibold text-slate-950">How capabilities are recognised</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">Investigate skills evidence, reputation, networks, information gaps and access to work—without excluding people who lack formal credentials.</p>
            </article>
          </div>
          <p className="mt-7 max-w-3xl text-sm leading-7 text-slate-500">Academic context: this work is informed by the founder’s ongoing MSc Financial Engineering studies at WorldQuant University. Any future capstone submission would be a separate academic process subject to WQU requirements and approval.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
            Indicative pathway for this proposed study
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
            From livelihood data to a constrained allocation model.
          </h2>
          <p className="mt-5 text-base leading-7 text-slate-600">
            These stages describe this proposed financial engineering study only. They are not the timetable for all Asili Tech research and are not an official university or capstone schedule. Their sequence, timing and methods may change as the question is refined, feasibility is assessed and any relevant institutional requirements are established.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {phases.map((phase) => (
            <article
              key={phase.number}
              className="rounded-2xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="text-3xl font-semibold tracking-tight text-emerald-700">
                  {phase.number}
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                  {phase.status}
                </span>
              </div>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">
                {phase.period}
              </p>
              <h3 className="mt-2 text-xl font-semibold text-slate-950">
                {phase.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                {phase.description}
              </p>
              <div className="mt-6 border-t border-slate-100 pt-4">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                  Intended output
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-700">
                  {phase.output}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">
              Methodological principles
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
              Quantitative rigour, grounded in context.
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-300">
              The research should not treat a model as useful simply because it
              produces an optimal number. It must be clear about the people,
              constraints and assumptions represented by that number.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {principles.map((principle, index) => (
              <div
                key={principle.title}
                className="rounded-2xl border border-white/15 bg-white/[0.04] p-6"
              >
                <span className="text-sm font-semibold text-emerald-300">
                  0{index + 1}
                </span>
                <h3 className="mt-4 text-xl font-semibold text-white">
                  {principle.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2 md:px-10 md:py-20">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
            Data, privacy and ethics
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950">
            Trust must come before data collection.
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-600">
            AMKA and SkillVault are product initiatives. Information generated
            through ordinary product use is not automatically research data
            and will not be represented as such on this page.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-600">
            Any future use of participant information for research would
            require an appropriate research design, informed consent, relevant
            institutional and ethical permissions, and clear data-governance
            safeguards before collection or analysis begins.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-600">
            The safeguards will address data minimisation, secure handling,
            access controls, retention, anonymisation or de-identification
            where appropriate, and participants’ rights. The final approach
            will follow applicable requirements rather than treating this
            website summary as an ethics approval.
          </p>
        </div>

        <div className="rounded-3xl bg-slate-50 p-7 md:p-9">
          <h3 className="text-xl font-semibold text-slate-950">
            What is available now?
          </h3>
          <div className="mt-6 space-y-5">
            <div className="border-b border-slate-200 pb-5">
              <p className="font-semibold text-slate-900">Research dataset</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                No public research dataset is currently available.
              </p>
            </div>
            <div className="border-b border-slate-200 pb-5">
              <p className="font-semibold text-slate-900">Analysis and findings</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                No completed analysis or findings are being claimed.
              </p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Publications</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Public literature notes are available below. No original empirical
                findings or research dataset are currently being claimed.
              </p>
            </div>
          </div>
        </div>
      </section>


      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
              Literature and insights
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
              Research that informs how we build.
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-600">
              These notes examine existing research and translate relevant
              ideas into questions for Asili Tech. They are literature analyses,
              not claims of original empirical findings.
            </p>
          </div>
          <article className="mt-10 grid gap-6 rounded-3xl border border-slate-200 p-7 md:grid-cols-[1fr_auto] md:items-center md:p-9">
            <div>
              <div className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <span>Research note 001</span>
                <span>·</span>
                <span>Livelihoods and informal economy</span>
                <span>·</span>
                <span>November 2026</span>
              </div>
              <h3 className="mt-4 text-2xl font-semibold text-slate-950">
                Rural Livelihood Diversity in Developing Countries
              </h3>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
                A reading of Frank Ellis (1999) on how households combine
                activities, assets and social support—and what this raises
                for AMKA’s financial intelligence and SkillVault’s evidence
                of professional capability.
              </p>
              <p className="mt-3 text-xs leading-6 text-slate-500">
                Source: Ellis (1999), ODI Natural Resource Perspectives No. 40.
                The paper is a conceptual and policy synthesis, not a study of
                Asili Tech products or current South African market conditions.
              </p>
            </div>
            <Link href="/research/001-livelihood-diversity"
              className="inline-flex items-center justify-center rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800">
              Read full research note
            </Link>
          </article>

          <article className="mt-5 grid gap-6 rounded-3xl border border-slate-200 p-7 md:grid-cols-[1fr_auto] md:items-center md:p-9">
            <div>
              <div className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <span>Research note 002</span>
                <span>·</span>
                <span>Livelihood measurement and resilience</span>
                <span>·</span>
                <span>November 2026</span>
              </div>
              <h3 className="mt-4 text-2xl font-semibold text-slate-950">
                Household Livelihood Diversification in Rural Africa
              </h3>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
                An analysis of Musumba et al. (2022), based on 1,773 households
                across eight sub-Saharan African countries, strengthened with
                South African household and informal-business evidence. The note
                examines livelihood transitions, measurement limits, financial
                record-keeping and what Asili Tech aims to investigate.
              </p>
              <p className="mt-3 text-xs leading-6 text-slate-500">
                Source: Agricultural Economics, 53(2), 246–256. Empirical study
                of selected rural villages; not a representative study of
                urban South African informal workers.
              </p>
            </div>
            <Link href="/research/002-household-livelihood-diversification"
              className="inline-flex items-center justify-center rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800">
              Read full research note
            </Link>
          </article>

          <article className="mt-5 overflow-hidden rounded-3xl border border-emerald-200 bg-white shadow-sm">
            <div className="grid md:grid-cols-[0.82fr_1.18fr]">
              <div className="relative min-h-[250px] bg-slate-100">
                <Image src="/research/shopkeeper-financial-literacy.svg" alt="Illustration of a small-business owner reviewing sales in a ledger" fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover" />
              </div>
              <div className="p-7 md:p-9">
                <div className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <span>Research note 003</span><span>·</span><span>Financial literacy and township business</span><span>·</span><span>December 2026</span>
                </div>
                <h3 className="mt-4 text-2xl font-semibold text-slate-950">Financial Literacy and Business Decisions in South African Spaza Shops</h3>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">A critical reading of Mkhize, Mugova and Mashizha (2026), a study of 100 spaza shop owners in Gamalakhe Township. It examines how applied financial knowledge relates to budgeting, record-keeping, financing and investment decisions—and what this means for AMKA’s research direction.</p>
                <p className="mt-3 text-xs leading-6 text-slate-500">Source: Southern African Journal of Entrepreneurship and Small Business Management, 18(1), a1241. Single-township purposive sample; findings are not nationally representative and do not establish causation.</p>
                <Link href="/research/003-financial-literacy-and-spaza-shops" className="mt-5 inline-flex items-center justify-center rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800">Read full research note</Link>
              </div>
            </div>
          </article>

          <article className="mt-5 overflow-hidden rounded-3xl border border-emerald-200 bg-white shadow-sm">
            <div className="p-7 md:p-9">
              <div className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <span>Research note 004</span><span>·</span><span>Professional recognition and trust</span><span>·</span><span>December 2026</span>
              </div>
              <h3 className="mt-4 text-2xl font-semibold text-slate-950">Beyond Credentials: Evidence and Trust in South Africa’s Informal Service Economy</h3>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">A critical review of South African and regional evidence on how workers demonstrate practical capability, how hiring parties assess trust, and what a fair, user-controlled professional record should—and should not—claim to prove.</p>
              <p className="mt-3 text-xs leading-6 text-slate-500">Evidence review and proposed research design. No original participant data has been collected. The proposed Johannesburg study remains subject to feasibility and ethical review.</p>
              <Link href="/research/004-beyond-credentials" className="mt-5 inline-flex items-center justify-center rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800">Read full research note</Link>
            </div>
          </article>

          <article className="mt-5 overflow-hidden rounded-3xl border border-emerald-200 bg-white shadow-sm">
            <div className="p-7 md:p-9">
              <div className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <span>Research note 005</span><span>·</span><span>Professional recognition and trust</span><span>·</span><span>December 2026</span>
              </div>
              <h3 className="mt-4 text-2xl font-semibold text-slate-950">What Makes a Worker Trustworthy? A Johannesburg Exploratory Study Protocol</h3>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">A proposed qualitative study exploring what evidence customers consider credible when hiring independent home-maintenance and repair providers, and how workers demonstrate capability, reliability and accountability.</p>
              <p className="mt-3 text-xs leading-6 text-slate-500">Protocol only. No participants have been recruited and no interviews or original empirical data have been collected. Recruitment is subject to appropriate ethics review and data-protection safeguards.</p>
              <Link href="/research/005-worker-trust-study" className="mt-5 inline-flex items-center justify-center rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800">Read study protocol</Link>
            </div>
          </article>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-emerald-50/60">
        <div className="mx-auto max-w-7xl px-6 py-14 md:px-10 md:py-16">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-800">
              An evolving research direction
            </p>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950 md:text-3xl">
              Useful research begins with better questions.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-700">
              As the proposal develops, this page will be updated with the
              confirmed research question, methodology, ethical safeguards,
              and any outputs that are ready to share.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
