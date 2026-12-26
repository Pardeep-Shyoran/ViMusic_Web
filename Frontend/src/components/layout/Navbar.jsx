import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { Menu, Moon, Sparkles, Star, X } from 'lucide-react'
import vimusicIcon from '../../assets/vimusic-icon.png'
import { useThemeStore } from '../../store/useThemeStore'
import { useReleaseStore } from '../../store/useReleaseStore'
import { ThemeControls } from '../ui/ThemeControls'

const NAV_ITEMS = [
  { id: 'home', label: 'Home', to: '/' },
  { id: 'features', label: 'Features', to: '/#features' },
  { id: 'download', label: 'Download', to: '/download' },
  { id: 'changelog', label: 'Changelog', to: '/changelog' },
]

function GitHubIcon({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.95 10.95 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}

function formatStarCount(count) {
  if (!Number.isFinite(count) || count < 0) return '—'
  if (count >= 1000) return `${(count / 1000).toFixed(1).replace(/\.0$/, '')}k`
  return String(count)
}

export function Navbar() {
  const location = useLocation()
  const routeKey = `${location.pathname}${location.hash}`
  const [openMenuKey, setOpenMenuKey] = useState(null)
  const mobileOpen = openMenuKey === routeKey
  const [scrolled, setScrolled] = useState(false)

  const surface = useThemeStore((s) => s.surface)
  const glassMode = useThemeStore((s) => s.glassMode)
  const accent = useThemeStore((s) => s.accent)
  const toggleSurface = useThemeStore((s) => s.toggleSurface)
  const repoMeta = useReleaseStore((s) => s.repoMeta)

  const isAmoled = surface === 'amoled'
  const isGlass = glassMode === 'glass'
  const accentPrimary = accent?.primary || '#e09a97'
  const accentPillBg = accent?.pillBg || '#8e4848'
  const accentGlow = accent?.glow || 'rgba(142, 72, 72, 0.35)'
  const repoUrl = repoMeta?.html_url || 'https://github.com/Pardeep-Shyoran/ViMusic'
  const stars = formatStarCount(repoMeta?.stargazers_count)

  const activeId = (() => {
    if (location.pathname === '/download') return 'download'
    if (location.pathname === '/changelog') return 'changelog'
    if (location.pathname === '/' && location.hash === '#features') return 'features'
    return 'home'
  })()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const shellClasses = isGlass
    ? [
        'glass-panel border',
        scrolled
          ? 'bg-[var(--nav-scrolled-bg)] border-[#fff4ee]/[0.14]'
          : isAmoled
            ? 'bg-[#fff4ee]/[0.05] border-[#fff4ee]/[0.11]'
            : 'bg-[#fff4ee]/[0.065] border-[#fff4ee]/[0.11]',
      ].join(' ')
    : 'solid-panel border bg-[var(--solid-bg)] border-[#fff4ee]/[0.13]'

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-3 py-2 transition-all duration-300 sm:px-4 ${shellClasses}`}
      >
        {/* Brand */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 rounded-full pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fff4ee]/40"
        >
          <span className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-xl ring-1 ring-[#fff4ee]/15 transition-transform duration-300 group-hover:scale-105">
            <img
              src={vimusicIcon}
              alt="ViMusic logo"
              className="h-full w-full object-cover"
              draggable={false}
            />
          </span>
          <span className="text-sm font-bold tracking-tight text-[#f6f1ef] sm:text-[15px]">
            ViMusic
          </span>
        </Link>

        {/* Desktop nav links */}
        <div className="hidden items-center gap-1 rounded-full bg-[#fff4ee]/[0.045] p-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id
            return (
              <Link
                key={item.id}
                to={item.to}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fff4ee]/40 sm:text-[13px] ${
                  isActive ? 'text-[#f6f1ef]' : 'text-[#c4b5b2] hover:text-[#f6f1ef]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border"
                    style={{
                      backgroundColor: `${accentPillBg}88`,
                      borderColor: `${accentPrimary}44`,
                      boxShadow: `inset 0 1px 0 rgba(255,248,244,0.22), 0 0 18px ${accentGlow}`,
                    }}
                  />
                )}
                {item.label}
              </Link>
            )
          })}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggleSurface}
            aria-label={`Toggle AMOLED mode (currently ${isAmoled ? 'AMOLED' : 'Dark'})`}
            aria-pressed={isAmoled}
            title={isAmoled ? 'Switch to warm Dark surface' : 'Switch to pure AMOLED black'}
            className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fff4ee]/40 ${
              isAmoled
                ? 'border-[#fff4ee]/25 bg-[#fff4ee]/[0.14] text-[#f6f1ef]'
                : 'border-[#fff4ee]/10 bg-[#fff4ee]/[0.06] text-[#c4b5b2] hover:border-[#fff4ee]/20 hover:bg-[#fff4ee]/[0.12] hover:text-[#f6f1ef]'
            }`}
          >
            {isAmoled ? (
              <Sparkles className="h-3.5 w-3.5" style={{ color: accentPrimary }} />
            ) : (
              <Moon className="h-3.5 w-3.5" />
            )}
          </button>

          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-8 items-center gap-1.5 rounded-full border border-[#fff4ee]/12 bg-[#fff4ee]/[0.07] px-3 text-xs font-medium text-[#f6f1ef]/90 transition-all duration-200 hover:border-[#fff4ee]/25 hover:bg-[#fff4ee]/[0.13] hover:text-[#f6f1ef] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fff4ee]/40 sm:inline-flex"
            aria-label={`View ViMusic on GitHub (${stars} stars)`}
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">GitHub</span>
            <span className="inline-flex items-center gap-0.5 rounded-full bg-[#fff4ee]/[0.08] px-1.5 py-0.5 font-mono text-[11px] tabular-nums text-[#f6f1ef]/85">
              <Star className="h-2.5 w-2.5" style={{ fill: accentPrimary, color: accentPrimary }} />
              {stars}
            </span>
          </a>

          <button
            type="button"
            onClick={() => setOpenMenuKey((prev) => (prev === routeKey ? null : routeKey))}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#fff4ee]/10 bg-[#fff4ee]/[0.06] text-[#f6f1ef]/85 transition-colors hover:bg-[#fff4ee]/[0.12] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fff4ee]/40 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className={`mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl p-4 md:hidden ${shellClasses}`}
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id
                return (
                  <Link
                    key={item.id}
                    to={item.to}
                    onClick={() => setOpenMenuKey(null)}
                    className={`flex items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'border text-[#f6f1ef]'
                        : 'text-[#c4b5b2] hover:bg-[#fff4ee]/[0.07] hover:text-[#f6f1ef]'
                    }`}
                    style={
                      isActive
                        ? {
                            backgroundColor: `${accentPillBg}55`,
                            borderColor: `${accentPrimary}44`,
                          }
                        : undefined
                    }
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: accentPrimary }}
                      />
                    )}
                  </Link>
                )
              })}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#fff4ee]/10 pt-3">
              <ThemeControls compact />
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#fff4ee]/12 bg-[#fff4ee]/[0.07] px-3 py-1.5 text-xs font-medium text-[#f6f1ef]/90 hover:bg-[#fff4ee]/[0.14]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
                <span className="inline-flex items-center gap-0.5 font-mono text-[11px] text-[#c4b5b2]">
                  <Star
                    className="h-2.5 w-2.5"
                    style={{ fill: accentPrimary, color: accentPrimary }}
                  />
                  {stars}
                </span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
