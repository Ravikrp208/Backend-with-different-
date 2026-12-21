import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Github, Menu, X, ArrowUpRight } from 'lucide-react'
import { PROFILE } from '../data/profile'

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'github', label: 'GitHub' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('about')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28)

      const offsets = NAV_ITEMS.map(({ id }) => {
        const el = document.getElementById(id)
        if (!el) return { id, top: Infinity }
        return { id, top: Math.abs(el.getBoundingClientRect().top - 160) }
      })
      const nearest = offsets.sort((a, b) => a.top - b.top)[0]
      if (nearest && nearest.top < 600) {
        setActive(nearest.id)
      }
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:pt-5">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className={`flex w-full max-w-5xl items-center justify-between rounded-2xl border px-3.5 py-2.5 backdrop-blur-xl transition-all duration-300 sm:px-5 ${
          scrolled
            ? 'border-[#2f3c34] bg-[#141816]/88 shadow-[0_18px_50px_-20px_rgba(0,0,0,0.85)]'
            : 'border-[#262e2a]/80 bg-[#141816]/60'
        }`}
      >
        {/* Monogram Logo */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 focus:outline-none"
          aria-label="Ravi Pandit Home"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#228B22]/60 bg-[#103218]/60 font-mono text-sm font-bold text-[#7be098] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#4bc467]">
            {PROFILE.initials}
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-[#2da63a] shadow-[0_0_10px_#2da63a]" />
          </span>
          <div className="hidden sm:block">
            <p className="font-display text-sm font-semibold tracking-tight text-[#eef3ef]">
              {PROFILE.shortName}
            </p>
            <p className="font-mono text-[10px] tracking-wider text-[#7be098]/80 uppercase">
              @{PROFILE.username}
            </p>
          </div>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 rounded-xl border border-[#262e2a]/80 bg-[#191f1c]/80 p-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id
            return (
              <li key={item.id} className="relative">
                <a
                  href={`#${item.id}`}
                  onClick={() => setActive(item.id)}
                  className={`relative z-10 block rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 ${
                    isActive ? 'text-[#eef3ef]' : 'text-[#9cad9f] hover:text-[#eef3ef]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-lg border border-[#228B22]/55 bg-[#228B22]/22"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1.5 rounded-xl border border-[#2f3c34] bg-[#1c221f]/90 px-3 py-2 text-xs font-medium text-[#d5e2d8] transition-all hover:border-[#228B22] hover:bg-[#174921]/40 hover:text-white sm:inline-flex"
          >
            <Github className="h-3.5 w-3.5 text-[#7be098]" />
            <span>GitHub</span>
            <ArrowUpRight className="h-3 w-3 opacity-70" />
          </a>

          <a
            href="#contact"
            className="btn-forest hidden rounded-xl px-3.5 py-2 text-xs font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 md:inline-flex"
          >
            Let&apos;s Talk
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#2f3c34] bg-[#1c221f] text-[#eef3ef] md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="absolute inset-x-4 top-[74px] rounded-2xl border border-[#2f3c34] bg-[#161b18]/95 p-3 backdrop-blur-2xl shadow-2xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => {
                    setActive(item.id)
                    setOpen(false)
                  }}
                  className="rounded-xl px-4 py-2.5 text-sm font-medium text-[#d5e2d8] transition-colors hover:bg-[#228B22]/20 hover:text-[#7be098]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="btn-forest mt-2 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white"
              >
                <Github className="h-4 w-4" />
                Visit GitHub
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
