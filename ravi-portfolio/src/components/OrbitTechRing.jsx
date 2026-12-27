import { motion } from 'framer-motion'

/**
 * Crisp minimal vector marks for each orbiting technology medallion.
 */
const TECH_GLYPHS = {
  react: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7">
      <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
    </svg>
  ),
  node: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
      <polygon points="12 2.5 20 7 20 17 12 21.5 4 17 4 7 12 2.5" />
      <path d="M9 14.5V9.5l6 5V9.5" strokeLinecap="round" />
    </svg>
  ),
  mongo: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
      <path d="M12.3 2.2c.2 2 2.9 4.5 3.6 8.3.7 3.7-1.1 7.2-3.2 9.1l-.4 2.2h-.6l-.4-2.2c-2.1-1.9-3.9-5.4-3.2-9.1.7-3.8 3.4-6.3 3.6-8.3h.6zm-.3 5.2v10.2c1.2-1.4 2.1-3.6 1.7-6.1-.2-1.6-1-3-1.7-4.1z" />
    </svg>
  ),
  express: (
    <span className="font-mono text-[10px] font-bold tracking-tighter">EX</span>
  ),
  docker: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
      <path d="M4 11h3V8H4v3zm3.5 0h3V8h-3v3zm3.5 0h3V8h-3v3zm0-3.5h3V4.5h-3v3zM7.5 7.5h3V4.5h-3v3zm7 3.5h3V8h-3v3zm7.2 1.2c-.6-.4-1.7-.5-2.6-.2-.2-1-.9-1.8-1.8-2.2l-.4-.2-.2.4c-.4.9-.5 2.2-.1 3.1-.4.2-1.1.5-2.2.5H2.4l-.1.4c-.2 2.1.4 4.3 1.7 5.7 1.3 1.4 3.2 2 5.7 2 5.1 0 8.9-2.4 10.6-6.9.8 0 2.2-.1 2.9-1.5l.2-.4-.7-.7z" />
    </svg>
  ),
  postgres: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <ellipse cx="12" cy="6.5" rx="7" ry="3" />
      <path d="M5 6.5v5.5c0 1.66 3.13 3 7 3s7-1.34 7-3V6.5" />
      <path d="M5 12v5.5c0 1.66 3.13 3 7 3s7-1.34 7-3V12" />
    </svg>
  ),
  nextjs: (
    <span className="font-display text-[11px] font-bold tracking-tight">N</span>
  ),
  ts: (
    <span className="font-mono text-[10px] font-bold tracking-tight">TS</span>
  ),
  aws: (
    <span className="font-mono text-[9.5px] font-bold tracking-tight">AWS</span>
  ),
  k8s: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2.5v4M12 17.5v4M3.8 7.2l3.4 2M16.8 14.8l3.4 2M20.2 7.2l-3.4 2M7.2 14.8l-3.4 2" strokeLinecap="round" />
    </svg>
  ),
  python: (
    <span className="font-mono text-[10px] font-bold tracking-tight">PY</span>
  ),
  git: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="7" cy="6.5" r="2.2" />
      <circle cx="7" cy="17.5" r="2.2" />
      <circle cx="17" cy="12" r="2.2" />
      <path d="M7 8.7v6.6M14.8 12H10.5c-1.8 0-3.5-1.2-3.5-3.3" />
    </svg>
  ),
}

const INNER_TECH = [
  { id: 'react', label: 'React', angle: 0, tone: 'emerald' },
  { id: 'node', label: 'Node.js', angle: 60, tone: 'emerald' },
  { id: 'docker', label: 'Docker', angle: 120, tone: 'coral' },
  { id: 'mongo', label: 'MongoDB', angle: 180, tone: 'emerald' },
  { id: 'express', label: 'Express', angle: 240, tone: 'dark' },
  { id: 'postgres', label: 'Postgres', angle: 300, tone: 'coral' },
]

const OUTER_TECH = [
  { id: 'nextjs', label: 'Next.js', angle: 30, tone: 'dark' },
  { id: 'ts', label: 'TypeScript', angle: 90, tone: 'emerald' },
  { id: 'aws', label: 'AWS', angle: 150, tone: 'coral' },
  { id: 'k8s', label: 'K8s', angle: 210, tone: 'emerald' },
  { id: 'python', label: 'Python', angle: 270, tone: 'coral' },
  { id: 'git', label: 'Git', angle: 330, tone: 'dark' },
]

const TONE_CLASSES = {
  emerald:
    'border-[#4ade94]/50 bg-[#092116]/92 text-[#7ef0b8] shadow-[0_0_20px_-4px_rgba(74,222,148,0.52)] hover:border-[#7ef0b8] hover:shadow-[0_0_24px_rgba(74,222,148,0.7)]',
  coral:
    'border-[#ff8b7b]/50 bg-[#23110f]/92 text-[#ffb4a8] shadow-[0_0_20px_-4px_rgba(255,111,94,0.48)] hover:border-[#ffb4a8] hover:shadow-[0_0_24px_rgba(255,111,94,0.68)]',
  dark:
    'border-[#4ade94]/30 bg-[#08130e]/92 text-[#e4f2ea] shadow-[0_0_16px_-4px_rgba(74,222,148,0.3)] hover:border-[#4ade94] hover:text-white',
}

function OrbitNode({ item, counterClass }) {
  const rad = (item.angle * Math.PI) / 180
  // Position neatly on the circle perimeter (50% center, 50% radius)
  const left = `${50 + 50 * Math.cos(rad)}%`
  const top = `${50 + 50 * Math.sin(rad)}%`

  return (
    <div
      style={{ left, top }}
      className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
    >
      <div className={counterClass}>
        <div
          title={item.label}
          className={`group/pill relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 hover:scale-125 sm:h-11 sm:w-11 ${TONE_CLASSES[item.tone]}`}
        >
          {TECH_GLYPHS[item.id]}
          <span className="pointer-events-none absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#4ade94]/25 bg-[#050a08]/95 px-2 py-0.5 font-mono text-[9px] font-medium text-[#d6eee0] opacity-0 shadow-lg transition-all duration-200 group-hover/pill:opacity-100">
            {item.label}
          </span>
        </div>
      </div>
    </div>
  )
}

/**
 * Dual concentric counter-rotating technology orbit surrounding Ravi's Hero portrait.
 * Inner ring rotates clockwise; outer ring rotates counter-clockwise.
 * Hovering any medallion pauses the orbits and displays its label tooltip.
 */
export default function OrbitTechRing() {
  return (
    <motion.div
      aria-label="Orbiting technology stack"
      initial={{ opacity: 0, scale: 0.78 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.15, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="orbit-group pointer-events-none absolute left-1/2 top-[48%] z-20 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center sm:top-[47%]"
    >
      {/* Inner Ring (Clockwise — 6 core stack icons) */}
      <div className="relative h-[340px] w-[340px] sm:h-[400px] sm:w-[400px] lg:h-[438px] lg:w-[438px] xl:h-[462px] xl:w-[462px]">
        <div className="animate-orbit-inner absolute inset-0 rounded-full border border-dashed border-[#4ade94]/24">
          {INNER_TECH.map((item) => (
            <OrbitNode
              key={item.id}
              item={item}
              counterClass="animate-orbit-inner-counter"
            />
          ))}
        </div>
      </div>

      {/* Outer Ring (Counter-Clockwise — 6 cloud/language icons) */}
      <div className="pointer-events-none absolute h-[424px] w-[424px] sm:h-[500px] sm:w-[500px] lg:h-[550px] lg:w-[550px] xl:h-[580px] xl:w-[580px]">
        <div className="animate-orbit-outer absolute inset-0 rounded-full border border-dashed border-[#ff8b7b]/18">
          {OUTER_TECH.map((item) => (
            <OrbitNode
              key={item.id}
              item={item}
              counterClass="animate-orbit-outer-counter"
            />
          ))}
        </div>
      </div>
    </motion.div>
  )
}
