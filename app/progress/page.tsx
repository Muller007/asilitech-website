import { site } from '@/lib/site'

export const metadata = {
  title: 'Progress | Asili Tech',
  description: 'A transparent view of Asili Tech research, movement development, product definition and validation work.',
}

const done = [
  'Asili Tech public website and initial research and product foundations established',
  'AMKA financial intelligence concept and initial implementation work explored',
  'SkillVault marketplace and independent Professional Passport direction defined',
  'Initial SkillVault personal-services pilot segment selected',
  'Initial SkillVault requirements and system-design foundations documented',
  'Public research agenda and literature-review notes established',
  'Strategic direction expanded to include economic visibility, community participation and practical ventures',
  'A clear process for sharing public progress updates established',
]

const inProgress = [
  'AMKA product refinement and validation planning',
  'SkillVault MVP requirements, user journeys and domain architecture',
  'SkillVault pilot discovery with personal-service professionals and customers',
  'Economic visibility research programme and evidence register development',
  'Developing the Make Every Contribution Count movement with community input',
  'Funding, research and technical-support programme exploration',
  'Refining the research direction on portfolio optimisation for multi-income informal workers',
]

const next = [
  'Validate the most important AMKA and SkillVault user problems through direct discovery',
  'Refine the first SkillVault pilot area and customer needs',
  'Define a focused SkillVault Professional Passport prototype',
  'Test the proposed request, application and service-completion workflow',
  'Develop a feasible research design and identify appropriate ethics requirements',
  'Explore research, pilot and ecosystem partnerships',
  'Develop a South African baseline study on economic visibility, subject to feasible methods and appropriate ethics requirements',
  'Invite community and institutional partners to shape practical pilots',
  'Publish progress and outcomes only when they can be substantiated',
]

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="card">
      <h3 className="mb-4 text-lg">{title}</h3>
      <ul className="space-y-3 text-sm leading-7 text-gray-700">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-0.5 text-asili-gold">✳</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Progress() {
  return (
    <div>
      <section className="relative overflow-hidden bg-asili-dark py-16 text-white md:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(214,168,79,0.17),transparent_32%)]" />
        <div className="section-container relative max-w-4xl">
          <p className="eyebrow mb-4 text-asili-gold">Building in the open</p>
          <h1 className="mb-5 text-white">Progress, without the hype.</h1>
          <p className="max-w-2xl text-lg leading-8 text-white/75">A transparent view of what has been established, what is being worked on and what comes next. Last reviewed: {site.lastUpdated}.</p>
        </div>
      </section>
      <section className="section-container py-16 md:py-20">
        <div className="grid gap-6 md:grid-cols-3">
          <List title="Established" items={done} />
          <List title="In progress" items={inProgress} />
          <List title="Next" items={next} />
        </div>
        <div className="mt-10 max-w-3xl rounded-2xl border border-[#e9e5dc] bg-[#faf9f6] p-6">
          <h2 className="text-lg font-bold">How to read this page</h2>
          <p className="mt-2 text-sm leading-7 text-gray-600">Product concepts, prototypes, pilots and live services are different stages. We do not publish user, transaction, revenue or impact numbers until they can be checked and responsibly reported. Planned work is not presented as completed work.</p>
        </div>
      </section>
    </div>
  )
}
