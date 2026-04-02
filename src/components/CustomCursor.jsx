import { useEffect, useRef, useState } from 'react'
import './CustomCursor.css'
import logoSrc from '../assets/logo.svg'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [hovering, setHovering] = useState(false)
  const [clicking, setClicking] = useState(false)
  const pos = useRef({ x: -100, y: -100 })
  const ringPos = useRef({ x: -100, y: -100 })
  const raf = useRef(null)

  useEffect(() => {
    // Don't show on touch devices
    if ('ontouchstart' in window) return

    document.documentElement.classList.add('custom-cursor-active')

    const handleMouseMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%) scale(${clicking ? 0.8 : 1})`
      }
    }

    const handleMouseDown = () => setClicking(true)
    const handleMouseUp = () => setClicking(false)

    // Smooth trailing ring with spring physics
    const animate = () => {
      const dx = pos.current.x - ringPos.current.x
      const dy = pos.current.y - ringPos.current.y
      ringPos.current.x += dx * 0.15
      ringPos.current.y += dy * 0.15

      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringPos.current.x}px, ${ringPos.current.y}px) translate(-50%, -50%) scale(${hovering ? 1.6 : 1})`
      }

      raf.current = requestAnimationFrame(animate)
    }
    raf.current = requestAnimationFrame(animate)

    // Detect hoverable elements
    const handleOver = (e) => {
      if (e.target.closest('a, button, [role="button"], .product-card, .industry-card, .testimonial-card, .service-float-card, .faq-question')) {
        setHovering(true)
      }
    }
    const handleOut = () => setHovering(false)

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)
    document.addEventListener('mouseover', handleOver)
    document.addEventListener('mouseout', handleOut)

    return () => {
      document.documentElement.classList.remove('custom-cursor-active')
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      document.removeEventListener('mouseover', handleOver)
      document.removeEventListener('mouseout', handleOut)
      if (raf.current) cancelAnimationFrame(raf.current)
    }
  }, [hovering, clicking])

  // Don't render on touch devices
  if (typeof window !== 'undefined' && 'ontouchstart' in window) return null

  return (
    <>
      <div className={`cursor-dot ${clicking ? 'clicking' : ''}`} ref={dotRef}>
        <img src={logoSrc} alt="" width="20" height="20" draggable="false" />
      </div>
      <div className={`cursor-ring ${hovering ? 'hovering' : ''} ${clicking ? 'clicking' : ''}`} ref={ringRef} />
    </>
  )
}
