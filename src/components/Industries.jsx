import './Industries.css'

const industries = [
  {
    title: 'Healthcare',
    desc: 'HIPAA-compliant AI that saves lives — diagnostics, patient data analysis, and clinical decision support built for the highest stakes.',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>,
  },
  {
    title: 'Finance',
    desc: 'Where milliseconds and compliance both matter. Fraud detection, risk modeling, and trading algorithms that regulators actually trust.',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>,
  },
  {
    title: 'Defense & Gov',
    desc: 'Classified-grade AI for intelligence analysis, cyber operations, and critical infrastructure. Built for environments where failure is not an option.',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  },
  {
    title: 'Legal',
    desc: 'AI that reads contracts at machine speed. Discovery automation, legal research, and compliance monitoring for firms that can\'t afford to miss a clause.',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
  },
  {
    title: 'Supply Chain',
    desc: 'Predict the unpredictable. Demand forecasting, logistics optimization, and vendor risk assessment that keeps your supply chain ahead of disruption.',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>,
  },
  {
    title: 'Education',
    desc: 'Personalized learning at scale. Adaptive tutoring systems, automated grading, content generation, and student analytics that actually improve outcomes.',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/></svg>,
  },
  {
    title: 'Real Estate',
    desc: 'AI-powered property valuation, market forecasting, lead scoring, and document automation for brokerages and proptech companies moving fast.',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  },
  {
    title: 'E-Commerce',
    desc: 'Recommendation engines, dynamic pricing, fraud prevention, and customer intelligence that turn browsers into buyers and one-time buyers into loyalists.',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></svg>,
  },
]

export default function Industries() {
  return (
    <section className="industries reveal" id="industries">

      <div className="industries-header">
        <span className="section-label">Industries</span>
        <h2 className="section-heading">
          We Speak Your <span className="accent">Industry&rsquo;s</span> Language
        </h2>
        <p className="section-desc">
          We don&rsquo;t do generic AI. Every system is built for the specific rules, risks, and realities of your world.
        </p>
      </div>

      <div className="industries-grid" data-stagger-parent>
        {industries.map((ind) => (
          <div className="industry-card" key={ind.title} data-stagger>
            <div className="industry-icon" aria-hidden="true">{ind.icon}</div>
            <h3 className="industry-title">{ind.title}</h3>
            <p className="industry-desc">{ind.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
