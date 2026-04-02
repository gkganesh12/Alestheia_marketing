import { useState, useEffect, useRef } from 'react'

export default function AnimatedCounter({ value, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef(null)
  const numericValue = parseFloat(value.replace(/[^0-9.]/g, ''))

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [started])

  useEffect(() => {
    if (!started) return

    const startTime = performance.now()
    const isDecimal = numericValue % 1 !== 0

    const animate = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = eased * numericValue

      setCount(isDecimal ? current.toFixed(1) : Math.floor(current))

      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        setCount(isDecimal ? numericValue.toFixed(1) : numericValue)
      }
    }

    requestAnimationFrame(animate)
  }, [started, numericValue, duration])

  return <span ref={ref}>{count}{suffix}</span>
}
