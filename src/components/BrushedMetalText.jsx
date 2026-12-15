import { useEffect, useRef } from 'react'
import Typewriter from './Typewriter'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const DEFAULT_NAME = "Safarboyev Ulug'bek"

function BrushedMetalText({ text = DEFAULT_NAME, delay = 60, className = '' }) {
  const headingRef = useRef(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const element = headingRef.current
    if (!element || reduced) return undefined

    // Listen across the whole hero section so the highlight responds even
    // when the pointer is near, but not directly over, the heading.
    const surface = element.closest('section') ?? element

    const target = { x: 50, y: 50 }
    const current = { x: 50, y: 50 }
    let frame = 0

    const renderFrame = () => {
      frame = 0

      const dx = target.x - current.x
      const dy = target.y - current.y

      if (Math.abs(dx) < 0.05 && Math.abs(dy) < 0.05) {
        current.x = target.x
        current.y = target.y
      } else {
        current.x += dx * 0.16
        current.y += dy * 0.16
      }

      element.style.setProperty('--metal-x', `${current.x.toFixed(2)}%`)
      element.style.setProperty('--metal-y', `${current.y.toFixed(2)}%`)

      if (Math.abs(dx) >= 0.05 || Math.abs(dy) >= 0.05) {
        frame = window.requestAnimationFrame(renderFrame)
      }
    }

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(renderFrame)
    }

    const handlePointerMove = (event) => {
      if (event.pointerType === 'touch') return

      const rect = element.getBoundingClientRect()
      if (!rect.width || !rect.height) return

      const x = ((event.clientX - rect.left) / rect.width) * 100
      const y = ((event.clientY - rect.top) / rect.height) * 100

      target.x = Math.min(100, Math.max(0, x))
      target.y = Math.min(100, Math.max(0, y))
      schedule()
    }

    const handlePointerLeave = () => {
      target.x = 50
      target.y = 50
      schedule()
    }

    surface.addEventListener('pointermove', handlePointerMove)
    surface.addEventListener('pointerleave', handlePointerLeave)
    surface.addEventListener('pointercancel', handlePointerLeave)

    return () => {
      surface.removeEventListener('pointermove', handlePointerMove)
      surface.removeEventListener('pointerleave', handlePointerLeave)
      surface.removeEventListener('pointercancel', handlePointerLeave)
      if (frame) window.cancelAnimationFrame(frame)
      element.style.removeProperty('--metal-x')
      element.style.removeProperty('--metal-y')
    }
  }, [reduced])

  return (
    <h1 ref={headingRef} className={`font-bold ${className}`}>
      <Typewriter text={text} delay={delay} metal />
    </h1>
  )
}

export default BrushedMetalText
