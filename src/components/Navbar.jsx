import { useState, useEffect, useCallback } from 'react'
import './Navbar.css'

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Products', href: '#products' },
  { label: 'Industries', href: '#industries' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const scrollTo = useCallback((href) => {
    setOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  return (
    <header className={`nav${scrolled ? ' nav--scrolled' : ''}`} role="banner">
      <div className="nav__inner container">

        {/* Logo */}
        <button className="nav__logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Aletheia — back to top">
          <span className="nav__logo-mark" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <rect width="28" height="28" rx="8" fill="var(--accent)" opacity="0.15"/>
              <path d="M8 20 L14 8 L20 20" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M10.5 15.5 H17.5" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </span>
          <span className="nav__logo-name">Aletheia</span>
        </button>

        {/* Desktop links */}
        <nav className="nav__links" aria-label="Primary navigation">
          {NAV_LINKS.map((l) => (
            <button key={l.href} className="nav__link" onClick={() => scrollTo(l.href)}>
              {l.label}
            </button>
          ))}
        </nav>

        {/* CTA + Hamburger */}
        <div className="nav__right">
          <button className="btn btn-primary btn-sm nav__cta" onClick={() => scrollTo('#contact')}>
            Start a Project
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M1.5 6h9M7 2.5L10.5 6 7 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          <button
            className={`nav__burger${open ? ' is-open' : ''}`}
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? 'Close navigation' : 'Open navigation'}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div className={`nav__drawer${open ? ' is-open' : ''}`} aria-hidden={!open}>
        {NAV_LINKS.map((l) => (
          <button
            key={l.href}
            className="nav__drawer-link"
            onClick={() => scrollTo(l.href)}
            tabIndex={open ? 0 : -1}
          >
            {l.label}
          </button>
        ))}
        <button
          className="btn btn-primary nav__drawer-cta"
          onClick={() => scrollTo('#contact')}
          tabIndex={open ? 0 : -1}
        >
          Start a Project
        </button>
      </div>
    </header>
  )
}
