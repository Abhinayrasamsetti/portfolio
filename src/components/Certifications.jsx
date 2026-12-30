export const CERTS = [
  {
    title: 'Google Cloud Associate Cloud Engineer',
    org: 'Google',
    desc: 'Validates expertise in designing and managing scalable cloud solutions on GCP.',
  },
  {
    title: 'ITOPS Automation Engineer',
    org: 'LTIMindtree',
    desc: 'Covers Git, product lifecycle management, Docker, Kubernetes, PostgreSQL, and OpenSearch.',
  },
  {
    title: 'Certified Cloud — IT Infrastructure & Cybersecurity Services Professional',
    org: 'LTIMindtree',
    desc: 'Recognizes proficiency in cloud infrastructure architecture and cybersecurity services.',
  },
  {
    title: 'Generative AI Certification',
    org: 'LTIMindtree',
    desc: 'Demonstrates working knowledge of GenAI concepts and practical enterprise applications.',
  },
  {
    title: 'Claude 101 Completion Certification',
    org: 'Anthropic',
    desc: 'Completed foundational training on practical AI concepts and responsible application.',
  },
]

const ACCOMPLISHMENTS = [
  { title: '60%+ Manual Effort Reduction', desc: 'Contributed to AI-assisted operational intelligence and workflow automation that reduced manual engineering effort.' },
  { title: '900+ ServiceNow Users', desc: 'Own platform configuration, enhancements, integrations, and support for a large internal ServiceNow instance.' },
  { title: '99.9% SLA Across 950+ Servers', desc: 'Maintained SLA for hybrid infrastructure that supports approximately 2,000 users.' },
  { title: 'Multiple Spotlight Awards', desc: 'Recognized for technical ownership, architecture quality, and successful implementation delivery.' },
  { title: 'Multiple Customer Appreciations', desc: 'Recognized by customer stakeholders for technical ownership and delivery outcomes.' },
  { title: '100-Day LinkedIn Networking Series', desc: 'Published a 100-day series building professional network and technical brand visibility.' },
]

export default function Certifications() {
  return (
    <section id="certifications">
      <div className="wrap">
        <div className="eyebrow">04 / CREDENTIALS</div>
        <h2 className="section-title">Continuous learning.</h2>

        <div className="card-grid" style={{ marginBottom: 64 }}>
          {CERTS.map((c) => (
            <div className="card" key={c.title}>
              <span className="card-icon">CREDENTIAL</span>
              <h3 className="card-title">{c.title}</h3>
              <div className="card-org">{c.org}</div>
              <p className="card-desc">{c.desc}</p>
            </div>
          ))}
        </div>

        <div className="eyebrow">key accomplishments</div>
        <div className="card-grid">
          {ACCOMPLISHMENTS.map((a) => (
            <div className="card" key={a.title}>
              <span className="card-icon">RECOGNITION</span>
              <h3 className="card-title">{a.title}</h3>
              <p className="card-desc">{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
