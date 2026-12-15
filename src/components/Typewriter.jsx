import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

function renderLines(text) {
  const lines = text.split('\n')
  return lines.flatMap((line, index) =>
    index === 0 ? [line] : [<br key={index} />, line]
  )
}

function TypewriterInner({ text, delay, metal }) {
  const reduced = usePrefersReducedMotion()
  const [chars, setChars] = useState(0)

  useEffect(() => {
    if (reduced) return undefined

    let index = 0
    const interval = setInterval(() => {
      index += 1
      setChars(index)
      if (index >= text.length) clearInterval(interval)
    }, delay)

    return () => clearInterval(interval)
  }, [text, delay, reduced])

  const isComplete = reduced || chars >= text.length
  const visibleText = reduced ? text : text.slice(0, chars)

  return (
    <span className="relative inline-block max-w-full">
      <span className="sr-only">{text}</span>

      <span className="invisible" aria-hidden="true">
        {renderLines(text)}
        {!reduced && <span className="ml-1 inline-block h-[0.85em] w-[2px]" />}
      </span>

      <span
        className={metal ? 'metal-text' : 'absolute inset-0'}
        aria-hidden="true"
      >
        {renderLines(visibleText)}
        {!reduced && isComplete && (
          <span className="animate-cursor-blink ml-1 inline-block h-[0.85em] w-[2px] bg-[var(--text)] align-middle" />
        )}
      </span>
    </span>
  )
}

function Typewriter({ text, delay = 60, metal = false }) {
  return <TypewriterInner key={text} text={text} delay={delay} metal={metal} />
}

export default Typewriter
