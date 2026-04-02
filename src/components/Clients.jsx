import AnimatedCounter from './AnimatedCounter'
import './Clients.css'

const companies = [
  { name: 'NeuralCore', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="3"/><path d="M12 1v4m0 14v4M4.22 4.22l2.83 2.83m9.9 9.9l2.83 2.83M1 12h4m14 0h4M4.22 19.78l2.83-2.83m9.9-9.9l2.83-2.83"/></svg> },
  { name: 'QuantumEdge', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg> },
  { name: 'CyberVault', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> },
  { name: 'DataPulse', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg> },
  { name: 'SentinelAI', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4m0-4h.01"/></svg> },
  { name: 'Nexus Labs', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 006 0v-1a10 10 0 10-3.92 7.94"/></svg> },
  { name: 'VoltEdge', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg> },
  { name: 'CloudForge', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z"/></svg> },
]

const stats = [
  { value: '100', suffix: '+', label: 'Projects Delivered' },
  { value: '5', suffix: 'M+', label: 'Endpoints Secured' },
  { value: '99', suffix: '%', label: 'Client Satisfaction' },
]

export default function Clients() {
  const doubled = [...companies, ...companies]

  return (
    <section className="clients reveal" id="clients">
      <div className="clients-header">
        <span className="section-label">Our Clients</span>
        <p className="clients-heading" data-parallax="0.05">
          They had a vision. We made it real.
        </p>
        <p className="clients-subtext">
          From seed-stage startups to enterprise giants — these teams trusted us with their most ambitious bets.
        </p>
      </div>

      <div className="marquee-wrapper" role="region" aria-label="Client companies">
        <div className="marquee-track">
          {doubled.map((company, i) => (
            <div className="marquee-item" key={i} aria-hidden={i >= companies.length}>
              <span aria-hidden="true">{company.icon}</span>
              {company.name}
            </div>
          ))}
        </div>
      </div>

      <div className="marquee-wrapper marquee-reverse" role="region" aria-label="Client companies row 2">
        <div className="marquee-track marquee-track-reverse">
          {[...doubled].reverse().map((company, i) => (
            <div className="marquee-item" key={`r-${i}`} aria-hidden={i >= companies.length}>
              <span aria-hidden="true">{company.icon}</span>
              {company.name}
            </div>
          ))}
        </div>
      </div>

      <div className="client-stats" data-stagger-parent>
        {stats.map((stat, i) => (
          <div className="client-stat" key={stat.label} data-stagger style={{ transitionDelay: `${i * 0.15}s` }}>
            <div className="client-stat-value"><AnimatedCounter value={stat.value} suffix={stat.suffix} /></div>
            <div className="client-stat-label">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
