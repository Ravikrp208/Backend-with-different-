import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

/**
 * Word-by-word masked editorial text reveal.
 * Observes the unclipped outer container so inner masked words always trigger cleanly.
 */
export function TextReveal({
  text,
  className = '',
  wordClassName = '',
  delay = 0,
  stagger = 0.06,
  immediate = false,
}) {
  const containerRef = useRef(null)
  const inView = useInView(containerRef, { once: true, amount: 'some' })
  const show = immediate || inView
  const words = text.split(' ')

  return (
    <span
      ref={containerRef}
      className={`inline-flex flex-wrap gap-x-[0.26em] ${className}`}
    >
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-bottom pb-[0.1em] pr-[0.08em]"
        >
          <motion.span
            className={`inline-block ${wordClassName}`}
            initial={{ y: '112%', opacity: 0, filter: 'blur(6px)' }}
            animate={
              show
                ? { y: '0%', opacity: 1, filter: 'blur(0px)' }
                : { y: '112%', opacity: 0, filter: 'blur(6px)' }
            }
            transition={{
              duration: 0.68,
              delay: delay + idx * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

/**
 * Smooth letter-by-letter masked reveal for giant serif wordmarks.
 */
export function SplitWord({ text, className = '', delay = 0, stagger = 0.065 }) {
  const letters = text.split('')

  return (
    <span className={`inline-flex overflow-hidden py-[0.04em] ${className}`}>
      {letters.map((char, idx) => (
        <motion.span
          key={`${char}-${idx}`}
          className="inline-block wordmark-metallic"
          initial={{ y: '115%', opacity: 0, filter: 'blur(10px)' }}
          animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
          transition={{
            duration: 0.85,
            delay: delay + idx * stagger,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  )
}

/**
 * Animated count-up number for stats on first load / viewport entry.
 */
export function CountUp({ target = 0, duration = 1200, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 'some' })
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!inView) return
    let start = null
    let raf = 0
    const end = Number(target) || 0

    const step = (ts) => {
      if (!start) start = ts
      const p = Math.min((ts - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setVal(Math.round(eased * end))
      if (p < 1) {
        raf = requestAnimationFrame(step)
      }
    }

    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [inView, target, duration])

  return (
    <span ref={ref} className={className}>
      {val}
    </span>
  )
}
