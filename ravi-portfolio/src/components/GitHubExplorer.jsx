import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Github,
  Search,
  Star,
  GitFork,
  ArrowUpRight,
  Radio,
  ExternalLink,
} from 'lucide-react'
import { LANGUAGE_COLORS, PROFILE } from '../data/profile'
import SpotlightCard from './SpotlightCard'
import { TextReveal } from './TextReveal'

function formatRelativeDate(dateStr) {
  try {
    const d = new Date(dateStr)
    return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
  } catch {
    return ''
  }
}

export default function GitHubExplorer({ repos, isLive }) {
  const [query, setQuery] = useState('')
  const [lang, setLang] = useState('All')

  const languages = useMemo(() => {
    const set = new Set()
    repos.forEach((r) => {
      if (r.language) set.add(r.language)
    })
    return ['All', ...Array.from(set).slice(0, 6)]
  }, [repos])

  const filtered = useMemo(() => {
    return repos
      .filter((r) => r.name.toLowerCase() !== PROFILE.username.toLowerCase())
      .filter((r) => (lang === 'All' ? true : r.language === lang))
      .filter((r) => {
        if (!query.trim()) return true
        const q = query.toLowerCase()
        return (
          r.name.toLowerCase().includes(q) ||
          (r.description || '').toLowerCase().includes(q) ||
          (r.language || '').toLowerCase().includes(q)
        )
      })
      .slice(0, 12)
  }, [repos, query, lang])

  return (
    <section
      id="github"
      className="relative z-10 mx-auto w-full max-w-6xl px-5 py-24 sm:px-8"
    >
      <div
        aria-hidden="true"
        className="section-watermark pointer-events-none absolute -top-2 left-1/2 -z-10 -translate-x-1/2 select-none whitespace-nowrap text-[13vw] font-semibold uppercase tracking-[0.06em] lg:text-[148px]"
      >
        GITHUB
      </div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
      >
        <div>
          <div className="flex items-center gap-2.5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#ff8b7b]">
              03 / Open Source Feed
            </p>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#ff8b7b]/40 bg-[#2d1512]/65 px-2 py-0.5 font-mono text-[10px] text-[#ffcfc7]">
              <Radio className="h-2.5 w-2.5 text-[#ff6f5e]" />
              {isLive ? 'Live GitHub API' : 'Synced Snapshot'}
            </span>
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#eef3ef] sm:text-5xl">
            <TextReveal text="GitHub" delay={0.05} />{' '}
            <TextReveal
              text="Repositories"
              delay={0.16}
              wordClassName="font-serif font-normal italic text-emerald-shimmer"
            />
          </h2>
        </div>

        <a
          href={PROFILE.githubReposUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex w-fit items-center gap-2 rounded-xl border border-[#2e3a32] bg-[#171d1a] px-4 py-2.5 text-xs font-medium text-[#d8e5db] transition-colors hover:border-[#228B22] hover:bg-[#103218]/40 hover:text-white"
        >
          <Github className="h-4 w-4 text-[#7be098]" />
          <span>View All on GitHub</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </motion.div>

      {/* Search & Language Filter Toolbar */}
      <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-[#27312b] bg-[#151a17]/85 p-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6f8274]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search repositories..."
            className="w-full rounded-xl border border-[#2c3830] bg-[#101412] py-2 pl-9 pr-3 text-xs text-[#eef3ef] placeholder-[#6f8274] outline-none transition-colors focus:border-[#228B22]"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {languages.map((l) => {
            const active = l === lang
            return (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                className={`rounded-lg border px-2.5 py-1.5 font-mono text-[11px] transition-colors ${
                  active
                    ? 'border-[#228B22] bg-[#228B22]/25 text-[#b2f2c4]'
                    : 'border-[#29332d] bg-[#131815] text-[#95a699] hover:border-[#3b4b41] hover:text-[#eef3ef]'
                }`}
              >
                {l}
              </button>
            )
          })}
        </div>
      </div>

      {/* Repo Grid */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((repo, idx) => {
          const dotColor = LANGUAGE_COLORS[repo.language] || LANGUAGE_COLORS.default
          return (
            <motion.a
              key={repo.id || repo.name}
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.035, 0.3) }}
              whileHover={{ y: -4 }}
              className="group block"
            >
              <SpotlightCard className="flex h-full flex-col justify-between rounded-2xl p-5">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="truncate font-mono text-sm font-semibold text-[#eef3ef] transition-colors group-hover:text-[#7be098]">
                      {repo.name}
                    </h3>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#6f8274] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#7be098]" />
                  </div>
                  <p className="mt-2 min-h-[36px] text-xs leading-relaxed text-[#9cad9f] line-clamp-2">
                    {repo.description || `Open-source ${repo.language || 'engineering'} repository by Ravi Kumar Pandit.`}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#242e28] pt-3 font-mono text-[11px] text-[#8fa193]">
                  <div className="flex items-center gap-3">
                    {repo.language && (
                      <span className="flex items-center gap-1.5">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: dotColor }}
                        />
                        {repo.language}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Star className="h-3 w-3" />
                      {repo.stargazers_count ?? 0}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork className="h-3 w-3" />
                      {repo.forks_count ?? 0}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {repo.homepage && (
                      <span
                        title="Live Deployment"
                        className="inline-flex items-center text-[#7be098]"
                      >
                        <ExternalLink className="h-3 w-3" />
                      </span>
                    )}
                    <span>{formatRelativeDate(repo.updated_at)}</span>
                  </div>
                </div>
              </SpotlightCard>
            </motion.a>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <div className="mt-8 rounded-2xl border border-[#2a342e] bg-[#161b18]/70 py-10 text-center">
          <p className="font-mono text-sm text-[#9cad9f]">
            No repositories match &ldquo;{query}&rdquo;. Try clearing your filter.
          </p>
        </div>
      )}
    </section>
  )
}
