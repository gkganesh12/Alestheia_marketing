import { useEffect, useCallback, useState } from 'react'

export default function useScrollAnimations() {
  const [showBackToTop, setShowBackToTop] = useState(false)

  const handleParallax = useCallback(() => {
    const vh = window.innerHeight

    document.querySelectorAll('[data-parallax]').forEach((el) => {
      const speed = parseFloat(el.dataset.parallax) || 0.1
      const rect = el.getBoundingClientRect()
      const center = rect.top + rect.height / 2 - vh / 2
      el.style.transform = `translateY(${center * speed * -1}px)`
    })

    document.querySelectorAll('[data-scroll-scale]').forEach((el) => {
      const rect = el.getBoundingClientRect()
      const progress = Math.max(0, Math.min(1, 1 - rect.top / vh))
      const scale = 0.92 + progress * 0.08
      const opacity = 0.3 + progress * 0.7
      el.style.transform = `scale(${scale})`
      el.style.opacity = opacity
    })

    document.querySelectorAll('[data-slide]').forEach((el) => {
      const rect = el.getBoundingClientRect()
      if (rect.top < vh * 0.85) {
        el.classList.add('slid-in')
      }
    })
  }, [])

  const handleBackToTop = useCallback(() => {
    setShowBackToTop(window.scrollY > 500)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    document.querySelectorAll('.reveal').forEach((el) => {
      observer.observe(el)
    })

    const staggerObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const children = entry.target.querySelectorAll('[data-stagger]')
            children.forEach((child, i) => {
              child.style.transitionDelay = `${i * 0.1}s`
              child.classList.add('stagger-visible')
            })
            staggerObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )

    document.querySelectorAll('[data-stagger-parent]').forEach((el) => {
      staggerObserver.observe(el)
    })

    window.addEventListener('scroll', handleParallax, { passive: true })
    window.addEventListener('scroll', handleBackToTop, { passive: true })
    handleParallax()

    return () => {
      observer.disconnect()
      staggerObserver.disconnect()
      window.removeEventListener('scroll', handleParallax)
      window.removeEventListener('scroll', handleBackToTop)
    }
  }, [handleParallax, handleBackToTop])

  return { showBackToTop }
}
