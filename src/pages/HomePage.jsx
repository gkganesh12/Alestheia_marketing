import Hero from '../components/Hero'
import Clients from '../components/Clients'
import Services from '../components/Services'
import Products from '../components/Products'
import Industries from '../components/Industries'
import Testimonials from '../components/Testimonials'
import FAQ from '../components/FAQ'
import CTA from '../components/CTA'
import BackToTop from '../components/BackToTop'
import useScrollAnimations from '../hooks/useScrollAnimations'

export default function HomePage() {
  const { showBackToTop } = useScrollAnimations()

  return (
    <>
      <main>
        <Hero />
        <Clients />
        <Services />
        <Products />
        <Industries />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <BackToTop visible={showBackToTop} />
    </>
  )
}
