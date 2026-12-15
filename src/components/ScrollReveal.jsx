import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

function ScrollReveal({ children, className = '', stagger = 0, delay = 0 }) {
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const element = ref.current
    if (!element) return undefined

    if (reduced) {
      element.classList.add('is-visible')
      element.style.opacity = '1'
      element.style.transform = 'none'
      return undefined
    }

    element.style.opacity = ''
    element.style.transform = ''
    element.classList.remove('is-visible')

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (delay) element.style.animationDelay = `${delay}s`
          element.classList.add('is-visible')
          if (stagger) element.classList.add(`stagger-${stagger}`)
          observer.unobserve(element)
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [stagger, delay, reduced])

  return (
    <div ref={ref} className={`reveal-on-scroll ${className}`}>
      {children}
    </div>
  )
}

export default ScrollReveal
