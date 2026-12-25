import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Github, Menu, X, ArrowUpRight } from 'lucide-react'
import { PROFILE } from '../data/profile'

const NAV_ITEMS = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'github', label: 'GitHub' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('top')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36)

      if (window.scrollY < 320) {
        setActive('top')
        return
      }

      const offsets = NAV_ITEMS.slice(1).map(({ id }) => {
        const el = document.getElementById(id)
        if (!el) return { id, top: Infinity }
        return { id, top: Math.abs(el.getBoundingClientRect().top - 180) }
      })
      const nearest = offsets.sort((a, b) => a.top - b.top)[0]
      if (nearest) {
        setActive(nearest.id)
      }
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#4ade94]/15 bg-[#050a08]/82 backdrop-blur-xl'
          : 'bg-gradient-to-b from-[#050a08]/85 via-[#050a08]/35 to-transparent'
      }`}
    >
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12"
      >
        {/* Left Glowing Emerald Bird / Monogram Mark */}
        <a
          href="#top"
          onClick={() => setActive('top')}
          className="group flex items-center gap-2.5 focus:outline-none"
          aria-label="Ravi Kumar Pandit Home"
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#4ade94]/35 bg-[#0c2419]/70 text-[#4ade94] shadow-[0_0_24px_-6px_rgba(74,222,148,0.55)] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#7ef0b8]">
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
              <path d="M21.8 6.4c-.7.3-1.5.5-2.3.6.8-.5 1.5-1.3 1.8-2.3-.8.5-1.7.8-2.6 1-.8-.8-1.9-1.3-3.1-1.3-2.4 0-4.3 1.9-4.3 4.3 0 .3 0 .7.1 1C7.8 9.5 4.6 7.8 2.5 5.2c-.4.6-.6 1.4-.6 2.2 0 1.5.8 2.8 1.9 3.6-.7 0-1.4-.2-1.9-.5v.1c0 2.1 1.5 3.8 3.4 4.2-.4.1-.8.2-1.2.2-.3 0-.6 0-.8-.1.5 1.7 2.1 3 4 3-1.5 1.2-3.4 1.8-5.4 1.8-.4 0-.7 0-1-.1 1.9 1.2 4.2 1.9 6.6 1.9 7.9 0 12.3-6.6 12.3-12.3v-.6c.8-.6 1.5-1.3 2.1-2.2-.2.1-.1.1-.1 0z" />
            </svg>
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#050a08] bg-[#ff6f5e] shadow-[0_0_8px_#ff6f5e]" />
          </span>
          <span className="hidden whitespace-nowrap font-display text-sm font-semibold tracking-tight text-[#eef5f0] sm:inline">
            {PROFILE.shortName}
          </span>
        </a>

        {/* Center Clean Text Links (Active Pill Only) */}
        <ul className="hidden items-center gap-2 md:flex lg:gap-4">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id
            return (
              <li key={item.id} className="relative">
                <a
                  href={`#${item.id}`}
                  onClick={() => setActive(item.id)}
                  className={`relative z-10 block rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-[#eef5f0]'
                      : 'text-[#b7c9be] hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-capsule"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-[#4ade94]/55 bg-[#0e3222]/85 shadow-[0_0_20px_-6px_rgba(74,222,148,0.55)]"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Right Glowing Pill CTA */}
        <div className="flex items-center gap-2.5">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="btn-forest hidden items-center gap-1.5 rounded-full px-5 py-2 text-[13px] font-medium text-[#eef5f0] transition-transform duration-200 hover:-translate-y-0.5 sm:inline-flex"
          >
            <Github className="h-3.5 w-3.5 text-[#bdf8da]" />
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-80" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#4ade94]/35 bg-[#0b1f16]/85 text-[#eef5f0] md:hidden"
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
            className="mx-4 mb-4 rounded-3xl border border-[#4ade94]/30 bg-[#08130e]/95 p-3 backdrop-blur-2xl shadow-2xl md:hidden"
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
                  className={`rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                    active === item.id
                      ? 'border border-[#4ade94]/50 bg-[#0e3222]/85 text-white'
                      : 'text-[#c2d4c9] hover:bg-[#0e3222]/50 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="btn-forest mt-2 inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-white"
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
