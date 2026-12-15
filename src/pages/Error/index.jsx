import { useCallback, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const SPRING_TRANSLATE = { stiffness: 150, damping: 15, mass: 0.12 }
const SPRING_ROTATE = { stiffness: 220, damping: 14, mass: 0.3 }
const MAGNET_RADIUS = 320
const MAGNET_PULL = 30
const MAGNET_TILT = 9

function MagneticDigit({ digit, register }) {
  const ref = useRef(null)
  const entry = useRef(null)

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const mr = useMotionValue(0)

  const x = useSpring(mx, SPRING_TRANSLATE)
  const y = useSpring(my, SPRING_TRANSLATE)
  const rotate = useSpring(mr, SPRING_ROTATE)

  useEffect(() => {
    const element = ref.current
    if (!element) return undefined

    let active = true
    const measure = () => {
      const rect = element.getBoundingClientRect()
      entry.current = {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
        width: rect.width,
      }
    }

    measure()

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null
    resizeObserver?.observe(element)

    window.addEventListener('resize', measure)
    window.addEventListener('scroll', measure, { passive: true })
    document.fonts?.ready
      .then(() => {
        if (active) measure()
      })
      .catch(() => {})

    return () => {
      active = false
      resizeObserver?.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', measure)
    }
  }, [])

  useEffect(() => {
    const handle = {
      getCenter: () => entry.current,
      setTarget: (nextX, nextY, tilt) => {
        mx.set(nextX)
        my.set(nextY)
        mr.set(tilt)
      },
    }
    return register(handle)
  }, [register, mx, my, mr])

  return (
    <motion.span
      ref={ref}
      style={{ x, y, rotate, display: 'inline-block', willChange: 'transform' }}
      className="cursor-default select-none text-[clamp(6rem,22vw,16rem)] font-bold leading-none text-[var(--text)]"
    >
      {digit}
    </motion.span>
  )
}

function ErrorPage() {
  const reduced = usePrefersReducedMotion()
  const magnets = useRef([])

  const register = useCallback((handle) => {
    magnets.current.push(handle)
    return () => {
      const index = magnets.current.indexOf(handle)
      if (index !== -1) magnets.current.splice(index, 1)
    }
  }, [])

  const handlePointerMove = (event) => {
    const { clientX, clientY } = event

    for (const magnet of magnets.current) {
      const center = magnet.getCenter()
      if (!center) continue

      const dx = clientX - center.x
      const dy = clientY - center.y
      const distance = Math.hypot(dx, dy)

      if (distance < MAGNET_RADIUS) {
        const falloff = 1 - distance / MAGNET_RADIUS
        const nx = distance ? dx / distance : 0
        const ny = distance ? dy / distance : 0

        magnet.setTarget(
          nx * MAGNET_PULL * falloff,
          ny * MAGNET_PULL * falloff,
          (dx / center.width) * MAGNET_TILT * falloff
        )
      } else {
        magnet.setTarget(0, 0, 0)
      }
    }
  }

  const handlePointerLeave = () => {
    for (const magnet of magnets.current) magnet.setTarget(0, 0, 0)
  }

  return (
    <div
      className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-[var(--bg)] px-6 pb-16 pt-[100px]"
      onPointerMove={reduced ? undefined : handlePointerMove}
      onPointerLeave={reduced ? undefined : handlePointerLeave}
    >
      <h1 className="sr-only">404 — Page not found</h1>

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 45%, color-mix(in srgb, var(--text) 4%, transparent) 0%, transparent 70%)',
        }}
      />

      <p className="relative z-10 mb-6 font-[family-name:var(--font-body)] text-[11px] uppercase tracking-[0.2em] text-[var(--text-dim)]">
        Page not found
      </p>

      <div
        aria-hidden="true"
        className="relative z-10 flex flex-col items-center"
      >
        <div className="flex gap-[2.5vw] sm:gap-[3vw]">
          {reduced ? (
            <>
              <span className="cursor-default select-none text-[clamp(6rem,22vw,16rem)] font-bold leading-none text-[var(--text)]">
                4
              </span>
              <span className="cursor-default select-none text-[clamp(6rem,22vw,16rem)] font-bold leading-none text-[var(--text)]">
                4
              </span>
            </>
          ) : (
            <>
              <MagneticDigit digit="4" register={register} />
              <MagneticDigit digit="4" register={register} />
            </>
          )}
        </div>
        {reduced ? (
          <span className="cursor-default select-none text-[clamp(6rem,22vw,16rem)] font-bold leading-none text-[var(--text)]">
            0
          </span>
        ) : (
          <MagneticDigit digit="0" register={register} />
        )}
      </div>

      <Link
        to="/"
        className="go-back group relative z-10 mt-10 inline-flex items-center gap-2 font-[family-name:var(--font-body)] text-[13px] text-[var(--text-secondary)] no-underline transition-colors duration-[200ms] ease-[var(--ease-out)] hover:text-[var(--text)]"
      >
        <span
          aria-hidden="true"
          className="inline-flex transition-transform duration-[200ms] ease-[var(--ease-out)] group-hover:-translate-x-[2px]"
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 12H5" />
            <path d="M12 19l-7-7 7-7" />
          </svg>
        </span>
        Go back
      </Link>

      <p className="relative z-10 mt-16 max-w-[340px] text-center font-[family-name:var(--font-body)] text-[12px] leading-[1.8] text-[var(--text-dim)]">
        Well, I don&apos;t even know how you got here, but it&apos;s kind of nice in
        here. Feel free to head back to the rest of the site whenever you want.
        <br />
        <span className="text-[var(--text-secondary)]">— Ulug&apos;bek himself</span>
      </p>
    </div>
  )
}

export default ErrorPage
