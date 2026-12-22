import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { FALLBACK_REPOS, PROFILE } from './data/profile'
import ForestCanvas from './components/ForestCanvas'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import AboutBento from './components/AboutBento'
import Projects from './components/Projects'
import GitHubExplorer from './components/GitHubExplorer'
import CapabilitiesTimeline from './components/CapabilitiesTimeline'
import ContactFooter from './components/ContactFooter'

export default function App() {
  const [stats, setStats] = useState(PROFILE.fallbackStats)
  const [repos, setRepos] = useState(FALLBACK_REPOS)
  const [isLive, setIsLive] = useState(false)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  useEffect(() => {
    const controller = new AbortController()

    async function loadGitHub() {
      try {
        const [profileRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PROFILE.username}`, {
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${PROFILE.username}/repos?per_page=30&sort=updated`,
            { signal: controller.signal }
          ),
        ])

        if (profileRes.ok) {
          const data = await profileRes.json()
          if (typeof data.public_repos === 'number') {
            setStats({
              public_repos: data.public_repos,
              followers: data.followers ?? PROFILE.fallbackStats.followers,
              following: data.following ?? PROFILE.fallbackStats.following,
            })
            setIsLive(true)
          }
        }

        if (reposRes.ok) {
          const list = await reposRes.json()
          if (Array.isArray(list) && list.length > 0) {
            setRepos(list)
            setIsLive(true)
          }
        }
      } catch {
        // Fallback snapshot stays active gracefully
      }
    }

    loadGitHub()
    return () => controller.abort()
  }, [])

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#050a08] text-[#eef5f0]">
      {/* Scroll-Linked Emerald to Coral Top Beam */}
      <motion.div
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="fixed inset-x-0 top-0 z-[60] h-[2.5px] bg-gradient-to-r from-[#124729] via-[#4ade94] to-[#ff6f5e] shadow-[0_0_14px_rgba(255,111,94,0.55)]"
      />

      {/* Ambient Subtle Grid & Grain */}
      <div
        aria-hidden="true"
        className="bg-grid-forest pointer-events-none fixed inset-0 z-0 opacity-65"
      />
      <div
        aria-hidden="true"
        className="bg-noise pointer-events-none fixed inset-0 z-0 opacity-[0.025]"
      />

      {/* Ambient Emerald Constellation Canvas */}
      <ForestCanvas />

      {/* Minimalist Floating Navbar */}
      <Navbar />

      {/* Main Content */}
      <main>
        <Hero stats={stats} />
        <Marquee />
        <AboutBento stats={stats} />
        <Projects />
        <GitHubExplorer repos={repos} isLive={isLive} />
        <CapabilitiesTimeline />
      </main>

      <ContactFooter />
    </div>
  )
}
