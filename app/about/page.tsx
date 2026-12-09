export const metadata = {
  title: 'About | Asili Tech',
  description: 'Learn about Asili Tech, an African research, innovation and economic development organisation advancing economic visibility and participation.',
}

export default function About() {
  return (
    <div>
      <section className="bg-asili-dark py-16 text-white md:py-20">
        <div className="section-container max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-asili-gold">About Asili Tech</p>
          <h1 className="mb-4 text-white">A more inclusive economy begins by recognising the people who make it work.</h1>
          <p className="text-lg leading-8 text-gray-100">Asili Tech is an African research, innovation and economic development organisation exploring how people's work, skills and businesses can become more visible, credible and supported.</p>
        </div>
      </section>

      <section className="section-container max-w-3xl py-16">
        <h2 className="mb-6">Why we exist</h2>
        <div className="prose-body">
          <p>People contribute to economies in many ways: running small businesses, providing services, caring for others, building practical skills, creating jobs and combining multiple sources of income. Yet some of these contributions are difficult to demonstrate or are poorly recognised by the systems through which people access customers, employment, finance and support.</p>
          <p>We are interested in the gap between economic contribution and economic recognition. We do not assume that every person experiences the same barriers, or that technology alone can solve them. Our work begins by listening, investigating the evidence and understanding the institutions and relationships involved.</p>
        </div>

        <h2 className="mb-6 mt-12">Our mission</h2>
        <div className="rounded-3xl bg-[#f5f1e7] p-7 md:p-9">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-asili-green">Make Every Contribution Count</p>
          <p className="mt-4 text-2xl font-semibold leading-snug text-[#173e31]">To advance economic visibility, recognition and participation by combining research, community collaboration and practical innovation.</p>
        </div>

        <h2 className="mb-6 mt-12">What we are building</h2>
        <div className="prose-body">
          <p>Asili brings together three connected functions. Research helps us understand the barriers and test our assumptions. Community participation ensures that lived experience can shape our questions and responses. Ventures turn validated problems into practical products and services that can be sustained over time.</p>
          <p>Technology remains an important part of our work, but it is a means rather than the mission. We may build digital tools, develop programmes, produce research, support partnerships or test other approaches where evidence shows they are useful.</p>
        </div>

        <h2 className="mb-6 mt-12">Our research direction</h2>
        <div className="prose-body">
          <p>Our emerging research programme asks how African economies can better recognise, understand and unlock the contributions of people whose work, skills and businesses are poorly represented in traditional systems. We are beginning with South African questions and evidence, with the intention to learn responsibly before making wider claims.</p>
          <p>Current areas of interest include economic invisibility, recognition of practical skills, financial visibility for small businesses, trust and the conditions that influence access to opportunities. Any future indicators or index will be developed only after the concepts and measures have been tested.</p>
          <p>Research and product development remain distinct. We will not treat product activity as research evidence without appropriate consent, methodology and safeguards.</p>
        </div>

        <h2 className="mb-6 mt-12">Our principles</h2>
        <div className="prose-body">
          <p><strong>Dignity before data:</strong> people are not scores, profiles or datasets. Their agency and context matter.</p>
          <p><strong>Evidence before claims:</strong> we distinguish established findings, working hypotheses, plans and measured outcomes.</p>
          <p><strong>Participation over extraction:</strong> people affected by a problem should have a meaningful voice in shaping responses.</p>
          <p><strong>Trust by design:</strong> information should be collected carefully, shared with clear permission and open to correction.</p>
          <p><strong>Practical sustainability:</strong> ventures and programmes should create real value and have a credible path to continuity.</p>
        </div>

        <h2 className="mb-6 mt-12">Our roots and direction</h2>
        <div className="prose-body">
          <p>Asili Tech is currently founder-led from Johannesburg, South Africa, with an Africa-first outlook. The organisation was founded by Kwanele Mlalazi, a computer science graduate whose interests span data, financial engineering and practical technology for underserved markets.</p>
          <p>Our ambition is to contribute useful evidence and solutions while remaining honest about our current stage. We do not claim to represent all African communities, to have established a continent-wide movement or to have demonstrated impact that has not yet been measured.</p>
        </div>

        <h2 className="mb-6 mt-12">How we work</h2>
        <div className="prose-body">
          <p>We start with first principles: understand the problem, speak with the people affected, review existing evidence, test assumptions and build only what the evidence and available resources justify. We favour focused pilots over inflated launch claims, transparent product status over hype, and privacy and safety by design.</p>
          <p>We welcome collaboration with community organisations, researchers, workers, entrepreneurs, employers and institutions that share an interest in fairer economic participation.</p>
        </div>
      </section>
    </div>
  )
}
