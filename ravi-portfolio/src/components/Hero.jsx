import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Code2, Server, Container, Database } from 'lucide-react'
import { PROFILE } from '../data/profile'

const MINI_BADGES = [
  { icon: Server, label: 'Node.js', bg: 'bg-[#0e3422] text-[#7ef0b8]' },
  { icon: Code2, label: 'React', bg: 'bg-[#10291d] text-[#4ade94]' },
  { icon: Database, label: 'Postgres', bg: 'bg-[#123826] text-[#bdf8da]' },
  { icon: Container, label: 'Docker', bg: 'bg-[#0a2318] text-[#4ade94]' },
]

export default function Hero({ stats }) {
  const { scrollY } = useScroll()
  const birdY = useTransform(scrollY, [0, 600], [0, -44])
  const wordmarkY = useTransform(scrollY, [0, 600], [0, 34])
  const cardsY = useTransform(scrollY, [0, 600], [0, -18])

  return (
    <section
      id="top"
      className="relative z-10 flex min-h-screen w-full flex-col justify-between overflow-x-clip px-5 pb-10 pt-20 sm:px-8 lg:px-12 lg:pb-12 lg:pt-20"
    >
      {/* Ambient Emerald Canopy Floor Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-[18%] -z-10 h-[520px] w-[620px] rounded-full bg-[#15693d]/34 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-[18%] -z-10 h-[400px] w-[480px] rounded-full bg-[#228B22]/14 blur-[145px]"
      />

      {/* Monumental Serif Wordmark + Centered Edited Portrait Cutout */}
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 items-end justify-center pt-2 sm:pt-4 lg:min-h-[390px]">
        {/* Layer 1: Towering Editorial Serif Wordmark */}
        <motion.div
          style={{ y: wordmarkY }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-x-0 top-[36%] z-0 flex -translate-y-1/2 select-none items-center justify-between px-2 sm:justify-center sm:gap-[16vw] lg:top-[42%] lg:gap-[13vw]"
        >
          <span
            className="wordmark-metallic whitespace-nowrap font-semibold uppercase leading-[0.82] tracking-[-0.02em]"
            style={{ fontSize: 'clamp(3rem, 11vw, 10.6rem)' }}
          >
            RAVI
          </span>
          <span
            className="wordmark-metallic whitespace-nowrap font-semibold uppercase leading-[0.82] tracking-[-0.02em]"
            style={{ fontSize: 'clamp(3rem, 11vw, 10.6rem)' }}
          >
            PANDIT
          </span>
        </motion.div>

        {/* Subtle Forest-Emerald Rim Aura behind Portrait */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 left-1/2 -z-0 h-[320px] w-[320px] -translate-x-1/2 rounded-full bg-[#197a46]/26 blur-[95px]"
        />

        {/* Layer 2: Ravi's Edited Dark-Studio Portrait Cutout */}
        <motion.div
          style={{ y: birdY }}
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex w-full items-end justify-center"
        >
          <div className="relative w-[290px] sm:w-[350px] lg:w-[395px] xl:w-[415px]">
            <img
              src="/images/ravi-portrait.png"
              alt="Ravi Kumar Pandit studio portrait"
              className="pointer-events-none mx-auto h-auto w-full select-none object-contain drop-shadow-[0_24px_48px_rgba(34,139,34,0.22)]"
            />
          </div>
        </motion.div>

        {/* Layer 3: Floating Metric Stack on Middle-Right (matching reference) */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="absolute bottom-4 right-0 z-20 hidden items-center gap-3 rounded-full border border-[#4ade94]/25 bg-[#07140e]/80 py-1.5 pl-2 pr-4 backdrop-blur-md md:flex lg:bottom-36"
        >
          <div className="flex -space-x-2.5">
            <img
              src={PROFILE.avatarUrl}
              alt={PROFILE.name}
              className="h-9 w-9 rounded-full border-2 border-[#050a08] object-cover"
            />
            {MINI_BADGES.slice(0, 3).map((b) => {
              const Icon = b.icon
              return (
                <span
                  key={b.label}
                  className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#050a08] ${b.bg}`}
                >
                  <Icon className="h-3.5 w-3.5" />
                </span>
              )
            })}
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-[11px] font-medium text-[#c0d3c7]">Public Repos</span>
            <span className="font-display text-lg font-bold text-[#7ef0b8]">
              +{stats.public_repos}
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
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4 xl:col-span-4"
        >
          <h1 className="font-display text-4xl font-semibold leading-[1.03] tracking-[-0.03em] text-[#eef5f0] sm:text-5xl xl:text-[54px]">
            <span className="block">Full-Stack</span>
            <span className="block bg-gradient-to-r from-[#4ade94] via-[#7ef0b8] to-[#2db86c] bg-clip-text text-transparent">
              &amp; backend
            </span>
          </h1>

          <p className="mt-4 max-w-[330px] text-[14.5px] leading-relaxed text-[#b2c7ba]">
            Hi, I&apos;m <strong className="font-semibold text-white">{PROFILE.name}</strong>.
            Building scalable APIs, modern React apps, and containerized cloud systems.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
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
          </div>
        </motion.div>

        {/* Bottom-Right Signature 3 Asymmetric Emerald Glass Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
          className="grid items-end gap-4 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-[1.18fr_0.96fr_1.04fr]"
        >
          {/* Card 1: Backend & Security (Padlock 3D Asset) */}
          <a
            href="#projects"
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
              <span className="inline-block rounded-full border border-[#4ade94]/30 bg-[#0d2f1f]/75 px-2.5 py-0.5 text-[10px] font-medium text-[#bdf8da]">
                Backend APIs
              </span>
              <h2 className="mt-2 font-display text-[17px] font-medium leading-snug text-[#eef5f0]">
                Secure Node.js &amp; Express systems
              </h2>
            </div>
          </a>

          {/* Card 2: Elevated Tall Card with Glowing 3D Emerald Orb */}
          <a
            href="#journey"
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
          </a>

          {/* Card 3: Bold Stat Metric Card */}
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="card-charcoal group relative flex min-h-[168px] flex-col justify-between rounded-[28px] p-5 transition-all duration-300 hover:-translate-y-1.5 sm:col-span-2 lg:col-span-1"
          >
            <span className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-full border border-[#4ade94]/25 bg-[#091c13]/80 text-[#c9e6d6] transition-colors group-hover:border-[#4ade94] group-hover:text-white">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>

            <p className="font-display text-[52px] font-semibold leading-none tracking-[-0.04em] text-[#eef5f0]">
              {stats.public_repos}
              <span className="text-[#4ade94]">+</span>
            </p>

            <p className="mt-3 text-[12px] leading-relaxed text-[#a8c0b1]">
              Public repositories on{' '}
              <span className="font-medium text-[#bdf8da]">GitHub</span> across MERN, Java DSA &amp;
              DevOps.
            </p>
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
