import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Code2, Server, Container, Database } from 'lucide-react'
import { PROFILE } from '../data/profile'
import { CountUp, SplitWord, TextReveal } from './TextReveal'

const MINI_BADGES = [
  { icon: Server, label: 'Node.js', bg: 'bg-[#0e3422] text-[#7ef0b8]' },
  { icon: Code2, label: 'React', bg: 'bg-[#10291d] text-[#4ade94]' },
  { icon: Database, label: 'Postgres', bg: 'bg-[#123826] text-[#bdf8da]' },
  { icon: Container, label: 'Docker', bg: 'bg-[#0a2318] text-[#4ade94]' },
]

export default function Hero({ stats }) {
  const [roleIndex, setRoleIndex] = useState(0)
  const { scrollY } = useScroll()
  const portraitY = useTransform(scrollY, [0, 600], [0, -44])
  const wordmarkY = useTransform(scrollY, [0, 600], [0, 34])
  const cardsY = useTransform(scrollY, [0, 600], [0, -18])

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length)
    }, 2800)
    return () => clearInterval(id)
  }, [])

  return (
    <section
      id="top"
      className="relative z-10 flex min-h-screen w-full flex-col justify-between overflow-x-clip px-5 pb-10 pt-20 sm:px-8 lg:px-12 lg:pb-12 lg:pt-20"
    >
      {/* Ambient Emerald Canopy Floor Glow */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute -bottom-24 left-[18%] -z-10 h-[520px] w-[620px] rounded-full bg-[#15693d]/34 blur-[140px]"
      />
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, delay: 0.25 }}
        className="pointer-events-none absolute right-[8%] top-[18%] -z-10 h-[380px] w-[440px] rounded-full bg-[#ff6f5e]/10 blur-[150px]"
      />
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.8, delay: 0.35 }}
        className="pointer-events-none absolute bottom-10 right-[18%] -z-10 h-[280px] w-[360px] rounded-full bg-[#ff6f5e]/9 blur-[130px]"
      />

      {/* Monumental Serif Wordmark + Centered Edited Portrait Cutout */}
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 items-end justify-center pt-2 sm:pt-4 lg:min-h-[390px]">
        {/* Layer 1: Towering Editorial Serif Wordmark — Letter-by-Letter Entrance */}
        <motion.div
          style={{ y: wordmarkY }}
          className="pointer-events-none absolute inset-x-0 top-[36%] z-0 flex -translate-y-1/2 select-none items-center justify-between px-2 sm:justify-center sm:gap-[16vw] lg:top-[42%] lg:gap-[13vw]"
        >
          <span
            className="whitespace-nowrap font-semibold uppercase leading-[0.84] tracking-[-0.02em]"
            style={{ fontSize: 'clamp(3rem, 11vw, 10.6rem)' }}
          >
            <SplitWord text="RAVI" delay={0.12} stagger={0.075} />
          </span>
          <span
            className="whitespace-nowrap font-semibold uppercase leading-[0.84] tracking-[-0.02em]"
            style={{ fontSize: 'clamp(3rem, 11vw, 10.6rem)' }}
          >
            <SplitWord text="PANDIT" delay={0.34} stagger={0.065} />
          </span>
        </motion.div>

        {/* Expanding Forest-Emerald Spotlight Aura on First Load */}
        <motion.div
          aria-hidden="true"
          initial={{ scale: 0.35, opacity: 0 }}
          animate={{ scale: [0.35, 1.12, 1], opacity: [0, 0.9, 0.72] }}
          transition={{ duration: 1.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute bottom-10 left-1/2 -z-0 h-[330px] w-[330px] -translate-x-1/2 rounded-full bg-[#1b8a4e]/32 blur-[95px]"
        />

        {/* One-Time Subtle Radial Halo Ring Pulse behind Portrait on Mount */}
        <motion.div
          aria-hidden="true"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1.45, opacity: [0, 0.48, 0] }}
          transition={{ duration: 1.65, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute bottom-24 left-1/2 z-0 h-[260px] w-[260px] -translate-x-1/2 rounded-full border border-[#ff8b7b]/55"
        />

        {/* Layer 2: Ravi's Edited Portrait — Cinematic Focus-In First-Load + Gentle Float */}
        <motion.div
          style={{ y: portraitY }}
          className="relative z-10 flex w-full items-end justify-center"
        >
          <motion.div
            initial={{
              opacity: 0,
              y: 56,
              scale: 1.07,
              filter: 'blur(12px) brightness(0.45)',
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              filter: 'blur(0px) brightness(1)',
            }}
            transition={{
              duration: 1.15,
              delay: 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative w-[290px] sm:w-[350px] lg:w-[395px] xl:w-[415px]"
          >
            {/* Gentle Continuous Breathing Float after Reveal */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 5.8,
                delay: 1.4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative"
            >
              <img
                src="/images/ravi-portrait.png"
                alt="Ravi Kumar Pandit studio portrait"
                className="pointer-events-none mx-auto h-auto w-full select-none object-contain drop-shadow-[0_24px_48px_rgba(34,139,34,0.26)]"
              />

              {/* One-Time Emerald Shimmer Light Beam Sweep on First Load */}
              <motion.div
                aria-hidden="true"
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '-110%', opacity: [0, 0.55, 0] }}
                transition={{ duration: 1.15, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-transparent via-[#4ade94]/22 to-transparent blur-md"
              />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Layer 3: Floating Metric Stack on Middle-Right */}
        <motion.div
          initial={{ opacity: 0, x: 28, scale: 0.94 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.72, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute bottom-4 right-0 z-20 hidden items-center gap-3 rounded-full border border-[#4ade94]/25 bg-[#07140e]/82 py-1.5 pl-2 pr-4 backdrop-blur-md md:flex lg:bottom-36"
        >
          <div className="flex -space-x-2.5">
            <motion.img
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, delay: 1.0 }}
              src={PROFILE.avatarUrl}
              alt={PROFILE.name}
              className="h-9 w-9 rounded-full border-2 border-[#050a08] object-cover"
            />
            {MINI_BADGES.slice(0, 3).map((b, i) => {
              const Icon = b.icon
              return (
                <motion.span
                  key={b.label}
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.4, delay: 1.06 + i * 0.06 }}
                  className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#050a08] ${b.bg}`}
                >
                  <Icon className="h-3.5 w-3.5" />
                </motion.span>
              )
            })}
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-[11px] font-medium text-[#c0d3c7]">Public Repos</span>
            <span className="font-display text-lg font-bold text-[#ff8b7b]">
              +<CountUp target={stats.public_repos} duration={1100} />
            </span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Composition Row: Left Headline & Pills + Right 3 Asymmetric Glass Cards */}
      <motion.div
        style={{ y: cardsY }}
        className="relative z-20 mx-auto -mt-12 grid w-full max-w-[1440px] items-end gap-8 lg:-mt-28 lg:grid-cols-12 lg:gap-6"
      >
        {/* Bottom-Left Hero Copy & Rounded Pill Buttons */}
        <div className="lg:col-span-4 xl:col-span-4">
          {/* Animated Cycling Role Ticker */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.5 }}
            className="mb-3 inline-flex h-6 items-center gap-2 font-mono text-[11.5px] font-medium text-[#ffb4a8]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff6f5e] shadow-[0_0_9px_#ff6f5e]" />
            <AnimatePresence mode="wait">
              <motion.span
                key={PROFILE.roles[roleIndex]}
                initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
                transition={{ duration: 0.3 }}
              >
                {PROFILE.roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
            <span className="inline-block h-3.5 w-[2px] animate-pulse bg-[#ff6f5e]" />
          </motion.div>

          <h1 className="font-display text-4xl font-semibold leading-[1.03] tracking-[-0.03em] text-[#eef5f0] sm:text-5xl xl:text-[54px]">
            <span className="block">
              <TextReveal text="Full-Stack" immediate delay={0.56} stagger={0.08} />
            </span>
            <span className="block">
              <TextReveal
                text="& backend"
                immediate
                delay={0.7}
                stagger={0.08}
                wordClassName="text-emerald-shimmer"
              />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-[330px] text-[14.5px] leading-relaxed text-[#b2c7ba]"
          >
            Hi, I&apos;m <strong className="font-semibold text-white">{PROFILE.name}</strong>.
            Building scalable APIs, modern React apps, and containerized cloud systems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.96, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="btn-forest group inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[13.5px] font-medium text-white transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span>My Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="btn-pill-outline inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[13.5px] font-medium text-[#eef5f0] transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>Contact me</span>
            </a>
          </motion.div>
        </div>

        {/* Bottom-Right Signature 3 Asymmetric Emerald Glass Cards — Staggered Slide Up */}
        <div className="grid items-end gap-4 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-[1.18fr_0.96fr_1.04fr]">
          {/* Card 1: Backend & Security (Padlock 3D Asset) */}
          <motion.a
            href="#projects"
            initial={{ opacity: 0, y: 38, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.72, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="card-charcoal group relative flex min-h-[168px] items-center gap-3 rounded-[28px] p-5 transition-all duration-300 hover:-translate-y-1.5"
          >
            <span className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-full border border-[#4ade94]/25 bg-[#091c13]/80 text-[#c9e6d6] transition-colors group-hover:border-[#4ade94] group-hover:text-white">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>

            <div className="w-[92px] shrink-0">
              <img
                src="/images/icon-shield.png"
                alt="3D brushed steel backend security icon"
                className="h-auto w-full object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <div className="pr-4">
              <span className="inline-block rounded-full border border-[#ff8b7b]/45 bg-[#331613]/75 px-2.5 py-0.5 text-[10px] font-medium text-[#ffb4a8]">
                Backend APIs
              </span>
              <h2 className="mt-2 font-display text-[17px] font-medium leading-snug text-[#eef5f0]">
                Secure Node.js &amp; Express systems
              </h2>
            </div>
          </motion.a>

          {/* Card 2: Elevated Tall Card with Glowing 3D Emerald Orb */}
          <motion.a
            href="#journey"
            initial={{ opacity: 0, y: 46, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.84, ease: [0.22, 1, 0.36, 1] }}
            className="card-charcoal group relative flex min-h-[212px] flex-col justify-between rounded-[28px] p-5 transition-all duration-300 hover:-translate-y-1.5"
          >
            <span className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-full border border-[#4ade94]/25 bg-[#091c13]/80 text-[#c9e6d6] transition-colors group-hover:border-[#4ade94] group-hover:text-white">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>

            <div className="w-[74px]">
              <img
                src="/images/orb-emerald.png"
                alt="Glowing 3D emerald sphere"
                className="h-auto w-full object-contain drop-shadow-[0_10px_24px_rgba(74,222,148,0.45)] transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110"
              />
            </div>

            <div className="mt-3">
              <h2 className="font-display text-[17px] font-semibold leading-tight text-[#eef5f0]">
                AI &amp; Cloud
                <br />
                Engineering
              </h2>
              <p className="mt-2 text-[11.5px] leading-relaxed text-[#9cb5a6]">
                Docker, AWS ECS &amp; exploring Generative AI workflows.
              </p>
            </div>
          </motion.a>

          {/* Card 3: Bold Animated Count-Up Stat Metric Card (Warm Coral Accent) */}
          <motion.a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 38, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.72, delay: 0.96, ease: [0.22, 1, 0.36, 1] }}
            className="card-coral group relative flex min-h-[168px] flex-col justify-between rounded-[28px] p-5 transition-all duration-300 hover:-translate-y-1.5 sm:col-span-2 lg:col-span-1"
          >
            <span className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-full border border-[#ff8b7b]/35 bg-[#241210]/80 text-[#ffcfc7] transition-colors group-hover:border-[#ff8b7b] group-hover:text-white">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>

            <p className="font-display text-[52px] font-semibold leading-none tracking-[-0.04em] text-[#eef5f0]">
              <CountUp target={stats.public_repos} duration={1300} />
              <span className="text-[#ff6f5e]">+</span>
            </p>

            <p className="mt-3 text-[12px] leading-relaxed text-[#c6b7b4]">
              Public repositories on{' '}
              <span className="font-medium text-[#ffb4a8]">GitHub</span> across MERN, Java DSA &amp;
              DevOps.
            </p>
          </motion.a>
        </div>
      </motion.div>
    </section>
  )
}
