import { useState } from 'react'
import './Products.css'

const PRODUCTS = [
  {
    id: 'inscrape',
    name: 'Inscrape',
    tagline: 'Intelligent Web Extraction',
    desc: 'Turn any website into structured data with AI-powered extraction that adapts to DOM changes, handles JavaScript rendering, and delivers clean JSON — no more brittle CSS selectors.',
    features: [
      'Auto-adapts to site structure changes',
      'JavaScript-rendered page support',
      'Anti-bot fingerprint rotation',
      'Clean JSON / CSV / Webhook output',
      '99.7% uptime SLA',
    ],
    accent: '#7c6cff',
    accentDim: 'rgba(124, 108, 255, 0.1)',
    vizType: 'inscrape',
    label: 'Data Intelligence',
  },
  {
    id: 'nirvana',
    name: 'Nirvana',
    tagline: 'Autonomous Security Monitoring',
    desc: 'AI-driven threat detection that learns your normal behavior and flags anomalies in real time — SIEM replacement with 10× less noise and fully actionable alerts.',
    features: [
      'Behavioral baseline auto-learning',
      'Real-time anomaly detection < 3min MTTA',
      'SOC 2 & ISO 27001 compliant',
      'Zero-config Slack / PagerDuty integration',
      'Full audit log with SIEM export',
    ],
    accent: '#00d4ff',
    accentDim: 'rgba(0, 212, 255, 0.1)',
    vizType: 'nirvana',
    label: 'Security',
  },
  {
    id: 'swarmscope',
    name: 'SwarmScope',
    tagline: 'Multi-Agent Observability',
    desc: 'Observe, debug, and optimize multi-agent AI systems in production. Trace every decision, visualize agent communication graphs, and catch regressions before users do.',
    features: [
      'Full decision-tree trace logging',
      'Agent communication graph visualizer',
      'Token cost attribution per task',
      'A/B test agent configurations safely',
      'OpenTelemetry & LangSmith compatible',
    ],
    accent: '#ffb830',
    accentDim: 'rgba(255, 184, 48, 0.1)',
    vizType: 'swarmscope',
    label: 'Observability',
  },
]

/* ── Product Visualizations ── */
function InscrapeViz({ accent }) {
  return (
    <div className="pviz pviz--inscrape">
      <div className="pviz__title">
        <span className="pviz__dot" style={{ background: '#ff5f56' }} />
        <span className="pviz__dot" style={{ background: '#ffbd2e' }} />
        <span className="pviz__dot" style={{ background: '#27c93f' }} />
        <span className="pviz__filename">output.json</span>
      </div>
      <div className="pviz__body">
        {[
          { k: 'title', v: '"Q4 Revenue Report"', t: 'str' },
          { k: 'date', v: '"2026-03-15"', t: 'str' },
          { k: 'amount', v: '2847500', t: 'num' },
          { k: 'currency', v: '"USD"', t: 'str' },
          { k: 'verified', v: 'true', t: 'bool' },
          { k: 'source', v: '"bloomberg.com/…"', t: 'str' },
        ].map((r, i) => (
          <div key={i} className="pviz__row">
            <span className="pviz__key">"{r.k}":</span>
            <span className={`pviz__val pviz__val--${r.t}`}>{r.v}</span>
          </div>
        ))}
      </div>
      <div className="pviz__footer">
        <span style={{ color: accent }}>✓</span> Extracted in 340ms
      </div>
    </div>
  )
}

function NirvanaViz({ accent }) {
  const bars = [40, 25, 60, 30, 80, 20, 55, 35, 92, 15, 45, 70]
  return (
    <div className="pviz pviz--nirvana">
      <div className="pviz__chart-label">Traffic / Anomaly Score</div>
      <div className="pviz__chart">
        {bars.map((h, i) => (
          <div
            key={i}
            className={`pviz__bar${h === 92 ? ' pviz__bar--spike' : ''}`}
            style={{ '--h': h + '%', '--accent': accent }}
          />
        ))}
      </div>
      <div className="pviz__alert-box">
        <span className="pviz__alert-dot" style={{ background: accent }} />
        <div>
          <strong>Anomaly detected</strong>
          <span>Port scan from 103.45.67.89 · 12:34:07 UTC</span>
        </div>
      </div>
    </div>
  )
}

function SwarmScopeViz({ accent }) {
  return (
    <div className="pviz pviz--swarm">
      <svg className="pviz__graph" viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Edges */}
        <line x1="100" y1="36" x2="44" y2="84" stroke={accent} strokeWidth="0.8" strokeOpacity="0.4"/>
        <line x1="100" y1="36" x2="156" y2="84" stroke={accent} strokeWidth="0.8" strokeOpacity="0.4"/>
        <line x1="44" y1="96" x2="100" y2="132" stroke={accent} strokeWidth="0.8" strokeOpacity="0.3"/>
        <line x1="156" y1="96" x2="100" y2="132" stroke={accent} strokeWidth="0.8" strokeOpacity="0.3"/>
        {/* Nodes */}
        {[
          { cx: 100, cy: 30, label: 'Planner', main: true },
          { cx: 40,  cy: 90, label: 'Researcher' },
          { cx: 160, cy: 90, label: 'Writer' },
          { cx: 100, cy: 138, label: 'Critic' },
        ].map((n) => (
          <g key={n.label}>
            <circle
              cx={n.cx} cy={n.cy} r={n.main ? 14 : 11}
              fill="var(--bg-card)"
              stroke={n.main ? accent : 'rgba(255,255,255,0.1)'}
              strokeWidth={n.main ? 1.5 : 1}
            />
            <text x={n.cx} y={n.cy + 4} textAnchor="middle" fill={n.main ? accent : 'rgba(255,255,255,0.5)'} fontSize="6" fontFamily="DM Mono, monospace">
              {n.label}
            </text>
          </g>
        ))}
      </svg>
      <div className="pviz__trace">
        <div className="pviz__trace-row"><span>Hops</span><strong>3</strong></div>
        <div className="pviz__trace-row"><span>Duration</span><strong>2.4s</strong></div>
        <div className="pviz__trace-row"><span>Cost</span><strong>$0.0041</strong></div>
      </div>
    </div>
  )
}

const VIZMAP = { inscrape: InscrapeViz, nirvana: NirvanaViz, swarmscope: SwarmScopeViz }

export default function Products() {
  const [active, setActive] = useState(0)
  const p = PRODUCTS[active]
  const Viz = VIZMAP[p.vizType]

  return (
    <section className="products section-wrap" id="products">
      <div className="container">

        <div className="products__header reveal">
          <p className="section-eyebrow">Our Products</p>
          <h2 className="section-title">
            Built from our own<br />operations.
          </h2>
          <p className="section-sub">
            Three tools born from real engagements. We used them internally before offering them to clients.
          </p>
        </div>

        <div className="products__shell reveal">

          {/* Tab rail */}
          <div className="products__tabs" role="tablist">
            {PRODUCTS.map((prod, i) => (
              <button
                key={prod.id}
                role="tab"
                aria-selected={active === i}
                className={`products__tab${active === i ? ' is-active' : ''}`}
                onClick={() => setActive(i)}
                style={{ '--tab-c': prod.accent }}
              >
                <span className="products__tab-num">0{i + 1}</span>
                <span className="products__tab-name">{prod.name}</span>
                <span className="products__tab-label">{prod.label}</span>
              </button>
            ))}
          </div>

          {/* Panel */}
          <div className="products__panel" key={p.id} style={{ '--prod-c': p.accent, '--prod-dim': p.accentDim }}>

            {/* Info */}
            <div className="products__info">
              <span className="label" style={{ color: p.accent, borderColor: p.accent + '35', background: p.accentDim }}>
                {p.label}
              </span>
              <h3 className="products__name">{p.name}</h3>
              <p className="products__tagline">{p.tagline}</p>
              <p className="products__desc">{p.desc}</p>

              <ul className="products__features">
                {p.features.map((f) => (
                  <li key={f}>
                    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
                      <path d="M2.5 7.5l3.5 3.5 6.5-7" stroke="var(--prod-c)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              <button
                className="btn products__cta"
                style={{ color: p.accent, borderColor: p.accent + '40', background: p.accentDim }}
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Request a demo
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>

            {/* Visualization */}
            <div className="products__viz">
              <Viz accent={p.accent} />
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
