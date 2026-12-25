import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowUpRight,
  Github,
  ExternalLink,
  X,
  CheckCircle2,
  FolderGit2,
} from 'lucide-react'
import { FEATURED_PROJECTS, PROJECT_CATEGORIES } from '../data/profile'
import SpotlightCard from './SpotlightCard'
import { TextReveal } from './TextReveal'

export default function Projects() {
  const [category, setCategory] = useState('All')
  const [selected, setSelected] = useState(null)

  const filtered =
    category === 'All'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === category)

  return (
    <section
      id="projects"
      className="relative z-10 mx-auto w-full max-w-6xl px-5 py-24 sm:px-8"
    >
      <div
        aria-hidden="true"
        className="section-watermark pointer-events-none absolute -top-2 left-1/2 -z-10 -translate-x-1/2 select-none whitespace-nowrap text-[13vw] font-semibold uppercase tracking-[0.06em] lg:text-[148px]"
      >
        PROJECTS
      </div>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
      >
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#ff8b7b]">
            02 / Selected Work
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#eef3ef] sm:text-5xl">
            <TextReveal text="Featured" delay={0.05} />{' '}
            <TextReveal
              text="Projects"
              delay={0.16}
              wordClassName="font-serif font-normal italic text-emerald-shimmer"
            />
          </h2>
        </div>

        {/* Filter Pills with layoutId */}
        <div className="flex flex-wrap gap-1 rounded-full border border-[#4ade94]/22 bg-[#08130e]/90 p-1.5 backdrop-blur-md lg:flex-nowrap">
          {PROJECT_CATEGORIES.map((cat) => {
            const active = category === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`relative whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active ? 'text-white' : 'text-[#9cb5a6] hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full border border-[#4ade94]/60 bg-[#0e3422]/90 shadow-[0_0_16px_-4px_rgba(74,222,148,0.5)]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            )
          })}
        </div>
      </motion.div>

      {/* Cards Grid */}
      <motion.div
        layout
        className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project, idx) => (
            <motion.article
              layout
              key={project.id}
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.38, delay: idx * 0.04 }}
              whileHover={{ y: -6 }}
              className="flex"
            >
              <SpotlightCard
                onClick={() => setSelected(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setSelected(project)}
                className="group flex h-full w-full cursor-pointer flex-col justify-between rounded-3xl p-6 transition-shadow duration-300 hover:shadow-[0_24px_60px_-25px_rgba(34,139,34,0.45)]"
              >
                {/* Top visual ribbon */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b ${project.accent} opacity-70 transition-opacity duration-300 group-hover:opacity-100`}
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium ${
                        project.status === 'Flagship Build' || project.status === 'Live on Vercel'
                          ? 'border-[#ff8b7b]/45 bg-[#2d1512]/70 text-[#ffcfc7]'
                          : 'border-[#228B22]/45 bg-[#103218]/65 text-[#b2f2c4]'
                      }`}
                    >
                      <FolderGit2
                        className={`h-3 w-3 ${
                          project.status === 'Flagship Build' || project.status === 'Live on Vercel'
                            ? 'text-[#ff8b7b]'
                            : 'text-[#7be098]'
                        }`}
                      />
                      {project.status}
                    </span>
                    <span className="font-mono text-[11px] text-[#8fa193]">{project.year}</span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold leading-snug text-[#eef3ef] transition-colors group-hover:text-[#b2f2c4]">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#a1b2a5] line-clamp-3">
                    {project.summary}
                  </p>
                </div>

                <div className="relative z-10 mt-6">
                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="rounded-lg border border-[#2b362f] bg-[#141916]/85 px-2.5 py-1 font-mono text-[10px] text-[#c3d2c7]"
                      >
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 4 && (
                      <span className="rounded-lg border border-[#2b362f] bg-[#141916]/60 px-2 py-1 font-mono text-[10px] text-[#7be098]">
                        +{project.tech.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Footer action bar */}
                  <div className="mt-5 flex items-center justify-between border-t border-[#262e2a] pt-4 text-xs">
                    <span className="font-mono text-[11px] text-[#7be098]">
                      Inspect details →
                    </span>
                    <div
                      className="flex items-center gap-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} on GitHub`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#2e3a32] bg-[#161b18] text-[#c7d6cb] transition-colors hover:border-[#228B22] hover:text-[#7be098]"
                      >
                        <Github className="h-3.5 w-3.5" />
                      </a>
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} live preview`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#228B22]/55 bg-[#103218]/65 text-[#b2f2c4] transition-colors hover:bg-[#228B22] hover:text-white"
                        >
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Deep-Dive Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="card-charcoal relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#2f3e34] p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project modal"
                className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#2e3a32] bg-[#161b18] text-[#b8c9bc] transition-colors hover:border-[#228B22] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-flex items-center gap-2 rounded-full border border-[#228B22]/50 bg-[#103218]/65 px-3 py-1 font-mono text-[11px] text-[#b2f2c4]">
                {selected.category} · {selected.metrics}
              </span>

              <h3 className="mt-4 pr-10 font-display text-2xl font-bold text-[#eef3ef] sm:text-3xl">
                {selected.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#b2c2b6] sm:text-[15px]">
                {selected.summary}
              </p>

              <div className="mt-6 rounded-2xl border border-[#26322b] bg-[#131815]/90 p-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#7be098]">
                  Engineering Highlights
                </p>
                <ul className="mt-3 space-y-2.5">
                  {selected.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-[#d2dfd5]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4bc467]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {selected.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-[#2b382f] bg-[#19201c] px-3 py-1 font-mono text-xs text-[#c7d6cb]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3 border-t border-[#262e2a] pt-5">
                <a
                  href={selected.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-forest inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
                >
                  <Github className="h-4 w-4" />
                  <span>View Source on GitHub</span>
                </a>
                {selected.live && (
                  <a
                    href={selected.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#2f3e34] bg-[#19201c] px-5 py-2.5 text-sm font-medium text-[#eef3ef] transition-colors hover:border-[#228B22] hover:bg-[#103218]/45"
                  >
                    <ExternalLink className="h-4 w-4 text-[#7be098]" />
                    <span>Open Live App</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
