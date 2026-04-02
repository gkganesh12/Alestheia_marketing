import { useEffect } from 'react'

/**
 * Watches all elements with .reveal, .stagger, .slide-left, .slide-right
 * and adds .in-view when they enter the viewport.
 */
export default function useScrollReveal() {
  useEffect(() => {
    // Add js-enabled class to body to indicate we're ready for animations
    document.body.classList.add('js-enabled')

    const selectors = '.reveal, .stagger, .slide-left, .slide-right'
    const elements = document.querySelectorAll(selectors)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view')
            // If it's a stagger, we might want to unobserve immediately
            observer.unobserve(entry.target)
          }
        })
      },
      { 
        threshold: 0.1, 
        rootMargin: '0px 0px -10% 0px' 
      }
    )

    elements.forEach((el) => observer.observe(el))

    return () => {
      document.body.classList.remove('js-enabled')
      observer.disconnect()
    }
  }, [])
}
