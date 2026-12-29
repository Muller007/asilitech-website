import Link from "next/link";

import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata("/research/004-beyond-credentials", "Research Note 004: Beyond Credentials", "A critical evidence review of skills, work evidence and trust in South Africa’s informal service economy, with a proposed research agenda for SkillVault.", "/logo.png", "article")


const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mt-12">
    <h2 className="text-2xl font-semibold tracking-tight text-slate-950">{title}</h2>
    <div className="prose-body mt-5 space-y-4 text-base leading-8 text-slate-700">{children}</div>
  </section>
);

const Finding = ({ label, detail }: { label: string; detail: string }) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-5">
    <p className="font-semibold text-slate-950">{label}</p>
    <p className="mt-2 text-sm leading-6 text-slate-600">{detail}</p>
  </div>
);

export default function ResearchNote004() {
  return (
    <div className="bg-white text-slate-900">
      <article className="mx-auto max-w-5xl px-6 py-14 md:px-10 md:py-20">
        <Link href="/research" className="text-sm font-semibold text-emerald-700 hover:underline">← Back to Research</Link>
        <header className="mt-8 border-b border-slate-200 pb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">Asili Tech Research · Literature Note 004</p>
          <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-slate-950 md:text-5xl">Beyond Credentials: Evidence and Trust in South Africa’s Informal Service Economy</h1>
          <p className="mt-5 max-w-3xl text-xl leading-8 text-slate-600">What makes practical capability and reliable work credible when conventional qualifications and employment records do not tell the whole story?</p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-600">
            <span className="rounded-full bg-slate-100 px-3 py-1">South Africa · 2026</span>
            <span className="rounded-full bg-slate-100 px-3 py-1">Skills recognition · Trust · Informal work</span>
            <span className="rounded-full bg-amber-50 px-3 py-1 text-amber-800">Critical evidence review · Not original empirical research</span>
          </div>
        </header>

        <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm leading-7 text-slate-700">
          <strong className="text-slate-950">Scope and integrity:</strong> This note synthesises selected published research and institutional sources. It does not report interviews, survey results or product tests conducted by Asili Tech. The proposed study and product implications are hypotheses requiring validation.
        </div>

        <Section title="Abstract">
          <p>Workers in informal and independent service markets may develop practical capabilities through employment, self-employment, informal apprenticeship and repeated work without accumulating the conventional certificates or employment records that formal recruitment systems commonly recognise. At the same time, customers and businesses face uncertainty when they cannot readily assess a provider’s competence, reliability or accountability before engaging them.</p>
          <p>This note reviews selected South African and regional research, policy material and institutional evidence concerning skills recognition, informal work, job matching and platform-based work. The evidence points to a gap between having a skill and being able to communicate credible evidence of that skill to someone making a hiring decision. It also cautions against assuming that credentials or digital platforms alone solve labour-market exclusion.</p>
          <p>We propose investigating the difference between evidence of capability, evidence of reliable delivery and identity or safety checks. These are related but should not be collapsed into one score. The review does not establish that digital profiles, reviews or verification systems improve employment or income; those are questions for future testing.</p>
        </Section>

        <section className="mt-10 rounded-3xl bg-[#10251f] p-6 text-white md:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#e2bd70]">The central research question</p>
          <h2 className="mt-4 text-2xl font-semibold leading-tight md:text-3xl">What forms of evidence do people who hire independent service providers consider credible, and how can workers demonstrate their capabilities without being unfairly excluded because they lack conventional credentials?</h2>
          <p className="mt-5 text-sm leading-7 text-white/70">Proposed Asili Tech research direction · Johannesburg pilot to be considered after feasibility and ethics review.</p>
        </section>

        <Section title="1. Why this question matters">
          <p>SkillVault is intended to help people demonstrate practical skills, completed work and professional experience. A profile that says “plumber”, “electrician”, “hair stylist” or “graphic designer” is a claim, not proof. A certificate can provide evidence of formal learning, but it may not show the quality, recency or context of a person’s work. A customer review may describe an experience, but it does not necessarily verify technical competence. Identity verification can help establish who someone is, but it does not establish that they can perform a task safely or well.</p>
          <p>The design question is therefore not simply how to issue more digital credentials. It is how to make useful evidence understandable, contextual and portable while preserving worker agency and avoiding unfair exclusion.</p>
        </Section>

        <Section title="2. What the selected evidence says">
          <h3 className="text-lg font-semibold text-slate-900">2.1 Informal work can be difficult for employers to interpret</h3>
          <p>J-PAL’s South African project on connecting unseen workers to formal employment describes how people with histories of informal work, home production and unpaid work can struggle to demonstrate their human capital. It also identifies the corresponding difficulty firms face when assessing workers without formal credentials. The project proposes testing an inclusive skills taxonomy and different ways of presenting skills information to employers through SAYouth.mobi.</p>
          <p><strong>Interpretation:</strong> this project identifies a research problem and a proposed evaluation design. It is not a published impact result proving that a skills taxonomy improves hiring outcomes. <a className="text-emerald-700 underline" href="https://www.povertyactionlab.org/initiative-project/connecting-unseen-workers-formal-employment-opportunities-experimental-evidence" target="_blank" rel="noreferrer">Read the J-PAL project description</a>.</p>

          <h3 className="mt-8 text-lg font-semibold text-slate-900">2.2 Referrals remain important where platforms do not communicate quality</h3>
          <p>The International Labour Organization’s 2024 market systems analysis of South Africa’s construction sector reports that workers commonly obtain jobs through networks and referrals. It notes that employers may distrust platforms that do not indicate how good workers are, making personal networks more valuable. The report also describes the limited use of formal employment services and the absence of a widely used platform for matching specialised construction skills.</p>
          <p><strong>Interpretation:</strong> a directory of profiles is unlikely to solve the trust problem if it simply moves self-descriptions online. A useful system would need to communicate the source, relevance and limits of the evidence attached to a professional record. This evidence is specific to construction and should not automatically be generalised to every service occupation. <a className="text-emerald-700 underline" href="https://www.ilo.org/sites/default/files/2025-02/MSA%20Report%20South%20Africa.pdf" target="_blank" rel="noreferrer">Read the ILO market systems analysis</a>.</p>

          <h3 className="mt-8 text-lg font-semibold text-slate-900">2.3 Formal recognition systems already use multiple forms of evidence</h3>
          <p>South Africa’s Artisan Recognition of Prior Learning process recognises that people may acquire relevant knowledge and skills outside formal education. National Artisan Development Support Centre guidance describes a Portfolio of Evidence that may include a CV, qualification and employment documents, photographs of work where available, and trade-related evidence. Self-employed candidates may be asked for client and community-leader affidavits.</p>
          <p><strong>Interpretation:</strong> formal recognition already acknowledges evidence from work and community experience, not only classroom credentials. ARPL is a structured route towards assessment and possible formal trade certification; a digital professional record is not a substitute for accredited assessment, statutory licensing or a trade test. <a className="text-emerald-700 underline" href="https://nadsc.dhet.gov.za/site/Artisan%20Recognition%20of%20Prior%20Learning" target="_blank" rel="noreferrer">Read the ARPL guidance</a>.</p>

          <h3 className="mt-8 text-lg font-semibold text-slate-900">2.4 Assessment methods can still be too narrow</h3>
          <p>Prinsloo and Papier (2025) examined recognition of prior learning for uncertificated artisans in engineering and construction. Their qualitative study included 32 respondents across selected trade-test centres and stakeholder bodies. They report that practitioners assessed a limited range of competencies and relied on relatively traditional assessment methods, arguing for more innovative assessment of a wider range of competencies.</p>
          <p><strong>Interpretation:</strong> evidence systems should not assume that one certificate, one test or one work sample captures the full range of capabilities required in modern work. The appropriate evidence depends on the occupation and task. <a className="text-emerald-700 underline" href="https://doi.org/10.54844/vte.2025.0951" target="_blank" rel="noreferrer">Read Prinsloo and Papier (2025)</a>.</p>

          <h3 className="mt-8 text-lg font-semibold text-slate-900">2.5 Recognition must respond to actual labour-market demand</h3>
          <p>Allais and Marock (2026) critically examine skills and qualification recognition systems in the Southern African Development Community through the realities of labour migration. Their analysis warns that recognition frameworks can become administratively elaborate without demonstrating that they solve the labour-market problems they were designed to address. Their findings concern regional migration and qualification recognition; they should not be treated as direct evidence about local customer hiring of independent service providers.</p>
          <p><strong>Interpretation:</strong> Asili should not build a credential system merely because credentials appear attractive to institutions or funders. It must test whether workers and hiring parties need the evidence, which evidence is useful for which decisions, and whether it improves access in practice. <a className="text-emerald-700 underline" href="https://doi.org/10.1016/j.ijedudev.2025.103459" target="_blank" rel="noreferrer">Read Allais and Marock (2026)</a>.</p>

          <h3 className="mt-8 text-lg font-semibold text-slate-900">2.6 Digital platforms can expand access while reproducing insecurity</h3>
          <p>Graham and Matidza (2026) draw on 19 interviews with South African location-based and web-based platform workers. Their study describes the mixed nature of platform work: it can offer accessible work opportunities and connect workers to formal businesses, while also reproducing informality and leaving workers concerned about risk and responsibility.</p>
          <p><strong>Interpretation:</strong> digital visibility is not equivalent to decent work. SkillVault’s design should consider worker agency, transparency, safety, dispute processes and the distribution of risk, not only profile completion or job matching. <a className="text-emerald-700 underline" href="https://doi.org/10.1177/14680181261457292" target="_blank" rel="noreferrer">Read Graham and Matidza (2026)</a>.</p>

          <h3 className="mt-8 text-lg font-semibold text-slate-900">2.7 Micro-credentials are relevant, but they are not the whole answer</h3>
          <p>UNICEF, the Austrian Development Agency and JET Education Services’ 2024 South African micro-credential work considers how non-formal and informal skills development can be recognised, including the expectations and awareness of young people, employers and labour-market institutions.</p>
          <p><strong>Interpretation:</strong> short credentials may help communicate specific learning, but they do not automatically prove that someone can deliver a particular service to an acceptable standard. <a className="text-emerald-700 underline" href="https://www.unicef.org/southafrica/reports/towards-micro-credential-country-model-south-africa" target="_blank" rel="noreferrer">Read the UNICEF report</a>.</p>
        </Section>

        <Section title="3. Evidence synthesis: three questions that must remain separate">
          <p>The following is an Asili Tech working framework, not a validated measurement instrument.</p>
          <div className="grid gap-4 md:grid-cols-3">
            <Finding label="Capability" detail="Can the person perform this task? Examples include relevant qualifications, practical assessment, work samples, portfolios and documented experience." />
            <Finding label="Delivery" detail="Has the person completed work reliably? Examples include confirmed jobs, repeat engagements, client references and contextual feedback." />
            <Finding label="Identity and accountability" detail="Who is responsible? Examples include proportionate identity or contact checks, business details, consented references and dispute processes." />
          </div>
          <p>A fourth property cuts across all three: <strong>provenance</strong>. A record should state who supplied the evidence, how it was checked, when it was created, what task or context it relates to, and whether the worker has authorised its sharing.</p>
          <p>A verified identity is not a verified skill. A customer review is not a technical assessment. A certificate is not proof that every later job was completed well. A platform should show what each signal means rather than combine them into an unexplained reputation score.</p>
        </Section>

        <Section title="4. The research gap">
          <p>The reviewed evidence establishes that skills can be acquired outside formal education, that employers can struggle to interpret informal work histories, and that referral networks remain important in at least some South African service markets. It also shows that formal recognition systems have implementation and relevance challenges.</p>
          <p>However, the selected sources do not answer which specific evidence types customers and small businesses trust when selecting independent providers; whether this changes by task, cost, urgency or safety risk; what evidence workers can realistically produce; what privacy or reputational risks arise; and what would make a digital professional record useful enough to be adopted repeatedly.</p>
          <p>These are questions for direct research. The literature review does not provide the answers.</p>
        </Section>

        <section className="mt-12 rounded-3xl bg-[#f5f7f5] p-6 md:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">Proposed Asili Tech study</p>
          <h2 className="mt-3 text-2xl font-semibold text-slate-950 md:text-3xl">Beyond Credentials: What Evidence Builds Trust in Informal Service Work in South Africa?</h2>
          <p className="mt-4 text-base leading-8 text-slate-700">An exploratory qualitative study could begin in Johannesburg with one clearly defined service category, such as home maintenance and repair. This keeps the first study close to available construction and artisan evidence while avoiding the assumption that all occupations use the same trust signals.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <Finding label="Primary question" detail="What forms of evidence do independent service providers and the people who hire them consider credible when evaluating capability and reliability?" />
            <Finding label="Indicative participants" detail="8–12 independent providers and 8–12 customers, property managers or small businesses. These are planning ranges, not a representative or statistically powered sample." />
            <Finding label="Method" detail="Semi-structured interviews and hypothetical profile examples to explore what evidence is trusted, why, and under what conditions." />
            <Finding label="Analysis" detail="Compare evidence workers can provide with evidence hiring parties say they need; identify barriers, manipulation risks and unfair exclusions." />
          </div>
          <p className="mt-6 text-sm leading-7 text-slate-600">Recruitment and data collection must wait until feasibility, applicable ethical review, informed consent and data-protection arrangements are in place. This study has not yet been conducted.</p>
        </section>

        <Section title="5. Propositions to test — not findings">
          <ul className="list-disc space-y-3 pl-6">
            <li>Task-specific work evidence may be more informative to hiring parties than a self-declared skill label alone.</li>
            <li>The usefulness of a trust signal may vary by task type, cost, urgency and safety risk.</li>
            <li>Client references and completed-job records may help communicate delivery history, but could disadvantage new entrants who have not accumulated platform history.</li>
            <li>Workers may be reluctant to share some evidence if the process creates privacy, safety, reputational or administrative risks.</li>
          </ul>
        </Section>

        <Section title="6. Implications for SkillVault — hypotheses, not requirements">
          <ul className="list-disc space-y-3 pl-6">
            <li><strong>Structured Professional Record:</strong> document services, skills, work samples, experience and completed jobs.</li>
            <li><strong>Evidence labels:</strong> distinguish self-declared information, uploaded evidence, third-party confirmation and independently assessed competence.</li>
            <li><strong>Context and recency:</strong> show what task an item relates to and when it was recorded.</li>
            <li><strong>Worker control:</strong> let professionals decide what to share, with whom and for how long, subject to legitimate safety and legal requirements.</li>
            <li><strong>No opaque universal score:</strong> show underlying evidence and its limitations rather than reducing professional worth to one rating.</li>
            <li><strong>A fair starting point:</strong> avoid making platform history a prerequisite for discovery; new entrants need ways to demonstrate capability.</li>
            <li><strong>Safety and dispute processes:</strong> make identity checks and feedback proportionate to risk and provide correction, appeal and complaint mechanisms.</li>
          </ul>
        </Section>

        <Section title="7. Limitations">
          <p>This is a targeted narrative evidence review, not a systematic review. It does not claim exhaustive coverage of academic databases or all South African service sectors. The sources differ in purpose, method and population: construction-sector market analysis, artisan assessment, regional labour migration, platform-worker interviews, skills-taxonomy evaluation design and micro-credential policy work cannot be treated as interchangeable.</p>
          <p>Some evidence concerns formal employment or regulated artisan trades rather than direct customer hiring in informal services. The J-PAL project description outlines an evaluation design and should not be cited as a completed impact result. The proposed Johannesburg study has not been conducted. No claims about prevalence, causal impact, market size or product effectiveness are made.</p>
        </Section>

        <Section title="8. Conclusion">
          <p>The evidence suggests that the challenge facing informal service providers is not simply the absence of formal qualifications. It is also the difficulty of communicating task-specific capability, a history of reliable delivery and accountability to people who must decide whether to engage them.</p>
          <p>For Asili Tech, this creates a focused research opportunity: investigate which evidence matters to workers and hiring parties before building a digital record around assumptions. SkillVault should make evidence more understandable and portable, not manufacture credentials, replace accredited assessment or rank people through opaque scores.</p>
          <p>The next step is to learn what people trust, why they trust it, what they can reasonably prove, and what safeguards make evidence sharing fair.</p>
        </Section>

        <section className="mt-12 border-t border-slate-200 pt-10">
          <h2 className="text-2xl font-semibold text-slate-950">References</h2>
          <ol className="mt-5 list-decimal space-y-4 pl-6 text-sm leading-7 text-slate-700">
            <li>Allais, S., &amp; Marock, C. (2026). Comfortably numb: Behind the policy push for skill and qualification recognition systems in Southern Africa. <em>International Journal of Educational Development, 120</em>, 103459. <a className="text-emerald-700 underline" href="https://doi.org/10.1016/j.ijedudev.2025.103459" target="_blank" rel="noreferrer">https://doi.org/10.1016/j.ijedudev.2025.103459</a></li>
            <li>Graham, L., &amp; Matidza, K. (2026). Risks, rewards and responsibilities: Lessons from South African platform workers for achieving decent work. <em>Global Social Policy, 26</em>(2), 326–346. <a className="text-emerald-700 underline" href="https://doi.org/10.1177/14680181261457292" target="_blank" rel="noreferrer">https://doi.org/10.1177/14680181261457292</a></li>
            <li>International Labour Organization. (2024). <em>Building a pathway to improved working conditions for vulnerable workers: A market systems analysis of the construction sector in South Africa.</em> <a className="text-emerald-700 underline" href="https://www.ilo.org/sites/default/files/2025-02/MSA%20Report%20South%20Africa.pdf" target="_blank" rel="noreferrer">ILO report</a>.</li>
            <li>J-PAL. (n.d.). <em>Connecting unseen workers to formal employment opportunities: Experimental evidence from South Africa.</em> <a className="text-emerald-700 underline" href="https://www.povertyactionlab.org/initiative-project/connecting-unseen-workers-formal-employment-opportunities-experimental-evidence" target="_blank" rel="noreferrer">Project description</a>.</li>
            <li>National Artisan Development Support Centre. (n.d.). <em>Artisan Recognition of Prior Learning (ARPL).</em> <a className="text-emerald-700 underline" href="https://nadsc.dhet.gov.za/site/Artisan%20Recognition%20of%20Prior%20Learning" target="_blank" rel="noreferrer">ARPL guidance</a>.</li>
            <li>Prinsloo, N., &amp; Papier, J. (2025). Expanding notions of competence in recognition of prior learning assessments of candidate artisans in South Africa. <em>Vocational and Technical Education, 2</em>(3), e28. <a className="text-emerald-700 underline" href="https://doi.org/10.54844/vte.2025.0951" target="_blank" rel="noreferrer">https://doi.org/10.54844/vte.2025.0951</a></li>
            <li>UNICEF, Austrian Development Agency, &amp; JET Education Services. (2024). <em>Towards a micro-credential country model for South Africa.</em> <a className="text-emerald-700 underline" href="https://www.unicef.org/southafrica/reports/towards-micro-credential-country-model-south-africa" target="_blank" rel="noreferrer">UNICEF report</a>.</li>
            <li>OECD. (2024). <em>Africa’s Development Dynamics 2024: Policies for productive and inclusive skills development in Africa.</em> <a className="text-emerald-700 underline" href="https://www.oecd.org/en/publications/2024/07/africa-s-development-dynamics-2024_80022d4b/full-report/component-8.html" target="_blank" rel="noreferrer">OECD chapter</a>.</li>
          </ol>
        </section>

        <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm leading-7 text-slate-600">
          <strong className="text-slate-900">Research integrity statement:</strong> This note was prepared by Asili Tech as a critical synthesis of selected public sources. It is not peer-reviewed, does not represent an official position of the cited organisations, and contains no original participant data. All product implications and proposed propositions are Asili Tech hypotheses requiring validation.
        </div>
      </article>
    </div>
  );
}
