import { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowRight, ArrowUpRight, Code2, Server, Container, Database } from 'lucide-react'
import { PROFILE } from '../data/profile'
import {
  AccentUnderline,
  CountUp,
  ScrambleRole,
  SplitWord,
  TextReveal,
} from './TextReveal'

const MINI_BADGES = [
  { icon: Server, label: 'Node.js', bg: 'bg-[#0e3422] text-[#7ef0b8]' },
  { icon: Code2, label: 'React', bg: 'bg-[#10291d] text-[#4ade94]' },
  { icon: Database, label: 'Postgres', bg: 'bg-[#123826] text-[#bdf8da]' },
  { icon: Container, label: 'Docker', bg: 'bg-[#0a2318] text-[#4ade94]' },
]

export default function Hero({ stats }) {
  const heroRef = useRef(null)
  const { scrollY } = useScroll()
  const portraitY = useTransform(scrollY, [0, 620], [0, -42])
  const wordmarkY = useTransform(scrollY, [0, 620], [0, 38])
  const wordmarkScale = useTransform(scrollY, [0, 620], [1, 1.04])
  const cardsY = useTransform(scrollY, [0, 620], [0, -18])

  // Subtle tactile pointer-parallax for the studio portrait stage
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const springX = useSpring(mx, { stiffness: 120, damping: 20, mass: 0.6 })
  const springY = useSpring(my, { stiffness: 120, damping: 20, mass: 0.6 })
  const tiltY = useTransform(springX, [-0.5, 0.5], [-4.5, 4.5])
  const tiltX = useTransform(springY, [-0.5, 0.5], [3.5, -3.5])
  const shiftX = useTransform(springX, [-0.5, 0.5], [-8, 8])

  const handleMouseMove = (e) => {
    const rect = heroRef.current?.getBoundingClientRect()
    if (!rect) return
    mx.set((e.clientX - rect.left) / rect.width - 0.5)
    my.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <section
      id="top"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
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

      {/* Monumental Serif Wordmark + Centered Clean Studio Portrait Arch */}
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 items-end justify-center pt-4 sm:pt-6 lg:min-h-[430px]">
        {/* Layer 1: Towering Editorial Serif Wordmark — Symmetric Flanking Grid so RAVI & PANDIT Never Clip Behind Arch */}
        <motion.div
          style={{ y: wordmarkY, scale: wordmarkScale }}
          className="pointer-events-none absolute inset-x-0 top-[6%] z-0 flex select-none flex-col items-center gap-0 sm:top-[38%] sm:grid sm:-translate-y-1/2 sm:grid-cols-2 sm:items-center sm:gap-0"
        >
          <div className="flex justify-center sm:justify-end sm:pr-[184px] lg:pr-[204px] xl:pr-[218px]">
            <span
              className="whitespace-nowrap font-semibold uppercase leading-[0.86] tracking-[-0.025em]"
              style={{ fontSize: 'clamp(2.6rem, 6.8vw, 7.6rem)' }}
            >
              <SplitWord text="RAVI" delay={0.08} stagger={0.075} />
            </span>
          </div>
          <div className="flex justify-center sm:justify-start sm:pl-[184px] lg:pl-[204px] xl:pl-[218px]">
            <span
              className="whitespace-nowrap font-semibold uppercase leading-[0.86] tracking-[-0.025em]"
              style={{ fontSize: 'clamp(2.6rem, 6.8vw, 7.6rem)' }}
            >
              <SplitWord text="PANDIT" delay={0.28} stagger={0.06} />
            </span>
          </div>
        </motion.div>

        {/* Expanding Forest-Emerald Spotlight Aura behind Portrait */}
        <motion.div
          aria-hidden="true"
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: [0.4, 1.12, 1], opacity: [0, 0.9, 0.78] }}
          transition={{ duration: 1.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute bottom-12 left-1/2 -z-0 h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-[#1b8a4e]/34 blur-[105px]"
        />

        {/* Delicate Slow-Orbiting Emerald/Coral Halo Arc behind the Arch */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.45 }}
          className="pointer-events-none absolute bottom-20 left-1/2 z-0 h-[330px] w-[330px] -translate-x-1/2 sm:h-[390px] sm:w-[390px]"
        >
          <div className="animate-orbit-slow h-full w-full rounded-full border border-dashed border-[#4ade94]/18">
            <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#4ade94] shadow-[0_0_12px_#4ade94]" />
            <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#ff8b7b] shadow-[0_0_10px_#ff8b7b]" />
          </div>
        </motion.div>

        {/* One-Time Subtle Radial Halo Ring Pulse on Mount */}
        <motion.div
          aria-hidden="true"
          initial={{ scale: 0.55, opacity: 0 }}
          animate={{ scale: 1.48, opacity: [0, 0.45, 0] }}
          transition={{ duration: 1.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute bottom-24 left-1/2 z-0 h-[270px] w-[270px] -translate-x-1/2 rounded-full border border-[#ff8b7b]/55"
        />

        {/* Layer 2: Ravi's Clean Editorial Studio Portrait Stage */}
        <motion.div
          style={{ y: portraitY, x: shiftX, perspective: '1000px' }}
          className="relative z-10 flex w-full items-end justify-center"
        >
          <motion.div
            style={{ rotateY: tiltY, rotateX: tiltX, transformStyle: 'preserve-3d' }}
            initial={{
              opacity: 0,
              y: 52,
              scale: 0.94,
              filter: 'blur(10px) brightness(0.6)',
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              filter: 'blur(0px) brightness(1)',
            }}
            transition={{
              duration: 1.1,
              delay: 0.2,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative w-[276px] sm:w-[324px] lg:w-[356px] xl:w-[378px]"
          >
            {/* Gentle Continuous Breathing Float after Reveal */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{
                duration: 6,
                delay: 1.35,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="portrait-stage-mask relative"
            >
              {/* Gradient Arch Rim Border */}
              <div className="portrait-ring-gradient relative rounded-t-full p-[1.5px] shadow-[0_28px_80px_-24px_rgba(45,184,108,0.42)]">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-full bg-[#050a08]">
                  {/* Subtle Backlight Studio Aura inside the Arch */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-[18%] h-[62%] rounded-full bg-radial from-[#1b7844]/22 via-[#0b2d1d]/10 to-transparent blur-2xl"
                  />

                  <img
                    src="/images/ravi-portrait-clean.jpg"
                    alt="Ravi Kumar Pandit studio portrait"
                    className="pointer-events-none relative z-10 h-full w-full select-none object-cover object-[56%_22%] contrast-[1.04] saturate-[1.06] brightness-[1.03]"
                  />

                  {/* Subtle Emerald Right-Edge Studio Rim Tint */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 z-20 w-1/3 bg-gradient-to-l from-[#4ade94]/10 via-transparent to-transparent"
                  />

                  {/* One-Time Diagonal Studio Sheen Sweep on First Load */}
                  <motion.div
                    aria-hidden="true"
                    initial={{ x: '-140%', opacity: 0 }}
                    animate={{ x: '220%', opacity: [0, 0.55, 0] }}
                    transition={{ duration: 1.35, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className="pointer-events-none absolute inset-y-0 left-0 z-30 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/14 to-transparent blur-sm"
                  />

                  {/* Soft Top Inner Vignette so Arch Edge Feels Seamless */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 rounded-t-full shadow-[inset_0_18px_42px_-12px_rgba(5,10,8,0.72),inset_0_0_24px_rgba(74,222,148,0.12)]"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Layer 3: Floating Metric Stack on Middle-Right */}
        <motion.div
          initial={{ opacity: 0, x: 28, scale: 0.94 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.72, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -3, scale: 1.02 }}
          className="absolute bottom-6 right-0 z-20 hidden items-center gap-3 rounded-full border border-[#4ade94]/28 bg-[#07140e]/86 py-1.5 pl-2 pr-4 shadow-[0_14px_38px_-14px_rgba(0,0,0,0.85)] backdrop-blur-md md:flex lg:bottom-40"
        >
          <div className="flex -space-x-2.5">
            <motion.img
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, delay: 1.0 }}
              src={PROFILE.avatarUrl}
              alt={PROFILE.name}
              className="h-9 w-9 rounded-full border-2 border-[#050a08] object-cover object-top"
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
        className="relative z-20 mx-auto -mt-10 grid w-full max-w-[1440px] items-end gap-8 lg:-mt-24 lg:grid-cols-12 lg:gap-6"
      >
        {/* Bottom-Left Hero Copy & Rounded Pill Buttons */}
        <div className="lg:col-span-4 xl:col-span-4">
          {/* Developer-Style Kinetic Scramble Role Ticker */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.48 }}
            className="mb-3.5 inline-flex h-7 items-center gap-2 rounded-full border border-[#ff8b7b]/24 bg-[#1c0f0d]/55 px-3 font-mono text-[11px] font-medium text-[#ffcabf] backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2 items-center justify-center">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#ff6f5e]" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#ff6f5e] shadow-[0_0_9px_#ff6f5e]" />
            </span>
            <ScrambleRole roles={PROFILE.roles} interval={3100} />
          </motion.div>

          <h1 className="font-display text-4xl font-semibold leading-[1.04] tracking-[-0.03em] text-[#eef5f0] sm:text-5xl xl:text-[56px]">
            <span className="block">
              <TextReveal text="Full-Stack" immediate delay={0.54} stagger={0.08} />
            </span>
            <span className="relative mt-0.5 inline-block">
              <TextReveal
                text="& backend"
                immediate
                delay={0.68}
                stagger={0.09}
                wordClassName="font-serif font-normal italic text-emerald-shimmer"
              />
              <AccentUnderline delay={1.08} className="mt-0.5" />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.7, delay: 0.86, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 max-w-[340px] text-[14.5px] leading-relaxed text-[#b2c7ba]"
          >
            Hi, I&apos;m <strong className="font-semibold text-white">{PROFILE.name}</strong>.
            Building scalable APIs, modern React apps, and containerized cloud systems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.98, ease: [0.22, 1, 0.36, 1] }}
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
