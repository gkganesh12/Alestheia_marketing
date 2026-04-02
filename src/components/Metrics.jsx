import { useRef, useEffect, useState } from 'react'
import './Metrics.css'

function Counter({ to, suffix = '', prefix = '', decimals = 0 }) {
  const [val, setVal] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true
        const dur = 1800
        const start = performance.now()
        const step = (now) => {
          const p = Math.min((now - start) / dur, 1)
          // Ease out cubic
          const ease = 1 - Math.pow(1 - p, 3)
          setVal(+(ease * to).toFixed(decimals))
          if (p < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
      }
    }, { threshold: 0.5 })
    if (el) obs.observe(el)
    return () => obs.disconnect()
  }, [to, decimals])

  return (
    <span ref={ref}>
      {prefix}{val.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}
    </span>
  )
}

const STATS = [
  {
    value: 50, suffix: '+',
    label: 'Enterprise clients',
    sub: 'across 14 countries',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM3 17a7 7 0 0 1 14 0"/>
      </svg>
    ),
  },
  {
    value: 2.3, suffix: 'B+', prefix: '$',
    label: 'Data assets protected',
    sub: 'in customer environments',
    decimals: 1,
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 2l8 4v4c0 4.42-3.36 8.56-8 9.5C5.36 18.56 2 14.42 2 10V6l8-4z"/>
      </svg>
    ),
  },
  {
    value: 99.97, suffix: '%',
    label: 'Uptime across all deployments',
    sub: 'over the last 24 months',
    decimals: 2,
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="18 6 10.5 13.5 7 10 2 15"/>
        <polyline points="14 6 18 6 18 10"/>
      </svg>
    ),
  },
  {
    value: 0, suffix: '',
    label: 'Critical breaches reported',
    sub: 'zero in company history',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="10" cy="10" r="8"/>
        <path d="M10 6v4M10 14h.01"/>
      </svg>
    ),
    highlight: true,
  },
]

export default function Metrics() {
  return (
    <section className="metrics section-wrap" id="metrics">
      <div className="container">
        <div className="metrics__header reveal">
          <p className="section-eyebrow">By the numbers</p>
          <h2 className="section-title">
            Performance<br/>you can measure.
          </h2>
        </div>

        <div className="metrics__grid stagger">
          {STATS.map((s, i) => (
            <div key={i} className={`metrics__card${s.highlight ? ' metrics__card--highlight' : ''}`}>
              <div className="metrics__icon">{s.icon}</div>
              <div className="metrics__value">
                <Counter to={s.value} suffix={s.suffix} prefix={s.prefix || ''} decimals={s.decimals || 0} />
              </div>
              <div className="metrics__label">{s.label}</div>
              <div className="metrics__sub">{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
