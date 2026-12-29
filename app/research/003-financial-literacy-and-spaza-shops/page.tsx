import Image from "next/image";
import Link from "next/link";

import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata("/research/003-financial-literacy-and-spaza-shops", "Research Note 003: Financial Literacy and Spaza Shop Decisions", "A critical reading of 2026 South African research on financial literacy, record-keeping, financing and investment decisions among spaza shop owners.", "/logo.png", "article")


const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mt-12">
    <h2 className="text-2xl font-semibold tracking-tight text-slate-950">{title}</h2>
    <div className="prose-body mt-5 space-y-4 text-base leading-8 text-slate-700">{children}</div>
  </section>
);

const Finding = ({ value, label, detail }: { value: string; label: string; detail: string }) => (
  <div className="rounded-2xl border border-white/15 bg-white/[0.07] p-5">
    <p className="text-3xl font-semibold tracking-tight text-[#f1c66f]">{value}</p>
    <p className="mt-2 font-semibold text-white">{label}</p>
    <p className="mt-1 text-xs leading-5 text-white/65">{detail}</p>
  </div>
);

export default function FinancialLiteracyNote003() {
  return (
    <div className="bg-white text-slate-900">
      <article className="mx-auto max-w-6xl px-6 py-12 md:px-10 md:py-16">
        <Link href="/research" className="text-sm font-semibold text-emerald-700 hover:underline">← Back to Research</Link>
        <header className="mt-8 overflow-hidden rounded-[2rem] bg-[#10251f] text-white shadow-xl">
          <div className="grid md:grid-cols-[1.02fr_.98fr]">
            <div className="p-7 md:p-10 lg:p-12">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e2bd70]">Asili Tech Research · Literature Note 003</p>
              <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-white md:text-5xl">Financial Literacy and Business Decisions in South African Spaza Shops</h1>
              <p className="mt-5 text-lg leading-8 text-white/75">What recent township research tells us about the difference between knowing financial concepts and applying them to everyday business decisions.</p>
              <div className="mt-7 flex flex-wrap gap-2 text-xs font-semibold">
                <span className="rounded-full bg-white/10 px-3 py-2">Mkhize, Mugova & Mashizha · 2026</span>
                <span className="rounded-full bg-white/10 px-3 py-2">Gamalakhe Township · South Africa</span>
                <span className="rounded-full bg-[#e2bd70]/15 px-3 py-2 text-[#f5d991]">Peer-reviewed original research</span>
              </div>
            </div>
            <div className="relative min-h-[300px] md:min-h-full">
              <Image src="/research/shopkeeper-financial-literacy.svg" alt="Illustration of a small-business owner reviewing sales in a ledger and calculator" fill priority sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </div>
          </div>
        </header>

        <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-7 text-slate-700">
          <strong className="text-slate-950">Research scope:</strong> This note analyses one peer-reviewed study of 100 spaza shop owners in Gamalakhe Township. Participants were selected purposively and the research was cross-sectional. The findings are relevant to the study setting, but they are not representative estimates for all South African informal businesses and do not establish causation.
        </div>

        <Section title="1. The problem the researchers investigated">
          <p>Small businesses make financial decisions constantly: how much stock to buy, whether to borrow, when to reinvest, how to price goods and how to respond when cash is short. Those decisions require more than access to money. Owners need to understand the information available to them and apply it to the realities of their businesses.</p>
          <p>Financial literacy in this study is treated as applied capability: knowledge, skills and confidence used in budgeting, record-keeping, financing, investment and risk management. This is important because understanding a financial concept in theory is not the same as using it consistently when running a business.</p>
          <p>The authors focus on spaza shops in Gamalakhe Township, KwaZulu-Natal, a context where small owner-managed businesses operate amid limited access to formal finance and business support, crime exposure and competition from larger retailers.</p>
        </Section>

        <section className="mt-10 rounded-3xl bg-[#10251f] p-6 md:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#e2bd70]">Study at a glance</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Finding value="100" label="Shop owners" detail="Completed questionnaires used in the final analysis" />
            <Finding value="59.2%" label="Response rate" detail="100 completed from 169 questionnaires distributed" />
            <Finding value="3.04" label="Mean literacy score" detail="Authors describe this as a moderate level" />
            <Finding value="2026" label="Publication year" detail="Southern African Journal of Entrepreneurship and Small Business Management" />
          </div>
        </section>

        <Section title="2. How the study was conducted">
          <ul className="list-disc space-y-2 pl-6">
            <li><strong>Setting and participants:</strong> spaza shop owners operating in Gamalakhe Township. The authors estimate around 300 spaza shops in the area.</li>
            <li><strong>Sampling:</strong> purposive sampling was used because there was no comprehensive formal list of businesses. The researchers distributed 169 questionnaires and analysed 100 completed responses.</li>
            <li><strong>Measurement:</strong> a structured questionnaire used five-point Likert-scale items to capture financial literacy, budgeting, record-keeping, financing, investment and risk-management practices.</li>
            <li><strong>Analysis:</strong> descriptive statistics and ordinal logistic regression were applied. Regression models focused primarily on financing and investment decisions; financial-management and risk-management practices were mainly described rather than modelled as regression outcomes.</li>
            <li><strong>Research ethics:</strong> the article reports ethical clearance from the Durban University of Technology Research Ethics Committee (IREC 052/23), voluntary participation and informed consent.</li>
          </ul>
          <p>The article reports internal-consistency values above 0.70 for its multi-item constructs and a pilot study to check questionnaire clarity. It also notes minor violations of the proportional-odds assumption in some models, so the regression results should be interpreted cautiously.</p>
        </Section>

        <Section title="3. What the researchers found">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">Financing decisions</p>
              <p className="mt-3 text-4xl font-semibold text-emerald-800">β = 1.636</p>
              <p className="mt-2 text-sm leading-6 text-slate-700">Financial literacy was a statistically significant positive predictor of more favourable financing choices (p ≤ 0.001).</p>
            </div>
            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-800">Investment decisions</p>
              <p className="mt-3 text-4xl font-semibold text-blue-800">β = 1.942</p>
              <p className="mt-2 text-sm leading-6 text-slate-700">Financial literacy was a statistically significant positive predictor of higher-level investment decisions (p ≤ 0.001).</p>
            </div>
          </div>
          <p>The authors also report positive associations between financial literacy and budgeting, record-keeping and financial control. These management practices were discussed using descriptive findings rather than the main ordinal regression models. The paper reports that respondents showed moderate levels of financial literacy and financial-management practices, with meaningful variation between owners.</p>
          <p>Financial risk management was also examined descriptively. The authors discuss practices such as managing cash-flow disruptions, stock losses and financial shocks, but the study does not establish that a specific financial-literacy intervention caused better risk outcomes.</p>
          <p><strong>How to read the coefficients:</strong> the positive coefficients indicate a positive relationship in the fitted ordinal models. They are not percentages, do not mean that financing quality improved by 163.6% or investment by 194.2%, and should not be interpreted as causal effects.</p>
        </Section>

        <Section title="4. What this adds to Research Notes 001 and 002">
          <p>Research Note 001 introduced the idea that people combine different livelihood activities. Research Note 002 examined why the number of income sources alone is not enough to understand the quality, importance or risk of those activities. This third paper moves closer to the decisions made inside a small business.</p>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 p-5"><p className="text-xs font-bold uppercase tracking-wider text-emerald-700">Note 001</p><h3 className="mt-2 font-semibold">How people make a living</h3><p className="mt-2 text-sm leading-6 text-slate-600">Livelihoods can involve multiple activities, resources and strategies.</p></div>
            <div className="rounded-2xl border border-slate-200 p-5"><p className="text-xs font-bold uppercase tracking-wider text-emerald-700">Note 002</p><h3 className="mt-2 font-semibold">How income is distributed</h3><p className="mt-2 text-sm leading-6 text-slate-600">Counts of activities do not reveal their financial weight or resilience.</p></div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5"><p className="text-xs font-bold uppercase tracking-wider text-emerald-800">Note 003</p><h3 className="mt-2 font-semibold">How financial choices are made</h3><p className="mt-2 text-sm leading-6 text-slate-700">Applied financial knowledge is associated with budgeting, financing and investment decisions.</p></div>
          </div>
        </Section>

        <Section title="5. Limitations and questions the paper cannot answer">
          <ul className="list-disc space-y-2 pl-6">
            <li><strong>Geographic scope:</strong> one township only; the results should not be generalised to all provinces, business types or informal workers.</li>
            <li><strong>Sampling:</strong> purposive rather than probability sampling, which limits representativeness.</li>
            <li><strong>Time:</strong> cross-sectional data capture one period and cannot show how financial literacy or business performance changes over time.</li>
            <li><strong>Causality:</strong> associations do not prove that increasing financial literacy alone causes improved financing or investment decisions. Income, education, business age, market conditions and access to support may also matter.</li>
            <li><strong>Measurement:</strong> the questionnaire uses self-reported Likert-scale responses, which may differ from observed financial behaviour or actual business records.</li>
            <li><strong>Intervention:</strong> the study does not test a digital tool, WhatsApp assistant, bookkeeping app or financial-education product.</li>
          </ul>
          <p>The authors themselves recommend broader multi-township and longitudinal research, including future work on digital financial literacy, behavioural biases and gender differences.</p>
        </Section>

        <Section title="6. What Asili Tech aims to achieve">
          <div className="overflow-hidden rounded-3xl border border-slate-200">
            <div className="grid md:grid-cols-[.85fr_1.15fr]">
              <div className="relative min-h-[250px] bg-slate-100">
                <Image src="/research/shopkeeper-financial-literacy.svg" alt="Small-business owner using a ledger to understand daily business finances" fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover" />
              </div>
              <div className="p-6 md:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">AMKA · Financial intelligence</p>
                <h3 className="mt-3 text-2xl font-semibold text-slate-950">Move from recording money to understanding decisions.</h3>
                <p className="mt-4 text-sm leading-7 text-slate-700">AMKA aims to help people capture income and expenses, distinguish sales from profit, understand cash flow and learn what their numbers mean. The research supports investigating practical financial education alongside record-keeping—not simply collecting transactions or producing charts.</p>
                <p className="mt-3 text-sm leading-7 text-slate-700">A useful system should help answer everyday questions: Can I afford to restock? What did I actually earn? Which costs are rising? What happens if sales fall? What would borrowing cost me? It should explain uncertainty and avoid presenting an automated estimate as professional financial advice.</p>
              </div>
            </div>
          </div>
          <p><strong>What about SkillVault?</strong> This paper does not provide direct evidence about professional reputation, service marketplaces or worker verification. Those questions need their own research base. The broader lesson—that practical capability matters—can inform our curiosity, but it is not proof of SkillVault demand.</p>
          <p><strong>Asili Tech’s wider ambition</strong> is to build trustworthy, accessible tools that help people make better-informed economic decisions and participate more confidently in work. We want to start with real needs, validate usability and value with people, and publish outcomes only when evidence supports them.</p>
        </Section>

        <Section title="7. Hypotheses to validate with business owners">
          <ol className="list-decimal space-y-3 pl-6">
            <li>Some owners can describe daily sales but struggle to calculate net profit after restocking and operating costs.</li>
            <li>Some owners would benefit more from short, contextual explanations of their own numbers than from generic financial-literacy lessons.</li>
            <li>Simple, low-data capture methods may improve consistency, but the preferred channel (paper, voice, messaging or app) must be discovered rather than assumed.</li>
            <li>Owners may want to understand financing costs and risks before deciding whether to borrow.</li>
            <li>Different business types, languages, levels of confidence and digital access may require different ways of presenting financial information.</li>
          </ol>
          <p>These are Asili Tech hypotheses, not findings from Mkhize et al. They should be tested through interviews and observed workflows before product features are prioritised.</p>
        </Section>

        <Section title="8. Questions for the next validation round">
          <ul className="list-disc space-y-2 pl-6">
            <li>Walk me through the last time you checked whether the business made a profit. What did you include?</li>
            <li>How do you decide how much stock to buy when cash is limited?</li>
            <li>Tell me about a recent financial decision that was difficult. What information did you have?</li>
            <li>How do you currently learn about borrowing costs, budgeting or managing cash flow?</li>
            <li>What records do you already keep, and what makes them easy or difficult to maintain?</li>
            <li>When you receive a financial summary, what would make it understandable and useful to act on?</li>
          </ul>
          <p>Ask for recent examples and current workarounds. Avoid pitching AMKA or suggesting answers during discovery interviews.</p>
        </Section>

        <Section title="9. Research takeaway">
          <p className="text-lg font-semibold leading-8 text-slate-950">Financial information becomes valuable when people can use it to make decisions—not merely when it has been recorded.</p>
          <p>This study provides promising, context-specific evidence that financial literacy is associated with financing and investment decisions among the sampled spaza shop owners. It supports a research direction for AMKA that combines financial visibility with accessible, practical learning. It does not establish product-market fit, prove causal impact or tell us which technology people will adopt.</p>
        </Section>

        <footer className="mt-14 border-t border-slate-200 pt-8 text-sm leading-7 text-slate-600">
          <strong className="text-slate-900">Primary reference</strong>
          <p>Mkhize, M.B., Mugova, S. & Mashizha, M. (2026). The role of financial literacy in shaping financial management, financing and investment decisions in spaza shop businesses: Evidence from Gamalakhe Township, South Africa. <em>Southern African Journal of Entrepreneurship and Small Business Management, 18</em>(1), a1241. https://doi.org/10.4102/sajesbm.v18i1.1241</p>
          <p className="mt-3"><a className="font-semibold text-emerald-700 underline" href="https://www.scielo.org.za/scielo.php?pid=S2071-31852026000100015&script=sci_arttext" target="_blank" rel="noreferrer">Read the full open-access article on SciELO</a> · <a className="font-semibold text-emerald-700 underline" href="https://sajesbm.co.za/index.php/sajesbm/article/view/1241/1583" target="_blank" rel="noreferrer">Journal article and citation details</a></p>
          <p className="mt-4">Research note status: critical analysis of published research. This is not original empirical research by Asili Tech, a validated AMKA feature specification or a claim of product impact.</p>
        </footer>
      </article>
    </div>
  );
}
