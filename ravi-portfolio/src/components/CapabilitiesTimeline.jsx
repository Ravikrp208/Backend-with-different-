import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Server, Layers, Container, Sparkles } from 'lucide-react'
import { CAPABILITIES, TIMELINE } from '../data/profile'
import SpotlightCard from './SpotlightCard'
import { TextReveal } from './TextReveal'

const ICONS = {
  server: Server,
  layers: Layers,
  container: Container,
  sparkles: Sparkles,
}

export default function CapabilitiesTimeline() {
  const timelineRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 60%'],
  })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section
      id="journey"
      className="relative z-10 mx-auto w-full max-w-6xl px-5 py-24 sm:px-8"
    >
      <div
        aria-hidden="true"
        className="section-watermark pointer-events-none absolute -top-2 left-1/2 -z-10 -translate-x-1/2 select-none whitespace-nowrap text-[13vw] font-semibold uppercase tracking-[0.06em] lg:text-[148px]"
      >
        JOURNEY
      </div>
      {/* Capabilities Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
      >
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#ff8b7b]">
          04 / Craft &amp; Journey
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#eef3ef] sm:text-5xl">
          <TextReveal text="What I" delay={0.05} />{' '}
          <TextReveal
            text="Architect"
            delay={0.18}
            wordClassName="font-serif font-normal italic text-emerald-shimmer"
          />
        </h2>
      </motion.div>

      {/* Capabilities Grid */}
      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {CAPABILITIES.map((cap, idx) => {
          const Icon = ICONS[cap.icon] || Server
          return (
            <motion.div
              key={cap.num}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <SpotlightCard className="h-full rounded-3xl p-6 sm:p-7">
                <div className="flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#228B22]/55 bg-[#103218]/60 text-[#7be098]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#ff8b7b]/85">
                    {cap.num}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-[#eef3ef]">
                  {cap.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#a1b2a5]">
                  {cap.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {cap.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-[#2b362f] bg-[#141916] px-2.5 py-1 font-mono text-[10px] text-[#b8cabd]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          )
        })}
      </div>

      {/* Scroll-Linked Vertical Timeline */}
      <div ref={timelineRef} className="relative mt-20">
        <div className="mb-10 flex items-center gap-3">
          <span className="h-px w-8 bg-[#228B22]" />
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#7be098]">
            Learning &amp; Shipping Timeline
          </p>
        </div>

        <div className="relative pl-8 sm:pl-12">
          {/* Base Track */}
          <div className="absolute bottom-2 left-3 top-2 w-[2px] rounded-full bg-[#242e28] sm:left-4" />
          {/* Scroll-Linked ForestGreen to Coral Progress Line */}
          <motion.div
            style={{ scaleY: lineScale, transformOrigin: 'top' }}
            className="absolute bottom-2 left-3 top-2 w-[2px] rounded-full bg-gradient-to-b from-[#228B22] via-[#4ade94] to-[#ff6f5e] shadow-[0_0_14px_rgba(255,111,94,0.45)] sm:left-4"
          />

          <div className="space-y-8">
            {TIMELINE.map((item, idx) => (
              <motion.div
                key={item.period}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="relative"
              >
                {/* Node Dot */}
                <span className="absolute -left-[25px] top-2 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#ff8b7b] bg-[#050a08] shadow-[0_0_12px_rgba(255,111,94,0.75)] sm:-left-[37px]" />

                <div className="card-charcoal rounded-2xl p-5 transition-colors hover:border-[#228B22]/55 sm:p-6">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-[#7be098]">
                    {item.period}
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#eef3ef]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#a1b2a5]">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
