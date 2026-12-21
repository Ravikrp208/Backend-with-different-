import { useRef, useState } from 'react'

/**
 * Elevated charcoal card with a soft ForestGreen radial spotlight
 * that tracks the pointer across the surface.
 */
export default function SpotlightCard({
  children,
  className = '',
  glowColor = 'rgba(34, 139, 34, 0.18)',
  ...props
}) {
  const cardRef = useRef(null)
  const [pos, setPos] = useState({ x: 0, y: 0, active: false })

  const handleMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    })
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`card-charcoal relative overflow-hidden transition-colors duration-300 ${className}`}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, ${glowColor}, transparent 68%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}
