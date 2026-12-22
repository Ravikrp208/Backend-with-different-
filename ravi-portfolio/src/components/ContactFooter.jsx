import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Mail,
  Copy,
  Check,
  Github,
  Instagram,
  Globe,
  BookOpen,
  ArrowUpRight,
} from 'lucide-react'
import { PROFILE } from '../data/profile'
import { TextReveal } from './TextReveal'

export default function ContactFooter() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  const socials = [
    { label: 'GitHub', href: PROFILE.github, icon: Github, sub: '@Ravikrp208' },
    { label: 'Instagram', href: PROFILE.instagram, icon: Instagram, sub: '@ravik_umar9228' },
    { label: 'Blog', href: PROFILE.blog, icon: BookOpen, sub: 'Tech Notes' },
    { label: 'Prev Portfolio', href: PROFILE.previousPortfolio, icon: Globe, sub: 'Vercel' },
  ]

  return (
    <footer
      id="contact"
      className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-14 pt-16 sm:px-8"
    >
      {/* Main CTA Card */}
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65 }}
        className="card-charcoal relative overflow-hidden rounded-[2rem] border border-[#228B22]/35 px-6 py-12 text-center sm:px-12 sm:py-16"
      >
        {/* Top Glowing ForestGreen Canopy */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[540px] -translate-x-1/2 rounded-full bg-[#228B22]/22 blur-[95px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#4bc467]/75 to-transparent"
        />

        <div className="relative z-10">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#ff8b7b]">
            05 / Let&apos;s Collaborate
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-[#eef3ef] sm:text-5xl">
            <TextReveal text="Have an idea or backend challenge?" delay={0.05} stagger={0.05} className="justify-center" />{' '}
            <TextReveal
              text="Let's build it."
              delay={0.32}
              stagger={0.07}
              wordClassName="font-serif font-normal italic text-coral-shimmer"
              className="justify-center"
            />
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#a7b7ab] sm:text-base">
            Open to collaborating on full-stack web apps, Node.js &amp; Express APIs, Dockerized
            deployments, and teaching initiatives.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="btn-forest inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5"
            >
              <Mail className="h-4 w-4" />
              <span>Email Me</span>
            </a>

            <button
              type="button"
              onClick={copyEmail}
              className="btn-pill-outline inline-flex items-center gap-2 rounded-full px-6 py-3 font-mono text-xs font-medium text-[#dcece2] transition-all"
            >
              <AnimatePresence mode="wait">
                {copied ? (
                  <motion.span
                    key="copied"
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.7, opacity: 0 }}
                    className="inline-flex items-center gap-1.5 text-[#7be098]"
                  >
                    <Check className="h-3.5 w-3.5" />
                    Copied!
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="inline-flex items-center gap-1.5"
                  >
                    <Copy className="h-3.5 w-3.5 text-[#7be098]" />
                    {PROFILE.email}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>

          {/* Social Link Pills */}
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {socials.map((s) => {
              const Icon = s.icon
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-[#2a352e] bg-[#131815]/85 px-4 py-3 text-left transition-all hover:-translate-y-0.5 hover:border-[#228B22]/65 hover:bg-[#103218]/35"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#228B22]/40 bg-[#103218]/50 text-[#7be098]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-[#eef3ef]">{s.label}</p>
                      <p className="font-mono text-[10px] text-[#8fa193]">{s.sub}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#6f8274] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#7be098]" />
                </a>
              )
            })}
          </div>
        </div>
      </motion.div>

      {/* Bottom Legal Line */}
      <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#222b25] pt-6 text-xs text-[#7f9183] sm:flex-row">
        <p>
          © {new Date().getFullYear()} <span className="text-[#c7d6cb]">{PROFILE.name}</span>.
          Built with React, Tailwind &amp; Framer Motion.
        </p>
        <p className="font-mono text-[11px] text-[#7be098]/80">
          {PROFILE.motto}
        </p>
      </div>
    </footer>
  )
}
