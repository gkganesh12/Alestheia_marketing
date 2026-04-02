import './CTA.css'

export default function CTA() {
  return (
    <section className="cta-section reveal" id="cta">
      <div className="cta-glow"></div>
      <div className="cta-inner" data-scroll-scale>
        <span className="section-label">Ready to Build?</span>
        <h2 className="cta-heading">
          Ready to Transform<br />
          Your <span className="accent">Digital Future</span>?
        </h2>
        <p className="cta-desc">
          One conversation. That&rsquo;s all it takes to see what&rsquo;s possible. No pitch decks, no pressure — just an honest conversation between engineers about what AI can do for your business.
        </p>

        <div className="cta-buttons">
          <a href="mailto:hello@aletheia.ai" className="btn-primary cta-btn-primary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
            Start the Conversation
          </a>
          <a href="#services" className="btn-secondary" onClick={(e) => { e.preventDefault(); document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' }) }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10"/><polyline points="12 16 16 12 12 8"/><line x1="8" y1="12" x2="16" y2="12"/>
            </svg>
            See Our Process
          </a>
        </div>

        <ul className="trust-badges" data-stagger-parent>
          <li className="trust-badge" data-stagger>
            <span className="trust-dot" aria-hidden="true"></span>
            Free consultation
          </li>
          <li className="trust-badge" data-stagger>
            <span className="trust-dot" aria-hidden="true"></span>
            No commitment
          </li>
          <li className="trust-badge" data-stagger>
            <span className="trust-dot" aria-hidden="true"></span>
            24h response
          </li>
        </ul>
      </div>
    </section>
  )
}
