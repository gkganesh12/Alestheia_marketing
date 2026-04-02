import './Services.css'

const steps = [
  {
    num: '01',
    title: 'We Listen Before We Build',
    desc: 'Every great system starts with a deep understanding of your world. We immerse ourselves in your business, your users, your pain points — because the best solutions come from asking the right questions first.',
    tags: ['Discovery', 'Audit', 'Strategy', 'Research'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
      </svg>
    ),
    visual: 'discovery',
  },
  {
    num: '02',
    title: 'We Blueprint the Intelligence',
    desc: 'Our architects design AI systems the way great cities are planned — scalable, secure, and built to last. Every model, every pipeline, every data flow is crafted with intention. Security isn\'t a layer we add — it\'s the foundation.',
    tags: ['Architecture', 'AI Models', 'Data Pipeline', 'Security'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
      </svg>
    ),
    visual: 'architecture',
  },
  {
    num: '03',
    title: 'We Ship With Precision',
    desc: 'This is where vision becomes reality. Production-grade code, automated testing, zero-downtime deployments. We don\'t just write software — we engineer systems that teams can trust with their most critical workflows.',
    tags: ['Development', 'CI/CD', 'Testing', 'Deployment'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
    visual: 'terminal',
  },
  {
    num: '04',
    title: 'We Stand Guard & Scale',
    desc: 'Launch day isn\'t the finish line — it\'s the starting gun. We continuously monitor, defend, and scale your systems. As your ambitions grow, so does the infrastructure. You focus on the mission, we protect the fortress.',
    tags: ['Monitoring', 'Scaling', 'Security Ops', 'Team Augmentation'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    visual: 'shield',
  },
]

function DiscoveryVisual() {
  const items = ['Business Model', 'User Pain Points', 'Tech Landscape', 'Growth Goals']
  return (
    <div className="visual-card visual-discovery">
      <div className="discovery-radar">
        <div className="radar-ring ring-1"></div>
        <div className="radar-ring ring-2"></div>
        <div className="radar-ring ring-3"></div>
        <div className="radar-center"></div>
      </div>
      <div className="discovery-items">
        {items.map((item, i) => (
          <div className="discovery-item" key={item} data-stagger style={{ '--i': i }}>
            <span className="discovery-dot"></span>
            <span className="discovery-label">{item}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function ArchitectureVisual() {
  const layers = [
    { name: 'Data Layer', color: 'var(--primary)' },
    { name: 'AI / ML Models', color: 'var(--secondary)' },
    { name: 'API Gateway', color: 'var(--primary)' },
    { name: 'Security Mesh', color: 'var(--warning)' },
  ]
  return (
    <div className="visual-card visual-architecture">
      <div className="arch-stack">
        {layers.map((layer, i) => (
          <div className="arch-layer" key={layer.name} data-stagger style={{ '--layer-color': layer.color, '--i': i }}>
            <span className="arch-bar"></span>
            <span className="arch-name">{layer.name}</span>
          </div>
        ))}
      </div>
      <div className="arch-connectors">
        <div className="arch-connector"></div>
        <div className="arch-connector"></div>
        <div className="arch-connector"></div>
      </div>
    </div>
  )
}

function TerminalVisual() {
  return (
    <div className="visual-card visual-terminal">
      <div className="terminal">
        <div className="terminal-header">
          <div className="terminal-dot red"></div>
          <div className="terminal-dot yellow"></div>
          <div className="terminal-dot green"></div>
          <span className="terminal-title">deploy.sh</span>
        </div>
        <div className="terminal-body">
          <div className="terminal-line" data-stagger><span className="prefix">$</span> <span className="cmd">npm run build</span></div>
          <div className="terminal-line" data-stagger><span className="prefix">&rarr;</span> Compiling production bundle...</div>
          <div className="terminal-line" data-stagger><span className="prefix">&rarr;</span> Running security audit...</div>
          <div className="terminal-line" data-stagger><span className="prefix">&rarr;</span> <span className="success">&#10003; All 847 tests passed</span></div>
          <div className="terminal-line" data-stagger><span className="prefix">$</span> <span className="cmd">deploy --prod --zero-downtime</span></div>
          <div className="terminal-line" data-stagger><span className="prefix">&rarr;</span> <span className="success">&#10003; Live in production</span></div>
        </div>
      </div>
    </div>
  )
}

function ShieldVisual() {
  const metrics = [
    { label: 'Uptime', value: '99.99%', bar: 99 },
    { label: 'Threats Blocked', value: '12.4K', bar: 85 },
    { label: 'Response Time', value: '< 50ms', bar: 95 },
    { label: 'Coverage', value: '100%', bar: 100 },
  ]
  return (
    <div className="visual-card visual-shield">
      <div className="shield-header">
        <div className="shield-status-dot"></div>
        <span className="shield-status-text">All Systems Operational</span>
      </div>
      <div className="shield-metrics">
        {metrics.map((m) => (
          <div className="shield-metric" key={m.label} data-stagger>
            <div className="shield-metric-top">
              <span className="shield-metric-label">{m.label}</span>
              <span className="shield-metric-value">{m.value}</span>
            </div>
            <div className="shield-bar">
              <div className="shield-bar-fill" style={{ '--bar-width': `${m.bar}%` }}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="services-header reveal">
        <span className="section-label">Our Services</span>
        <h2 className="section-heading">From Your <span className="accent">Vision</span> to a Living System</h2>
        <p className="section-desc">
          Every project follows a story arc — four chapters that take you from &ldquo;what if&rdquo; to &ldquo;it&rsquo;s live.&rdquo;
        </p>
      </div>

      <div className="journey-timeline">
        {/* Vertical connecting line */}
        <div className="timeline-line" aria-hidden="true"></div>

        {steps.map((step, idx) => (
          <div className="journey-step reveal" key={step.num}>
            {/* Timeline node */}
            <div className="timeline-node" aria-hidden="true">
              <div className="timeline-node-icon">{step.icon}</div>
              <div className="timeline-node-pulse"></div>
            </div>

            <div className={`journey-step-inner ${idx % 2 === 0 ? 'step-left' : 'step-right'}`}>
              <div className="step-content" data-slide={idx % 2 === 0 ? 'left' : 'right'}>
                <div className="step-number">{step.num}</div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.desc}</p>
                <div className="step-tags" data-stagger-parent>
                  {step.tags.map((tag) => (
                    <span className="step-tag" key={tag} data-stagger>{tag}</span>
                  ))}
                </div>
              </div>
              <div className="step-visual" data-slide={idx % 2 === 0 ? 'right' : 'left'} data-stagger-parent>
                {step.visual === 'discovery' && <DiscoveryVisual />}
                {step.visual === 'architecture' && <ArchitectureVisual />}
                {step.visual === 'terminal' && <TerminalVisual />}
                {step.visual === 'shield' && <ShieldVisual />}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
