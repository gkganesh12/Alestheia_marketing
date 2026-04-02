import { useState, useCallback } from 'react'
import './Testimonials.css'

const QUOTES = [
  {
    quote: "Aletheia didn't just build our AI pipeline — they changed how we think about data security entirely. Their team embedded with ours, shipped a system processing 2M events per day, and handed us zero incidents in 18 months.",
    name: 'James Chen',
    title: 'CTO',
    company: 'SecureStack',
    initials: 'JC',
  },
  {
    quote: "We needed to ship an AI-powered fraud detection system in 8 weeks. Aletheia delivered on time and also hardened our entire infrastructure. The team augmentation model was completely seamless from day one.",
    name: 'Rachel Moreno',
    title: 'VP Engineering',
    company: 'VoltEdge',
    initials: 'RM',
  },
  {
    quote: "SwarmScope caught a sophisticated lateral movement attack targeting our clients within two hours of deployment. The signal-to-noise ratio is world-class, and the Aletheia team responds within the hour.",
    name: 'David Kapoor',
    title: 'Founder & CEO',
    company: 'NeuralPath',
    initials: 'DK',
  },
]

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const q = QUOTES[active]

  const prev = useCallback(() => setActive((a) => (a - 1 + QUOTES.length) % QUOTES.length), [])
  const next = useCallback(() => setActive((a) => (a + 1) % QUOTES.length), [])

  return (
    <section className="testi section-wrap" id="testimonials">
      <div className="container">

        <div className="testi__layout">

          {/* Left: Heading */}
          <div className="testi__left slide-left">
            <p className="section-eyebrow">Client voices</p>
            <h2 className="section-title">
              Real results<br/>from real teams.
            </h2>
            <p className="section-sub">
              Engineering leaders who bet on us — and what they built.
            </p>

            {/* Navigation */}
            <div className="testi__nav">
              <button className="testi__arrow" onClick={prev} aria-label="Previous testimonial">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M10 12L6 8l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <div className="testi__dots">
                {QUOTES.map((_, i) => (
                  <button
                    key={i}
                    className={`testi__dot${active === i ? ' is-active' : ''}`}
                    onClick={() => setActive(i)}
                    aria-label={`Go to testimonial ${i + 1}`}
                    aria-current={active === i}
                  />
                ))}
              </div>
              <button className="testi__arrow" onClick={next} aria-label="Next testimonial">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Right: Quote */}
          <div className="testi__right reveal" key={active}>
            <span className="testi__mark" aria-hidden="true">"</span>
            <blockquote className="testi__quote">{q.quote}</blockquote>
            <div className="testi__author">
              <div className="testi__avatar" aria-hidden="true">{q.initials}</div>
              <div>
                <div className="testi__name">{q.name}</div>
                <div className="testi__role">{q.title} · {q.company}</div>
              </div>
              <div className="testi__stars" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="var(--amber)" aria-hidden="true">
                    <path d="M7 1l1.7 3.4 3.8.55-2.75 2.68.65 3.77L7 9.7 3.6 11.4l.65-3.77L1.5 4.95l3.8-.55L7 1z"/>
                  </svg>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
