import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import {
  ArrowRight,
  Github,
  Terminal,
  Sparkles,
  MapPin,
  Code2,
  Server,
  Layers,
  ExternalLink,
} from 'lucide-react'
import { PROFILE } from '../data/profile'

const TERMINAL_TABS = [
  {
    id: 'whoami',
    label: 'whoami',
    command: 'node portfolio.js --whoami',
    lines: [
      { k: 'name', v: '"Ravi Kumar Pandit"' },
      { k: 'handle', v: '"@Ravikrp208"' },
      { k: 'focus', v: '["MERN Stack", "Backend APIs", "DevOps"]' },
      { k: 'role', v: '"Developer & Tech Educator"' },
      { k: 'motto', v: '"Code. Learn. Build. Repeat."' },
      { k: 'status', v: '"OPEN_TO_COLLABORATE"', accent: true },
    ],
  },
  {
    id: 'stack',
    label: 'stack',
    command: 'ravi stack --list --prod',
    lines: [
      { k: 'runtime', v: 'Node.js v22 · Express 5' },
      { k: 'frontend', v: 'React 19 · Next.js 16 · Tailwind v4' },
      { k: 'database', v: 'MongoDB · PostgreSQL · Redis' },
      { k: 'devops', v: 'Docker · Compose · K8s · AWS ECS' },
      { k: 'langs', v: 'JS · TS · Python · Java · C/C++ · PHP' },
      { k: 'exploring', v: '"Generative AI & Automation"', accent: true },
    ],
  },
  {
    id: 'github',
    label: 'github',
    command: 'gh user view Ravikrp208',
    lines: [
      { k: 'url', v: 'github.com/Ravikrp208' },
      { k: 'repos', v: '18 public repositories' },
      { k: 'flagship', v: 'cab-services-Tourist · Learn-DevOps' },
      { k: 'live_apps', v: 'school-desk · movies-hub · blog' },
      { k: 'dsa', v: 'java-with-Dsa · c-with-data-structure' },
      { k: 'location', v: 'India (IST / UTC+5:30)', accent: true },
    ],
  },
]

const headlineWords = ['Building', 'Scalable', 'Digital', 'Systems']

export default function Hero({ stats }) {
  const [roleIndex, setRoleIndex] = useState(0)
  const [activeTab, setActiveTab] = useState('whoami')
  const { scrollY } = useScroll()
  const terminalY = useTransform(scrollY, [0, 500], [0, -34])
  const copyY = useTransform(scrollY, [0, 500], [0, 22])

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length)
    }, 2800)
    return () => clearInterval(timer)
  }, [])

  const currentTab = TERMINAL_TABS.find((t) => t.id === activeTab) || TERMINAL_TABS[0]

  return (
    <section
      id="top"
      className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-5 pb-16 pt-28 sm:px-8 lg:pt-32"
    >
      {/* Ambient Forest Canopy Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 -z-10 h-[520px] w-[760px] -translate-x-1/2 rounded-full bg-[#228B22]/16 blur-[130px]"
      />

      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Copy Column */}
        <motion.div style={{ y: copyY }} className="lg:col-span-7">
          {/* Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#228B22]/45 bg-[#103218]/45 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#4bc467]" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#2da63a]" />
            </span>
            <span className="font-mono text-[11px] font-medium tracking-wide text-[#b2f2c4]">
              Available for full-stack &amp; backend builds
            </span>
            <span className="hidden h-3 w-px bg-[#228B22]/50 sm:inline-block" />
            <span className="hidden items-center gap-1 text-[11px] text-[#9cad9f] sm:inline-flex">
              <MapPin className="h-3 w-3 text-[#7be098]" />
              {PROFILE.location}
            </span>
          </motion.div>

          {/* Animated Kinetic Headline */}
          <h1 className="font-display text-4xl font-bold leading-[1.03] tracking-tight text-[#eef3ef] sm:text-6xl lg:text-[64px]">
            <span className="flex flex-wrap gap-x-3.5 gap-y-1">
              {headlineWords.map((word, idx) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 28, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{
                    duration: 0.65,
                    delay: 0.1 + idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={
                    word === 'Scalable'
                      ? 'font-serif text-[1.12em] font-normal italic tracking-normal text-[#7be098]'
                      : ''
                  }
                >
                  {word}
                </motion.span>
              ))}
            </span>
            <motion.span
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 block text-2xl font-medium text-[#b8c9bc] sm:text-3xl lg:text-4xl"
            >
              with{' '}
              <span className="text-[#eef3ef]">clean APIs</span> &amp;{' '}
              <span className="bg-gradient-to-r from-[#4bc467] via-[#7be098] to-[#2da63a] bg-clip-text text-transparent">
                thoughtful motion
              </span>
            </motion.span>
          </h1>

          {/* Cycling Role Switcher */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.52 }}
            className="mt-6 flex h-8 items-center gap-2 font-mono text-sm text-[#7be098] sm:text-base"
          >
            <span className="text-[#4c5a52]">&gt;_</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={PROFILE.roles[roleIndex]}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="font-medium"
              >
                {PROFILE.roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
            <span className="inline-block h-4 w-2 animate-pulse bg-[#4bc467]" />
          </motion.div>

          {/* Bio Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.6 }}
            className="mt-4 max-w-xl text-base leading-relaxed text-[#a7b7ab] sm:text-[17px]"
          >
            Hi, I&apos;m <strong className="font-semibold text-[#eef3ef]">{PROFILE.name}</strong>{' '}
            (<span className="font-mono text-sm text-[#7be098]">@{PROFILE.username}</span>).{' '}
            {PROFILE.bio}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.7 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="btn-forest group inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span>Explore Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-xl border border-[#333e38] bg-[#1a201d]/90 px-5 py-3 text-sm font-medium text-[#eef3ef] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#228B22] hover:bg-[#174921]/35"
            >
              <Github className="h-4 w-4 text-[#7be098]" />
              <span>GitHub Profile</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={PROFILE.blog}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-medium text-[#9cad9f] transition-colors hover:text-[#7be098]"
            >
              <Sparkles className="h-4 w-4 text-[#4bc467]" />
              <span>Read Blog</span>
            </a>
          </motion.div>

          {/* Compact Stat Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.85 }}
            className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-[#262e2a] pt-6"
          >
            <div>
              <p className="font-display text-2xl font-bold text-[#eef3ef] sm:text-3xl">
                {stats.public_repos}
                <span className="text-[#4bc467]">+</span>
              </p>
              <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-[#8fa193]">
                Public Repos
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-[#eef3ef] sm:text-3xl">
                3<span className="text-[#4bc467]">+</span>
              </p>
              <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-[#8fa193]">
                Live on Vercel
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-[#eef3ef] sm:text-3xl">
                7<span className="text-[#4bc467]">+</span>
              </p>
              <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-[#8fa193]">
                Languages
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Interactive Terminal Column */}
        <motion.div
          style={{ y: terminalY }}
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-5"
        >
          {/* Floating Accent Badge Top Right */}
          <div className="animate-float-slow absolute -right-3 -top-6 z-20 hidden items-center gap-2 rounded-xl border border-[#228B22]/45 bg-[#161b18]/92 px-3 py-2 shadow-xl backdrop-blur-md sm:flex">
            <Server className="h-4 w-4 text-[#7be098]" />
            <div className="leading-tight">
              <p className="font-mono text-[10px] font-semibold text-[#eef3ef]">Express 5 · Docker</p>
              <p className="font-mono text-[9px] text-[#7be098]">● API Ready</p>
            </div>
          </div>

          {/* Floating Accent Badge Bottom Left */}
          <div
            style={{ animationDelay: '1.8s' }}
            className="animate-float-slow absolute -bottom-5 -left-4 z-20 hidden items-center gap-2 rounded-xl border border-[#2f3c34] bg-[#161b18]/92 px-3 py-2 shadow-xl backdrop-blur-md sm:flex"
          >
            <Layers className="h-4 w-4 text-[#4bc467]" />
            <div className="leading-tight">
              <p className="font-mono text-[10px] font-semibold text-[#eef3ef]">React 19 · Next.js</p>
              <p className="font-mono text-[9px] text-[#9cad9f]">Full-Stack Craft</p>
            </div>
          </div>

          {/* Terminal Window */}
          <div className="card-charcoal relative rounded-2xl border border-[#2e3c33] shadow-[0_32px_90px_-30px_rgba(0,0,0,0.95)]">
            {/* Soft Inner Top Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#4bc467]/70 to-transparent"
            />

            {/* Window Chrome */}
            <div className="flex items-center justify-between border-b border-[#262e2a] bg-[#161b18]/90 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#3a473f]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#1d6428]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#2da63a]" />
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#8fa193]">
                <Terminal className="h-3 w-3 text-[#7be098]" />
                <span>ravi@charcoal-forest:~</span>
              </div>
              <Code2 className="h-3.5 w-3.5 text-[#4c5a52]" />
            </div>

            {/* Interactive Tab Switcher */}
            <div className="flex gap-1 border-b border-[#262e2a] bg-[#141816]/80 px-3 py-2">
              {TERMINAL_TABS.map((tab) => {
                const selected = tab.id === activeTab
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative rounded-lg px-3 py-1 font-mono text-[11px] font-medium transition-colors ${
                      selected ? 'text-[#eef3ef]' : 'text-[#8fa193] hover:text-[#d5e2d8]'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="terminal-tab-bg"
                        transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                        className="absolute inset-0 rounded-lg border border-[#228B22]/55 bg-[#228B22]/22"
                      />
                    )}
                    <span className="relative z-10">{tab.label}.sh</span>
                  </button>
                )
              })}
            </div>

            {/* Terminal Body */}
            <div className="min-h-[265px] p-5 font-mono text-[12.5px] leading-relaxed">
              <div className="mb-3 flex items-center gap-2 text-[#7be098]">
                <span className="text-[#4c5a52]">$</span>
                <span>{currentTab.command}</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTab.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-2 rounded-xl border border-[#242e28] bg-[#0f1311]/80 p-4"
                >
                  {currentTab.lines.map((line, i) => (
                    <motion.div
                      key={line.k}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, delay: i * 0.045 }}
                      className="flex flex-wrap gap-x-2"
                    >
                      <span className="min-w-[82px] text-[#6d8072]">{line.k}:</span>
                      <span
                        className={
                          line.accent
                            ? 'font-semibold text-[#7be098]'
                            : 'text-[#dfe9e1]'
                        }
                      >
                        {line.v}
                      </span>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>

              <div className="mt-4 flex items-center justify-between text-[11px] text-[#788a7c]">
                <span>theme: forestGreen × charcoal</span>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#7be098] underline decoration-[#228B22]/60 underline-offset-4 hover:text-[#b2f2c4]"
                >
                  github.com/Ravikrp208
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
