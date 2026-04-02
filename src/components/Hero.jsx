import { useState, useEffect, useRef } from 'react'
import './Hero.css'

/* ── Scramble text hook ─────────────────────────────── */
const CHARS = '!@#$%^&*(){}[]<>/\\ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'

function useScramble(text, delay = 0, duration = 1400) {
  const [display, setDisplay] = useState('')
  const [ready] = useState(true)
  const rafRef = useRef(null)

  useEffect(() => {
    const t = setTimeout(() => {
      let start = null
      const step = (ts) => {
        if (!start) start = ts
        const p = Math.min((ts - start) / duration, 1)
        const result = text
          .split('')
          .map((ch, i) => {
            if (ch === ' ') return ' '
            // Each character resolves left-to-right
            const charP = (p - (i / text.length) * 0.45) * 2
            if (charP >= 1) return ch
            return CHARS[Math.floor(Math.random() * CHARS.length)]
          })
          .join('')
        setDisplay(result)
        if (p < 1) rafRef.current = requestAnimationFrame(step)
        else setDisplay(text)
      }
      rafRef.current = requestAnimationFrame(step)
    }, delay)
    return () => { clearTimeout(t); cancelAnimationFrame(rafRef.current) }
  }, [text, delay, duration])

  return { display: display || text, ready }
}

/* ── Terminal lines data ───────────────────────────── */
const TERMINAL_LINES = [
  { type: 'cmd',     text: '$ aletheia init --project=healthcare-ai' },
  { type: 'info',    text: '  Loading config...' },
  { type: 'success', text: '✓ Environment ready' },
  { type: 'cmd',     text: '$ train --model=transformer --epochs=50' },
  { type: 'log',     text: '  Epoch 12/50 — loss: 0.0341  acc: 97.2%' },
  { type: 'log',     text: '  Epoch 50/50 — loss: 0.0062  acc: 99.4%' },
  { type: 'success', text: '✓ Model trained. Saving checkpoint...' },
  { type: 'cmd',     text: '$ security-scan --full --target=prod' },
  { type: 'warn',    text: '  Scanning 1,204 endpoints...' },
  { type: 'success', text: '✓ 0 critical  0 high  2 info' },
  { type: 'cmd',     text: '$ deploy --env=production --hardened' },
  { type: 'log',     text: '  Building container image...' },
  { type: 'log',     text: '  Running SAST + DAST checks...' },
  { type: 'success', text: '✓ Deployed. Live at api.client.io' },
]

/* ── Hero Component ────────────────────────────────── */
export default function Hero() {
  const [loaded, setLoaded] = useState(false)
  const [terminalLines, setTerminalLines] = useState([])
  const termRef = useRef(null)

  const line1 = useScramble('Intelligence', 600, 1200)
  const line2 = useScramble('Built In.', 1000, 1000)

  useEffect(() => {
    requestAnimationFrame(() => setLoaded(true))
  }, [])

  // Animate terminal lines appearing one by one
  useEffect(() => {
    if (!loaded) return
    let i = 0
    let timeoutId = null

    const show = () => {
      // Safety check to prevent pushing undefined
      if (i >= TERMINAL_LINES.length) return

      setTerminalLines((prev) => [...prev, TERMINAL_LINES[i]])
      i++

      if (i < TERMINAL_LINES.length) {
        const delay = TERMINAL_LINES[i - 1].type === 'cmd' ? 600 : 180
        timeoutId = setTimeout(show, delay)
      } else {
        // Loop: restart after pause
        timeoutId = setTimeout(() => {
          i = 0
          setTerminalLines([])
          show()
        }, 3500)
      }
    }

    timeoutId = setTimeout(show, 1800)

    return () => {
      if (timeoutId) clearTimeout(timeoutId)
    }
  }, [loaded])

  // Auto-scroll terminal
  useEffect(() => {
    if (termRef.current) termRef.current.scrollTop = termRef.current.scrollHeight
  }, [terminalLines])

  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero" id="hero">
      {/* Ambient glows */}
      <div className="hero__glow hero__glow--1" aria-hidden="true" />
      <div className="hero__glow hero__glow--2" aria-hidden="true" />
      {/* Dot grid */}
      <div className="hero__grid-bg" aria-hidden="true" />

      <div className={`hero__inner container${loaded ? ' is-loaded' : ''}`}>

        {/* ── Left: Content ── */}
        <div className="hero__content">
          <div className="hero__eyebrow label label--accent">
            <span className="hero__pulse" aria-hidden="true" />
            AI Engineering &amp; Cybersecurity
          </div>

          <h1 className="hero__headline">
            <span className="hero__line hero__line--1" aria-label={line1.display}>
              {line1.display}
            </span>
            <br />
            <span className="hero__line hero__line--2 gradient-text" aria-label={line2.display}>
              {line2.display}
            </span>
          </h1>

          <p className="hero__sub">
            We engineer AI systems and harden them from the ground up.
            From prototype to production-grade security — velocity without compromise.
          </p>

          <div className="hero__ctas">
            <button className="btn btn-primary hero__btn-main" onClick={() => scrollTo('#contact')}>
              Start a Project
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button className="btn btn-ghost hero__btn-secondary" onClick={() => scrollTo('#capabilities')}>
              See Our Work
            </button>
          </div>

          {/* Stats row */}
          <div className="hero__stats">
            {[
              { val: '50+', label: 'Clients Served' },
              { val: '$2B+', label: 'Data Protected' },
              { val: '99.9%', label: 'Uptime SLA' },
            ].map((s, i) => (
              <div key={i} className="hero__stat">
                <span className="hero__stat-val">{s.val}</span>
                <span className="hero__stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right: Terminal ── */}
        <div className="hero__visual" aria-hidden="true">
          <div className="terminal">
            {/* Window chrome */}
            <div className="terminal__bar">
              <span className="terminal__dot terminal__dot--red" />
              <span className="terminal__dot terminal__dot--yellow" />
              <span className="terminal__dot terminal__dot--green" />
              <span className="terminal__title">aletheia — production</span>
            </div>

            {/* Lines */}
            <div className="terminal__body" ref={termRef}>
              {terminalLines.map((line, i) => {
                if (!line) return null
                return (
                  <div key={i} className={`terminal__line terminal__line--${line.type}`}>
                    {line.text}
                    {i === terminalLines.length - 1 && (
                      <span className="terminal__cursor" />
                    )}
                  </div>
                )
              })}
            </div>

            {/* Status bar */}
            <div className="terminal__footer">
              <span className="terminal__status">
                <span className="terminal__status-dot" />
                LIVE
              </span>
              <span>branch: main</span>
              <span>node v20.11</span>
            </div>
          </div>

          {/* Floating stat cards */}
          <div className="hero__float hero__float--tl">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 1.5L2 5v7h3.5V9H8.5v3H12V5L7 1.5z" stroke="var(--accent)" strokeWidth="1.2" strokeLinejoin="round" fill="none"/>
            </svg>
            <span>System Secured</span>
          </div>

          <div className="hero__float hero__float--br">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <polyline points="2 9 5 6 8 8 12 4" stroke="var(--green)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>Accuracy 99.4%</span>
          </div>
        </div>

      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll-hint" aria-hidden="true">
        <span>Scroll</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  )
}
