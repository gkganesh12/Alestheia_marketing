import './Capabilities.css'

const CAPS = [
  {
    id: 'ai-eng',
    num: '01',
    title: 'AI Engineering',
    desc: 'Custom ML pipelines, LLM fine-tuning, RAG systems, and multi-agent architectures built for production. We go from zero to deployed.',
    tags: ['PyTorch', 'LangChain', 'OpenAI', 'Vector DBs'],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3"/>
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>
        <path d="M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>
      </svg>
    ),
    size: 'large',
  },
  {
    id: 'cyber',
    num: '02',
    title: 'Cybersecurity',
    desc: 'Threat modeling, penetration testing, SAST/DAST, and zero-trust architecture implementation.',
    tags: ['Pentest', 'OWASP', 'SOC 2'],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    size: 'normal',
  },
  {
    id: 'saas',
    num: '03',
    title: 'SaaS Development',
    desc: 'Full-stack SaaS products from concept to launch — auth, billing, dashboards, and multi-tenancy.',
    tags: ['React', 'Node.js', 'Stripe', 'PostgreSQL'],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2"/>
        <path d="M8 21h8M12 17v4"/>
      </svg>
    ),
    size: 'normal',
  },
  {
    id: 'devsecops',
    num: '04',
    title: 'DevSecOps',
    desc: 'CI/CD pipelines with security gates baked in. Infrastructure as code, container hardening, automated compliance checks.',
    tags: ['GitHub Actions', 'Terraform', 'K8s', 'Docker'],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
    size: 'wide',
  },
  {
    id: 'team',
    num: '05',
    title: 'Team Augmentation',
    desc: 'Senior AI and security engineers embedded in your team — sprint-ready from day one.',
    tags: ['Staff Aug', 'On-demand'],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    size: 'normal',
  },
  {
    id: 'consult',
    num: '06',
    title: 'Strategic Consulting',
    desc: 'AI readiness assessments, security audits, and technology roadmaps for CTOs and engineering leaders.',
    tags: ['Roadmapping', 'Audits', 'Advisory'],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
    size: 'normal',
  },
]

export default function Capabilities() {
  return (
    <section className="caps section-wrap" id="capabilities">
      <div className="container">

        <div className="caps__header reveal">
          <p className="section-eyebrow">Capabilities</p>
          <h2 className="section-title caps__title">
            Six disciplines.<br/>One team.
          </h2>
          <p className="section-sub">
            From model training to threat response — we cover the full stack of modern AI and security work.
          </p>
        </div>

        {/* Bento grid */}
        <div className="caps__grid">
          {CAPS.map((cap) => (
            <div key={cap.id} className={`caps__card caps__card--${cap.size} reveal`}>
              <div className="caps__card-header">
                <span className="caps__num">{cap.num}</span>
                <span className="caps__icon">{cap.icon}</span>
              </div>
              <h3 className="caps__card-title">{cap.title}</h3>
              <p className="caps__card-desc">{cap.desc}</p>
              <div className="caps__tags">
                {cap.tags.map((t) => (
                  <span key={t} className="caps__tag">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
