import { useEffect, useRef } from 'react'

/**
 * Interactive ambient canvas combining subtle drifting emerald firefly nodes
 * with faint constellation lines that react gently to the user's cursor.
 */
export default function ForestCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)
    let rafId = 0

    const pointer = { x: -9999, y: -9999 }
    const count = Math.min(62, Math.max(28, Math.floor((width * height) / 28000)))

    const nodes = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: Math.random() * 1.9 + 0.8,
      alpha: Math.random() * 0.42 + 0.16,
      phase: Math.random() * Math.PI * 2,
      coral: idx % 5 === 0,
    }))

    const resize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }

    const onMove = (e) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
    }

    const onLeave = () => {
      pointer.x = -9999
      pointer.y = -9999
    }

    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseleave', onLeave)

    const drawFrame = (t) => {
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        if (!prefersReduced) {
          a.x += a.vx
          a.y += a.vy

          if (a.x < -10) a.x = width + 10
          if (a.x > width + 10) a.x = -10
          if (a.y < -10) a.y = height + 10
          if (a.y > height + 10) a.y = -10

          // Subtle cursor attraction/drift
          const dxp = pointer.x - a.x
          const dyp = pointer.y - a.y
          const distP = Math.hypot(dxp, dyp)
          if (distP < 180 && distP > 1) {
            a.x -= (dxp / distP) * 0.18
            a.y -= (dyp / distP) * 0.18
          }
        }

        const pulse = 0.78 + 0.22 * Math.sin(t * 0.0014 + a.phase)
        ctx.beginPath()
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2)
        ctx.fillStyle = a.coral
          ? `rgba(255, 111, 94, ${a.alpha * pulse})`
          : `rgba(75, 196, 103, ${a.alpha * pulse})`
        ctx.fill()

        // Node links
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist < 138) {
            const opacity = (1 - dist / 138) * 0.12
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = `rgba(34, 139, 34, ${opacity})`
            ctx.lineWidth = 0.9
            ctx.stroke()
          }
        }

        // Faint pointer tether
        const distCursor = Math.hypot(pointer.x - a.x, pointer.y - a.y)
        if (distCursor < 155) {
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(pointer.x, pointer.y)
          ctx.strokeStyle = `rgba(123, 224, 152, ${(1 - distCursor / 155) * 0.16})`
          ctx.lineWidth = 0.8
          ctx.stroke()
        }
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(drawFrame)
      }
    }

    rafId = requestAnimationFrame(drawFrame)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-75"
    />
  )
}
