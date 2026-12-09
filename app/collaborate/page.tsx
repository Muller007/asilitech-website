import { site } from '@/lib/site'

export const metadata = {
  title: 'Get Involved | Asili Tech',
  description: 'Join Asili Tech in researching economic visibility and building practical responses with communities and partners.',
}

const groups = [
  {
    title: 'Workers and independent professionals',
    body: 'Tell us about the work you do, how you demonstrate your skills, find customers and build trust. Your experience can help us ask better questions and design more useful responses.',
    cta: 'Share your experience',
    subject: 'Community%20experience',
  },
  {
    title: 'Small and micro-business owners',
    body: 'We want to understand how small businesses keep records, make financial decisions, find customers and access funding, procurement and support. We welcome conversations with owners at different stages.',
    cta: 'Talk to us about your business',
    subject: 'Small%20business%20research',
  },
  {
    title: 'Researchers and educators',
    body: 'We welcome conversations about informal livelihoods, skills recognition, financial inclusion, labour markets, economic measurement, responsible data and research methods.',
    cta: 'Explore research collaboration',
    subject: 'Research%20collaboration',
  },
  {
    title: 'Community organisations and networks',
    body: 'We are interested in working with groups that already have trusted relationships with workers, entrepreneurs and local communities. We want to learn together, not duplicate existing work.',
    cta: 'Discuss community partnership',
    subject: 'Community%20partnership',
  },
  {
    title: 'Institutions and ecosystem partners',
    body: 'Universities, employers, public institutions, funders and business networks can help test evidence, strengthen pathways and support responsible pilots. We welcome practical conversations about shared priorities.',
    cta: 'Discuss a partnership',
    subject: 'Institutional%20partnership',
  },
  {
    title: 'Builders and venture collaborators',
    body: 'We welcome people with product, design, technology, business development and operational expertise who want to help turn validated problems into sustainable solutions.',
    cta: 'Build with Asili',
    subject: 'Venture%20collaboration',
  },
]

export default function Collaborate() {
  return (
    <div>
      <section className="bg-asili-dark py-16 text-white md:py-20">
        <div className="section-container max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-asili-gold">Participation starts with a conversation</p>
          <h1 className="mb-4 text-white">Help shape what comes next.</h1>
          <p className="text-lg leading-8 text-gray-100">Asili Tech is developing its research, community and venture work. We are looking for honest experience, critical questions and partners who can help us understand the challenge and test practical responses.</p>
        </div>
      </section>
      <section className="section-container py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {groups.map((g) => <div key={g.title} className="card"><h2 className="mb-3 text-2xl">{g.title}</h2><p className="mb-6 text-gray-700">{g.body}</p><a href={`mailto:${site.email}?subject=${g.subject}`} className="font-semibold text-asili-green hover:text-asili-gold">{g.cta} →</a></div>)}
        </div>
      </section>
      <section className="bg-asili-cream py-16">
        <div className="section-container max-w-3xl">
          <h2 className="mb-8">How participation works</h2>
          <div className="space-y-6">
            <div><h3 className="mb-2 text-lg">Do I need to use an Asili product?</h3><p className="text-gray-700">No. You can contribute to conversations, research planning or community activities without using AMKA, SkillVault or another product.</p></div>
            <div><h3 className="mb-2 text-lg">Will my information be used in research?</h3><p className="text-gray-700">Not automatically. Any formal research use of personal information or participant data requires an appropriate consent process, clear purpose and safeguards.</p></div>
            <div><h3 className="mb-2 text-lg">Is the movement already established?</h3><p className="text-gray-700">We are developing the idea and inviting people to help shape it. We will not claim a large membership, representative mandate or demonstrated impact before those things exist.</p></div>
            <div><h3 className="mb-2 text-lg">Where is Asili based?</h3><p className="text-gray-700">Asili Tech is currently founder-led from Johannesburg, South Africa, with an Africa-first outlook and a commitment to learn through local evidence and partnerships.</p></div>
          </div>
        </div>
      </section>
    </div>
  )
}
