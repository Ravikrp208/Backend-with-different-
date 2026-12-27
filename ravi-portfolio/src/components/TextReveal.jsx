import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'

/**
 * Word-by-word 3D masked editorial text reveal.
 * Uses generous padding inside the overflow clip so italic serif overhangs
 * and descenders never clip during or after the reveal.
 */
export function TextReveal({
  text,
  className = '',
  wordClassName = '',
  delay = 0,
  stagger = 0.065,
  immediate = false,
  once = true,
}) {
  const containerRef = useRef(null)
  const inView = useInView(containerRef, { once, amount: 'some' })
  const prefersReduced = useReducedMotion()
  const show = immediate || inView
  const words = text.split(' ')

  if (prefersReduced) {
    return (
      <span className={`inline-flex flex-wrap gap-x-[0.26em] ${className}`}>
        {words.map((word, idx) => (
          <span key={`${word}-${idx}`} className={wordClassName}>
            {word}
          </span>
        ))}
      </span>
    )
  }

  return (
    <span
      ref={containerRef}
      style={{ perspective: '900px' }}
      className={`inline-flex flex-wrap gap-x-[0.25em] ${className}`}
    >
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-bottom pt-[0.06em] pb-[0.18em] -mb-[0.14em] pr-[0.16em] -mr-[0.1em]"
        >
          <motion.span
            className={`inline-block origin-bottom will-change-transform ${wordClassName}`}
            initial={{
              y: '112%',
              rotateX: -38,
              opacity: 0,
              filter: 'blur(7px)',
            }}
            animate={
              show
                ? {
                    y: '0%',
                    rotateX: 0,
                    opacity: 1,
                    filter: 'blur(0px)',
                  }
                : {
                    y: '112%',
                    rotateX: -38,
                    opacity: 0,
                    filter: 'blur(7px)',
                  }
            }
            transition={{
              duration: 0.78,
              delay: delay + idx * stagger,
              ease: [0.16, 1, 0.3, 1],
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
 * Smooth letter-by-letter masked 3D reveal for giant serif wordmarks.
 * Supports an infinite drift-free synchronized keyframe loop (`loop={true}`).
 */
export function SplitWord({
  text,
  className = '',
  letterClassName = 'wordmark-metallic-animated',
  delay = 0,
  stagger = 0.065,
  loop = false,
  startIndex = 0,
  step = 0.036,
  cycleDuration = 7.4,
}) {
  const prefersReduced = useReducedMotion()
  const letters = text.split('')

  if (prefersReduced) {
    return (
      <span className={`inline-flex ${className}`}>
        {letters.map((char, idx) => (
          <span key={`${char}-${idx}`} className={letterClassName}>
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </span>
    )
  }

  return (
    <span
      style={{ perspective: '1000px' }}
      className={`inline-flex overflow-hidden px-[0.04em] py-[0.08em] ${className}`}
    >
      {letters.map((char, idx) => {
        if (loop) {
          const globalIdx = startIndex + idx
          const tStart = Math.min(0.02 + globalIdx * step, 0.56)
          const tIn = Math.min(tStart + 0.07, 0.67)
          const tHold = Math.min(0.79 + globalIdx * 0.0045, 0.875)
          const tOut = Math.min(tHold + 0.075, 0.965)

          return (
            <motion.span
              key={`${char}-${idx}`}
              className={`inline-block origin-bottom will-change-transform ${letterClassName}`}
              animate={{
                y: ['118%', '118%', '0%', '0%', '-112%', '-112%'],
                rotateX: [-52, -52, 0, 0, 34, 34],
                scale: [0.88, 0.88, 1, 1, 0.92, 0.92],
                opacity: [0, 0, 1, 1, 0, 0],
                filter: [
                  'blur(10px)',
                  'blur(10px)',
                  'blur(0px)',
                  'blur(0px)',
                  'blur(8px)',
                  'blur(8px)',
                ],
              }}
              transition={{
                duration: cycleDuration,
                times: [0, tStart, tIn, tHold, tOut, 1],
                ease: [0.16, 1, 0.3, 1],
                repeat: Infinity,
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          )
        }

        return (
          <motion.span
            key={`${char}-${idx}`}
            className={`inline-block origin-bottom will-change-transform ${letterClassName}`}
            initial={{
              y: '118%',
              rotateX: -52,
              scale: 0.9,
              opacity: 0,
              filter: 'blur(12px)',
            }}
            animate={{
              y: '0%',
              rotateX: 0,
              scale: 1,
              opacity: 1,
              filter: 'blur(0px)',
            }}
            transition={{
              duration: 0.95,
              delay: delay + idx * stagger,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        )
      })}
    </span>
  )
}

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>#_'

/**
 * Developer-style kinetic scramble/decode role ticker.
 * Resolves each role cleanly left-to-right every interval.
 */
export function ScrambleRole({
  roles = [],
  interval = 3100,
  className = '',
}) {
  const prefersReduced = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [display, setDisplay] = useState(roles[0] || '')

  useEffect(() => {
    if (!roles.length) return
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length)
    }, interval)
    return () => clearInterval(timer)
  }, [roles.length, interval])

  useEffect(() => {
    const target = roles[index] || ''
    if (prefersReduced || !target) {
      setDisplay(target)
      return
    }

    let iteration = 0
    const step = 0.48
    const frameId = setInterval(() => {
      const next = target
        .split('')
        .map((char, idx) => {
          if (char === ' ' || char === '&' || char === '-') return char
          if (idx < iteration) return target[idx]
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
        })
        .join('')

      setDisplay(next)
      iteration += step

      if (iteration >= target.length) {
        setDisplay(target)
        clearInterval(frameId)
      }
    }, 28)

    return () => clearInterval(frameId)
  }, [index, roles, prefersReduced])

  return (
    <span className={`inline-flex items-center ${className}`}>
      <span className="tracking-[0.02em]">{display}</span>
      <span
        aria-hidden="true"
        className="caret-glow ml-1.5 inline-block h-3.5 w-[2px] rounded-full bg-[#ff6f5e]"
      />
    </span>
  )
}

/**
 * Subtle hand-drawn animated emerald→coral underline stroke under key hero words.
 */
export function AccentUnderline({ delay = 0.95, className = '' }) {
  const prefersReduced = useReducedMotion()

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 14"
      fill="none"
      className={`pointer-events-none h-3 w-full ${className}`}
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="accentUnderlineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#228b22" stopOpacity="0.3" />
          <stop offset="50%" stopColor="#4ade94" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#ff8b7b" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <motion.path
        d="M3 10.5C52 3.5 148 2.5 217 9.5"
        stroke="url(#accentUnderlineGrad)"
        strokeWidth="3"
        strokeLinecap="round"
        initial={prefersReduced ? { pathLength: 1, opacity: 0.9 } : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.95 }}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  )
}

/**
 * Animated count-up number with tabular numerals so width never jitters.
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
    <span ref={ref} className={`tabular-nums ${className}`}>
      {val}
    </span>
  )
}
