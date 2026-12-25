import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  GraduationCap,
  MapPin,
  Sparkles,
  Github,
  Clock,
  Quote,
  ArrowUpRight,
} from 'lucide-react'
import { PROFILE } from '../data/profile'
import SpotlightCard from './SpotlightCard'
import { TextReveal } from './TextReveal'

// Deterministic organic forest-green contribution heatmap pattern
function buildContributionGrid() {
  const cols = 26
  const rows = 7
  const cells = []
  let seed = 208
  const rand = () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      const v = rand()
      const boost = c > 16 ? 0.16 : 0
      const score = v + boost
      let level = 0
      if (score > 0.88) level = 4
      else if (score > 0.7) level = 3
      else if (score > 0.48) level = 2
      else if (score > 0.3) level = 1
      cells.push({ id: `${c}-${r}`, level, col: c })
    }
  }
  return cells
}

const LEVEL_CLASS = [
  'bg-[#1c231f]',
  'bg-[#153c1e]',
  'bg-[#1d6428]',
  'bg-[#228B22]',
  'bg-[#4bc467]',
]

export default function AboutBento({ stats }) {
  const [timeStr, setTimeStr] = useState('')
  const gridCells = useMemo(() => buildContributionGrid(), [])

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: PROFILE.timezone,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(new Date())
        setTimeStr(formatted)
      } catch {
        setTimeStr('IST')
      }
    }
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <section
      id="about"
      className="relative z-10 mx-auto w-full max-w-6xl px-5 py-24 sm:px-8"
    >
      {/* Monumental subtle serif watermark */}
      <div
        aria-hidden="true"
        className="section-watermark pointer-events-none absolute -top-2 left-1/2 -z-10 -translate-x-1/2 select-none whitespace-nowrap text-[14vw] font-semibold uppercase tracking-[0.06em] lg:text-[150px]"
      >
        ABOUT
      </div>
      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
      >
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#ff8b7b]">
            01 / About &amp; Ethos
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#eef3ef] sm:text-5xl">
            <TextReveal text="Developer." delay={0.05} />{' '}
            <TextReveal
              text="Builder."
              delay={0.18}
              wordClassName="font-serif font-normal italic text-emerald-shimmer"
            />{' '}
            <TextReveal text="Educator." delay={0.3} />
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#9cad9f]">
          Combining full-stack execution with clear teaching — shipping software that is fast,
          maintainable, and easy to reason about.
        </p>
      </motion.div>

      {/* Bento Grid */}
      <div className="grid gap-5 md:grid-cols-12">
        {/* Main Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="md:col-span-7"
        >
          <SpotlightCard className="h-full rounded-3xl p-6 sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <div className="group/avatar relative shrink-0">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-1.5 rounded-[20px] bg-gradient-to-br from-[#4ade94]/40 via-[#15693d]/10 to-[#ff8b7b]/35 opacity-80 blur-md transition-opacity duration-300 group-hover/avatar:opacity-100"
                />
                <div className="relative h-24 w-24 overflow-hidden rounded-2xl bg-gradient-to-br from-[#4ade94]/80 via-[#1a4a31] to-[#ff8b7b]/55 p-[1.5px] shadow-[0_12px_32px_-8px_rgba(34,139,34,0.55)]">
                  <div className="h-full w-full overflow-hidden rounded-[14.5px] bg-[#08110d]">
                    <img
                      src={PROFILE.avatarUrl}
                      alt={PROFILE.name}
                      className="h-full w-full object-cover object-top contrast-[1.04] saturate-[1.05] transition-transform duration-500 group-hover/avatar:scale-105"
                      loading="lazy"
                    />
                  </div>
                </div>
                <span className="absolute -bottom-1.5 -right-1.5 flex h-7 w-7 items-center justify-center rounded-lg border border-[#4ade94]/65 bg-[#0a1a12] text-[#7ef0b8] shadow-md">
                  <GraduationCap className="h-3.5 w-3.5" />
                </span>
              </div>

              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[#228B22]/40 bg-[#103218]/45 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#b2f2c4]">
                  <span>Teacher &amp; Full-Stack Engineer</span>
                </div>
                <h3 className="mt-2.5 font-display text-2xl font-bold text-[#eef3ef]">
                  {PROFILE.name}
                </h3>
                <p className="mt-1 flex items-center gap-2 font-mono text-xs text-[#8fa193]">
                  <MapPin className="h-3.5 w-3.5 text-[#7be098]" />
                  <span>{PROFILE.location}</span>
                  <span>·</span>
                  <span>@{PROFILE.username}</span>
                </p>
              </div>
            </div>

            <p className="mt-6 text-[15px] leading-relaxed text-[#b2c2b6]">
              I build web applications end-to-end — from crafting responsive React &amp; Next.js
              interfaces to engineering secure Node.js, Express, MongoDB, and PostgreSQL APIs
              ready for Docker and AWS. Teaching keeps my fundamentals sharp and inspires me to
              write cleaner, more understandable code every day.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#262e2a] pt-5">
              <div className="flex items-center gap-2 font-serif text-lg italic text-[#7be098]">
                <Quote className="h-4 w-4 opacity-70" />
                <span>&ldquo;{PROFILE.motto}&rdquo;</span>
              </div>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-[#2f3c34] bg-[#161b18] px-3.5 py-2 text-xs font-medium text-[#d5e2d8] transition-colors hover:border-[#228B22] hover:text-white"
              >
                <Github className="h-3.5 w-3.5 text-[#7be098]" />
                <span>Follow on GitHub</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Live IST Clock & Exploring Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-col gap-5 md:col-span-5"
        >
          <SpotlightCard className="shrink-0 rounded-3xl p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-xs text-[#8fa193]">
                <Clock className="h-3.5 w-3.5 text-[#7be098]" />
                <span>Local Time · India</span>
              </div>
              <span className="h-2 w-2 rounded-full bg-[#ff6f5e] shadow-[0_0_8px_#ff6f5e]" />
            </div>
            <p className="mt-3 font-mono text-3xl font-semibold tracking-tight text-[#eef3ef]">
              {timeStr || 'IST'}
            </p>
            <p className="mt-1.5 text-xs leading-normal text-[#8fa193]">UTC +05:30 · Open to remote collaboration</p>
          </SpotlightCard>

          <SpotlightCard className="flex-1 rounded-3xl p-6">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#7be098]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Currently Exploring</span>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
              {PROFILE.currentlyExploring.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-[#28332c] bg-[#141916]/80 p-3 transition-colors hover:border-[#228B22]/55"
                >
                  <p className="text-xs font-semibold text-[#eef3ef]">{item.label}</p>
                  <p className="mt-0.5 text-[11px] leading-snug text-[#8fa193]">{item.detail}</p>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Bottom Forest Contribution Pulse Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.14 }}
          className="md:col-span-12"
        >
          <SpotlightCard className="rounded-3xl p-6 sm:p-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2">
                  <Github className="h-4 w-4 text-[#7be098]" />
                  <h3 className="font-display text-lg font-semibold text-[#eef3ef]">
                    Consistent GitHub Cadence
                  </h3>
                </div>
                <p className="mt-1 text-xs text-[#8fa193]">
                  ForestGreen activity map · {stats.public_repos} public repos across MERN, Java
                  DSA, C &amp; DevOps
                </p>
              </div>
              <div className="flex items-center gap-2 font-mono text-[11px] text-[#8fa193]">
                <span>Less</span>
                {LEVEL_CLASS.map((cls, i) => (
                  <span key={i} className={`h-3 w-3 rounded-sm ${cls}`} />
                ))}
                <span>More</span>
              </div>
            </div>

            {/* Animated ForestGreen Heatmap */}
            <div className="mt-5 overflow-x-auto pb-1">
              <div className="grid min-w-[520px] grid-flow-col grid-rows-7 gap-1.5">
                {gridCells.map((cell) => (
                  <motion.span
                    key={cell.id}
                    initial={{ scale: 0.5, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.25,
                      delay: Math.min(cell.col * 0.018, 0.45),
                    }}
                    whileHover={{ scale: 1.3 }}
                    className={`h-3.5 w-3.5 rounded-[4px] border border-white/[0.02] transition-shadow hover:shadow-[0_0_10px_#4bc467] sm:h-4 sm:w-4 ${LEVEL_CLASS[cell.level]}`}
                  />
                ))}
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  )
}
