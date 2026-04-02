import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import CTA from '../components/CTA'
import BackToTop from '../components/BackToTop'
import useScrollAnimations from '../hooks/useScrollAnimations'
import './ServicesPage.css'

const services = [
  {
    title: 'AI Engineering',
    desc: 'We design and deploy production-grade AI systems — from custom LLM pipelines and computer vision models to intelligent automation that transforms how your business operates. Every model is built for accuracy, speed, and scale.',
    tags: ['Custom LLMs', 'Computer Vision', 'NLP Pipelines', 'ML Ops', 'Data Engineering'],
    visual: 'ai',
  },
  {
    title: 'Cybersecurity & Threat Detection',
    desc: 'Our security-first approach embeds protection at every layer. From real-time threat monitoring and penetration testing to compliance audits and incident response — we keep your systems defended against evolving attack vectors.',
    tags: ['Threat Monitoring', 'Penetration Testing', 'SOC Operations', 'Compliance', 'Incident Response'],
    visual: 'security',
  },
  {
    title: 'SaaS Product Development',
    desc: 'We build full-stack SaaS products from zero to launch. Our battle-tested approach covers architecture, UI/UX, backend infrastructure, payment integration, and everything in between — engineered for rapid iteration and scale.',
    tags: ['Full-Stack Development', 'System Architecture', 'API Design', 'Payment Integration', 'CI/CD'],
    visual: 'saas',
  },
  {
    title: 'DevSecOps & Cloud',
    desc: 'We architect resilient cloud infrastructure with security woven into every pipeline. From Kubernetes orchestration and infrastructure-as-code to automated security scanning — your deployments are fast, safe, and reproducible.',
    tags: ['AWS / GCP / Azure', 'Kubernetes', 'Infrastructure as Code', 'Container Security', 'Monitoring'],
    visual: 'cloud',
  },
  {
    title: 'Team Augmentation',
    desc: 'Embed our senior engineers, security analysts, and AI specialists directly into your team. They work with your stack, your tools, and your processes — fully integrated, instantly productive, and ready to scale with your ambitions.',
    tags: ['AI Engineers', 'Security Analysts', 'Full-Stack Devs', 'DevOps Engineers', 'Flexible Scaling'],
    visual: 'team',
  },
  {
    title: 'Consulting & Strategy',
    desc: 'Before we write a single line of code, we help you chart the right course. Our strategic consulting covers AI readiness assessments, security audits, technology roadmaps, and digital transformation planning.',
    tags: ['AI Readiness', 'Security Audit', 'Tech Roadmap', 'Digital Transformation', 'Architecture Review'],
    visual: 'consulting',
  },
]

function ServiceVisual({ type }) {
  switch (type) {
    case 'ai':
      return (
        <div className="sp-visual sp-visual-ai">
          <div className="sp-visual-grid">
            <div className="sp-node sp-node-center">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2a4 4 0 014 4v1a1 1 0 001 1h1a4 4 0 010 8h-1a1 1 0 00-1 1v1a4 4 0 01-8 0v-1a1 1 0 00-1-1H6a4 4 0 010-8h1a1 1 0 001-1V6a4 4 0 014-4z"/></svg>
            </div>
            <div className="sp-orbit-ring sp-orbit-1"></div>
            <div className="sp-orbit-ring sp-orbit-2"></div>
            <div className="sp-data-point" style={{ '--angle': '0deg', '--dist': '80px' }}>LLM</div>
            <div className="sp-data-point" style={{ '--angle': '72deg', '--dist': '80px' }}>CV</div>
            <div className="sp-data-point" style={{ '--angle': '144deg', '--dist': '80px' }}>NLP</div>
            <div className="sp-data-point" style={{ '--angle': '216deg', '--dist': '80px' }}>ML</div>
            <div className="sp-data-point" style={{ '--angle': '288deg', '--dist': '80px' }}>Data</div>
          </div>
        </div>
      )
    case 'security':
      return (
        <div className="sp-visual sp-visual-security">
          <div className="sp-shield-container">
            <div className="sp-shield">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>
            </div>
            <div className="sp-scan-line"></div>
            <div className="sp-threat-indicator sp-threat-1">BLOCKED</div>
            <div className="sp-threat-indicator sp-threat-2">SECURE</div>
            <div className="sp-threat-indicator sp-threat-3">PATCHED</div>
          </div>
        </div>
      )
    case 'saas':
      return (
        <div className="sp-visual sp-visual-saas">
          <div className="sp-browser-frame">
            <div className="sp-browser-dots">
              <span></span><span></span><span></span>
            </div>
            <div className="sp-browser-content">
              <div className="sp-ui-sidebar"></div>
              <div className="sp-ui-main">
                <div className="sp-ui-bar" style={{ width: '85%' }}></div>
                <div className="sp-ui-bar" style={{ width: '60%' }}></div>
                <div className="sp-ui-bar" style={{ width: '70%' }}></div>
                <div className="sp-ui-cards">
                  <div className="sp-ui-card"></div>
                  <div className="sp-ui-card"></div>
                  <div className="sp-ui-card"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    case 'cloud':
      return (
        <div className="sp-visual sp-visual-cloud">
          <div className="sp-infra-stack">
            <div className="sp-infra-layer" style={{ '--layer-color': 'var(--primary)' }}>
              <span className="sp-infra-dot"></span> Monitoring
            </div>
            <div className="sp-infra-layer" style={{ '--layer-color': 'var(--secondary)' }}>
              <span className="sp-infra-dot"></span> Kubernetes
            </div>
            <div className="sp-infra-layer" style={{ '--layer-color': '#22c55e' }}>
              <span className="sp-infra-dot"></span> CI/CD Pipeline
            </div>
            <div className="sp-infra-layer" style={{ '--layer-color': '#f59e0b' }}>
              <span className="sp-infra-dot"></span> Infrastructure
            </div>
          </div>
        </div>
      )
    case 'team':
      return (
        <div className="sp-visual sp-visual-team">
          <div className="sp-team-grid">
            {['GK', 'SR', 'AP', 'MJ', 'LT', 'RD'].map((initials, i) => (
              <div className="sp-team-avatar" key={i} style={{ animationDelay: `${i * 0.15}s` }}>
                <span>{initials}</span>
              </div>
            ))}
          </div>
          <div className="sp-team-pulse"></div>
        </div>
      )
    case 'consulting':
      return (
        <div className="sp-visual sp-visual-consulting">
          <div className="sp-chart-container">
            <div className="sp-chart-bar" style={{ '--height': '40%', '--delay': '0s' }}></div>
            <div className="sp-chart-bar" style={{ '--height': '65%', '--delay': '0.1s' }}></div>
            <div className="sp-chart-bar" style={{ '--height': '50%', '--delay': '0.2s' }}></div>
            <div className="sp-chart-bar" style={{ '--height': '80%', '--delay': '0.3s' }}></div>
            <div className="sp-chart-bar" style={{ '--height': '95%', '--delay': '0.4s' }}></div>
          </div>
          <div className="sp-trend-line"></div>
        </div>
      )
    default:
      return null
  }
}

export default function ServicesPage() {
  const { showBackToTop } = useScrollAnimations()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <main className="services-page">
        {/* Hero Section */}
        <section className="sp-hero">
          <div className="sp-hero-glow"></div>
          <div className="sp-hero-inner reveal">
            <span className="section-label">Our Services</span>
            <h1 className="sp-hero-title">Services</h1>
            <p className="sp-hero-subtitle">
              A proven, battle-tested approach that combines deep AI expertise with enterprise-grade cybersecurity — engineered to accelerate your business.
            </p>
            <a href="mailto:hello@aletheia.ai" className="btn-primary sp-hero-cta">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              Get in Touch
            </a>
          </div>
        </section>

        {/* Services List */}
        <section className="sp-services-list">
          <div className="sp-services-header reveal">
            <span className="section-label">What We Do</span>
            <h2 className="section-heading">Services and solutions we offer</h2>
          </div>

          <div className="sp-cards-container">
            {services.map((service, i) => (
              <div className="sp-card reveal" key={service.title}>
                <div className="sp-card-content">
                  <h3 className="sp-card-title">{service.title}</h3>
                  <p className="sp-card-desc">{service.desc}</p>
                  <div className="sp-card-tags">
                    {service.tags.map((tag) => (
                      <span className="sp-card-tag" key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="sp-card-visual">
                  <ServiceVisual type={service.visual} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <CTA />
      </main>
      <BackToTop visible={showBackToTop} />
    </>
  )
}
