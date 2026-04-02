import { useEffect } from 'react'
import useScrollReveal from './hooks/useScrollReveal'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Clients from './components/Clients'
import About from './components/About'
import Capabilities from './components/Capabilities'
import Services from './components/Services'
import Products from './components/Products'
import Industries from './components/Industries'
import Metrics from './components/Metrics'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  useScrollReveal()

  // Cursor glow follows mouse via CSS custom properties
  useEffect(() => {
    const move = (e) => {
      document.documentElement.style.setProperty('--cx', e.clientX + 'px')
      document.documentElement.style.setProperty('--cy', e.clientY + 'px')
    }
    window.addEventListener('mousemove', move, { passive: true })
    return () => window.removeEventListener('mousemove', move)
  }, [])

  return (
    <>
      <a href="#main" className="skip-link">Skip to main content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <Clients />
        <About />
        <Capabilities />
        <Services />
        <Products />
        <Industries />
        <Metrics />
        <Testimonials />
        <FAQ />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
