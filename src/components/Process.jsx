import './Process.css'

const STEPS = [
  {
    num: '01',
    title: 'Discovery Call',
    body: 'A 30-minute technical call where we understand your goals, constraints, and existing infrastructure. No NDAs, no sales pitch. We prepare a honest assessment.',
    duration: '1–2 days',
  },
  {
    num: '02',
    title: 'Architecture Design',
    body: 'We produce a detailed technical spec: system design, security threat model, technology choices, and timeline. You own this doc regardless of next steps.',
    duration: '3–7 days',
  },
  {
    num: '03',
    title: 'Agile Build',
    body: 'Biweekly sprints with a working demo at the end of each cycle. You have full visibility into the codebase, tests, and deployment pipeline from day one.',
    duration: 'Ongoing',
  },
  {
    num: '04',
    title: 'Security Hardening',
    body: 'Every deployment goes through SAST, DAST, dependency auditing, penetration testing, and a final red-team exercise before keys go to production.',
    duration: '1–2 weeks',
  },
  {
    num: '05',
    title: 'Launch & Continuity',
    body: 'Monitored deployment with zero-downtime rollout. Post-launch we provide 90-day hypercare, SLA-backed uptime, and quarterly security reviews.',
    duration: 'Ongoing',
  },
]

export default function Process() {
  return (
    <section className="process section-wrap" id="process">
      <div className="container">

        <div className="process__layout">

          {/* Left sticky header */}
          <div className="process__left slide-left">
            <p className="section-eyebrow">How we work</p>
            <h2 className="section-title">
              A process built<br/>for trust.
            </h2>
            <p className="section-sub">
              No black boxes. Every phase has a deliverable, a timeline, and a clear owner.
            </p>

            <div className="process__badge">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M8 1.5l1.8 3.7 4.1.6-3 2.9.7 4-3.6-1.9L4.4 12.7l.7-4-3-2.9 4.1-.6L8 1.5z" stroke="var(--accent)" strokeWidth="1.2" fill="none" strokeLinejoin="round"/>
              </svg>
              Average engagement: 6 weeks to first production deployment
            </div>
          </div>

          {/* Right: steps */}
          <div className="process__steps stagger">
            {STEPS.map((s, i) => (
              <div key={s.num} className="process__step">
                <div className="process__step-left">
                  <span className="process__step-num">{s.num}</span>
                  <div className={`process__connector${i === STEPS.length - 1 ? ' process__connector--last' : ''}`} aria-hidden="true" />
                </div>
                <div className="process__step-body">
                  <div className="process__step-header">
                    <h3 className="process__step-title">{s.title}</h3>
                    <span className="process__step-dur">{s.duration}</span>
                  </div>
                  <p className="process__step-text">{s.body}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
