import { useCallback, useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { Check, Layers, Menu, Moon, Palette, Sparkles, Star, X } from 'lucide-react'
import vimusicIcon from '../../assets/vimusic-icon.png'
import { DEMO_TRACKS } from '../../data/demoTracks'
import { useThemeStore } from '../../store/useThemeStore'
import { useReleaseStore } from '../../store/useReleaseStore'
import { ThemeControls } from '../ui/ThemeControls'

const NAV_ITEMS = [
  { id: 'home', label: 'Home', to: '/' },
  { id: 'features', label: 'Features', to: '/#features' },
  { id: 'showcase', label: 'Showcase', to: '/#showcase' },
  { id: 'download', label: 'Download', to: '/download' },
  { id: 'changelog', label: 'Changelog', to: '/changelog' },
]

const SPRING = { type: 'spring', stiffness: 420, damping: 34 }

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
  const prefersReducedMotion = useReducedMotion()

  const [openMenuKey, setOpenMenuKey] = useState(null)
  const mobileOpen = openMenuKey === routeKey
  const [appearanceKey, setAppearanceKey] = useState(null)
  const appearanceOpen = appearanceKey === routeKey
  const [hoveredId, setHoveredId] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const [scrollSection, setScrollSection] = useState('home')

  const navRef = useRef(null)
  const appearanceRef = useRef(null)

  const pointerX = useMotionValue(50)
  const pointerY = useMotionValue(50)
  const specularBg = useMotionTemplate`radial-gradient(240px circle at ${pointerX}% ${pointerY}%, rgba(255,255,255,0.14), transparent 72%)`

  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  })

  const surface = useThemeStore((s) => s.surface)
  const glassMode = useThemeStore((s) => s.glassMode)
  const accent = useThemeStore((s) => s.accent)
  const toggleSurface = useThemeStore((s) => s.toggleSurface)
  const toggleGlassMode = useThemeStore((s) => s.toggleGlassMode)
  const setTrackTheme = useThemeStore((s) => s.setTrackTheme)
  const repoMeta = useReleaseStore((s) => s.repoMeta)

  const isAmoled = surface === 'amoled'
  const isGlass = glassMode === 'glass'
  const accentName = accent?.name || 'Crimson'
  const accentPrimary = accent?.primary || '#e09a97'
  const accentPillBg = accent?.pillBg || '#8e4848'
  const accentGlow = accent?.glow || 'rgba(142, 72, 72, 0.35)'
  const repoUrl = repoMeta?.html_url || 'https://github.com/Pardeep-Shyoran/ViMusic'
  const stars = formatStarCount(repoMeta?.stargazers_count)

  const activeId = (() => {
    if (location.pathname === '/download') return 'download'
    if (location.pathname === '/changelog') return 'changelog'
    if (location.pathname === '/') {
      if (scrolled) return scrollSection
      if (location.hash === '#features') return 'features'
      if (location.hash === '#showcase') return 'showcase'
    }
    return 'home'
  })()

  // Scroll condensation + home section scroll-spy
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 32)
      if (location.pathname !== '/') return

      const probe = y + window.innerHeight * 0.32
      const showcaseEl = document.getElementById('showcase')
      const featuresEl = document.getElementById('features')

      if (showcaseEl && probe >= showcaseEl.offsetTop) {
        setScrollSection('showcase')
      } else if (featuresEl && probe >= featuresEl.offsetTop) {
        setScrollSection('features')
      } else {
        setScrollSection('home')
      }
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [location.pathname])

  // Close appearance popover on Escape or outside click
  useEffect(() => {
    if (!appearanceOpen) return undefined
    const handleKey = (e) => {
      if (e.key === 'Escape') setAppearanceKey(null)
    }
    const handleOutside = (e) => {
      if (appearanceRef.current && !appearanceRef.current.contains(e.target)) {
        setAppearanceKey(null)
      }
    }
    window.addEventListener('keydown', handleKey)
    document.addEventListener('pointerdown', handleOutside)
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.removeEventListener('pointerdown', handleOutside)
    }
  }, [appearanceOpen])

  const handlePointerMove = useCallback(
    (e) => {
      if (prefersReducedMotion || !navRef.current) return
      const rect = navRef.current.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      pointerX.set(((e.clientX - rect.left) / rect.width) * 100)
      pointerY.set(((e.clientY - rect.top) / rect.height) * 100)
    },
    [pointerX, pointerY, prefersReducedMotion]
  )

  const handleNavClick = useCallback((e, item) => {
    if (item.id === 'home' && window.location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    if (item.to.startsWith('/#') && window.location.pathname === '/') {
      const targetId = item.to.slice(2)
      const target = document.getElementById(targetId)
      if (target) {
        e.preventDefault()
        target.scrollIntoView({ behavior: 'smooth' })
      }
    }
    setOpenMenuKey(null)
  }, [])

  const shellClasses = isGlass
    ? [
        'glass-panel border',
        scrolled
          ? 'bg-[var(--nav-scrolled-bg)] border-white/[0.15]'
          : isAmoled
            ? 'bg-white/[0.05] border-white/[0.11]'
            : 'bg-white/[0.065] border-white/[0.11]',
      ].join(' ')
    : 'solid-panel border bg-[var(--solid-bg)] border-white/[0.13]'

  const popoverSurfaceStyle = isGlass
    ? {
        backgroundColor: isAmoled
          ? 'rgba(10, 10, 10, 0.84)'
          : 'color-mix(in srgb, var(--surface-elevated) 80%, transparent)',
      }
    : { backgroundColor: 'var(--solid-bg)' }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        ref={navRef}
        aria-label="Primary navigation"
        onPointerMove={handlePointerMove}
        className={`group/nav relative z-20 mx-auto flex items-center justify-between overflow-visible rounded-full transition-[max-width,padding,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled ? 'max-w-5xl px-2.5 py-1.5 sm:px-3.5' : 'max-w-6xl px-3 py-2 sm:px-4'
        } ${shellClasses}`}
      >
        {/* Subtle cursor-follow specular sheen (glass mode only) */}
        {isGlass && !prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ background: specularBg }}
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-full opacity-0 transition-opacity duration-300 group-hover/nav:opacity-100"
          />
        )}

        {/* Hairline scroll-progress indicator along bottom edge */}
        {!prefersReducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-5 bottom-0 h-[1.5px] overflow-hidden rounded-full"
          >
            <motion.div
              className="h-full origin-left rounded-full opacity-75 transition-colors duration-500"
              style={{
                scaleX: smoothProgress,
                background: `linear-gradient(90deg, ${accentPillBg}, ${accentPrimary})`,
              }}
            />
          </div>
        )}

        {/* Brand */}
        <Link
          to="/"
          onClick={(e) => handleNavClick(e, NAV_ITEMS[0])}
          className="group relative z-10 flex items-center gap-2.5 rounded-full pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
        >
          <motion.span
            whileHover={prefersReducedMotion ? undefined : { rotate: -6, scale: 1.07 }}
            whileTap={{ scale: 0.94 }}
            transition={SPRING}
            className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-xl ring-1 ring-white/15"
          >
            <img
              src={vimusicIcon}
              alt="ViMusic logo"
              className="h-full w-full object-cover"
              draggable={false}
            />
          </motion.span>
          <span className="text-sm font-bold tracking-tight text-[var(--text-primary)] sm:text-[15px]">
            ViMusic
          </span>
        </Link>

        {/* Desktop nav links with magnetic hover ghost + elastic active pill */}
        <div
          onMouseLeave={() => setHoveredId(null)}
          className="relative z-10 hidden items-center gap-0.5 rounded-full bg-white/[0.045] p-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id
            const isHovered = hoveredId === item.id && !isActive
            return (
              <Link
                key={item.id}
                to={item.to}
                aria-current={
                  isActive ? (item.to.startsWith('/#') ? 'location' : 'page') : undefined
                }
                onClick={(e) => handleNavClick(e, item)}
                onMouseEnter={() => setHoveredId(item.id)}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 sm:text-[13px] ${
                  isActive
                    ? 'text-white'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isHovered && (
                  <motion.span
                    layoutId="nav-hover-pill"
                    transition={{ type: 'spring', stiffness: 520, damping: 38 }}
                    className="pointer-events-none absolute inset-0 z-0 rounded-full bg-white/[0.08]"
                  />
                )}
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={SPRING}
                    className="pointer-events-none absolute inset-0 z-0 rounded-full border"
                    style={{
                      backgroundColor: `${accentPillBg}aa`,
                      borderColor: `${accentPrimary}4d`,
                      boxShadow: `inset 0 1px 0 rgba(255,255,255,0.24), 0 0 18px ${accentGlow}`,
                    }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            )
          })}
        </div>

        {/* Right actions */}
        <div className="relative z-10 flex items-center gap-1.5 sm:gap-2">
          {/* Interactive Appearance & Theme Popover */}
          <div ref={appearanceRef} className="relative hidden sm:block">
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => setAppearanceKey((prev) => (prev === routeKey ? null : routeKey))}
              aria-label="Open theme and appearance menu"
              aria-expanded={appearanceOpen}
              aria-haspopup="menu"
              title="Theme & appearance"
              className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 text-xs font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
                appearanceOpen
                  ? 'border-white/25 bg-white/[0.15] text-white'
                  : 'border-white/10 bg-white/[0.06] text-[var(--text-secondary)] hover:border-white/20 hover:bg-white/[0.12] hover:text-[var(--text-primary)]'
              }`}
            >
              <span
                className="h-2.5 w-2.5 rounded-full ring-1 ring-white/30 transition-colors duration-300"
                style={{ backgroundColor: accentPillBg }}
              />
              <Palette className="h-3.5 w-3.5" />
            </motion.button>

            <AnimatePresence>
              {appearanceOpen && (
                <motion.div
                  role="menu"
                  aria-label="Appearance controls"
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={SPRING}
                  style={popoverSurfaceStyle}
                  className={`absolute right-0 mt-3 w-60 overflow-hidden rounded-[24px] border border-white/[0.14] p-3.5 shadow-[0_24px_60px_-14px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.2)] ${
                    isGlass ? 'backdrop-blur-2xl' : ''
                  }`}
                >
                  <p className="px-1 text-[10px] font-semibold tracking-[0.18em] text-[var(--text-muted)] uppercase">
                    Monet Theme
                  </p>
                  <div className="mt-2 grid grid-cols-3 gap-1.5">
                    {DEMO_TRACKS.map((track) => {
                      const active = track.accent?.name === accentName
                      return (
                        <button
                          key={track.id}
                          type="button"
                          onClick={() => setTrackTheme(track)}
                          aria-pressed={active}
                          className={`group flex cursor-pointer flex-col items-center gap-1.5 rounded-2xl p-2 text-[11px] font-medium transition-colors ${
                            active
                              ? 'bg-white/[0.12] text-white'
                              : 'text-[var(--text-secondary)] hover:bg-white/[0.06] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          <span
                            className="flex h-6 w-6 items-center justify-center rounded-full ring-1 ring-white/20 transition-transform group-hover:scale-105"
                            style={{ backgroundColor: track.accent?.pillBg }}
                          >
                            {active && <Check className="h-3 w-3 text-white" />}
                          </span>
                          <span>{track.accent?.name}</span>
                        </button>
                      )
                    })}
                  </div>

                  <div className="my-3 h-px bg-white/[0.08]" />

                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={toggleSurface}
                      aria-pressed={isAmoled}
                      className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-[11px] font-medium transition-colors ${
                        isAmoled
                          ? 'bg-white/[0.14] text-white'
                          : 'bg-white/[0.05] text-[var(--text-secondary)] hover:bg-white/[0.1] hover:text-white'
                      }`}
                    >
                      {isAmoled ? (
                        <Sparkles className="h-3 w-3" style={{ color: accentPrimary }} />
                      ) : (
                        <Moon className="h-3 w-3" />
                      )}
                      <span>{isAmoled ? 'AMOLED' : 'Dark'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={toggleGlassMode}
                      aria-pressed={isGlass}
                      className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-[11px] font-medium transition-colors ${
                        isGlass
                          ? 'bg-white/[0.14] text-white'
                          : 'bg-white/[0.05] text-[var(--text-secondary)] hover:bg-white/[0.1] hover:text-white'
                      }`}
                    >
                      <Layers
                        className="h-3 w-3"
                        style={isGlass ? { color: accentPrimary } : undefined}
                      />
                      <span>{isGlass ? 'Glass' : 'Solid'}</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile quick AMOLED toggle */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={toggleSurface}
            aria-label={`Toggle AMOLED mode (currently ${isAmoled ? 'AMOLED' : 'Dark'})`}
            aria-pressed={isAmoled}
            className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 sm:hidden ${
              isAmoled
                ? 'border-white/25 bg-white/[0.14] text-white'
                : 'border-white/10 bg-white/[0.06] text-[var(--text-secondary)] hover:bg-white/[0.12] hover:text-white'
            }`}
          >
            {isAmoled ? (
              <Sparkles className="h-3.5 w-3.5" style={{ color: accentPrimary }} />
            ) : (
              <Moon className="h-3.5 w-3.5" />
            )}
          </motion.button>

          <motion.a
            whileTap={{ scale: 0.96 }}
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-8 items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.07] px-3 text-xs font-medium text-[var(--text-primary)]/90 transition-all duration-200 hover:border-white/25 hover:bg-white/[0.13] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 sm:inline-flex"
            aria-label={`View ViMusic on GitHub (${stars} stars)`}
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">GitHub</span>
            <span className="inline-flex items-center gap-0.5 rounded-full bg-white/[0.08] px-1.5 py-0.5 font-mono text-[11px] tabular-nums text-[var(--text-primary)]/85">
              <Star className="h-2.5 w-2.5" style={{ fill: accentPrimary, color: accentPrimary }} />
              {stars}
            </span>
          </motion.a>

          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => setOpenMenuKey((prev) => (prev === routeKey ? null : routeKey))}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-[var(--text-primary)]/85 transition-colors hover:bg-white/[0.12] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 md:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={mobileOpen ? 'close' : 'menu'}
                initial={{ rotate: -60, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 60, opacity: 0 }}
                transition={{ duration: 0.16 }}
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </nav>

      {/* Mobile sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpenMenuKey(null)}
              aria-hidden="true"
              className="fixed inset-0 z-10 bg-black/55 backdrop-blur-sm md:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={SPRING}
              style={
                isGlass
                  ? {
                      backgroundColor: isAmoled
                        ? 'rgba(8, 8, 8, 0.94)'
                        : 'color-mix(in srgb, var(--surface-elevated) 92%, transparent)',
                    }
                  : { backgroundColor: 'var(--solid-bg)' }
              }
              className={`relative z-20 mx-auto mt-2 max-w-6xl overflow-hidden rounded-[28px] border border-white/[0.14] p-4 shadow-[0_28px_70px_-14px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.2)] md:hidden ${
                isGlass ? 'backdrop-blur-2xl' : 'solid-panel'
              }`}
            >
              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeId === item.id
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ ...SPRING, delay: idx * 0.03 }}
                    >
                      <Link
                        to={item.to}
                        aria-current={
                          isActive ? (item.to.startsWith('/#') ? 'location' : 'page') : undefined
                        }
                        onClick={(e) => handleNavClick(e, item)}
                        className={`flex items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors ${
                          isActive
                            ? 'border text-white'
                            : 'text-[var(--text-secondary)] hover:bg-white/[0.07] hover:text-[var(--text-primary)]'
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
                    </motion.div>
                  )
                })}
              </div>

              {/* Monet Theme Swatches */}
              <div className="mt-3 border-t border-white/10 pt-3">
                <p className="mb-2 px-1 text-[10px] font-semibold tracking-[0.18em] text-[var(--text-muted)] uppercase">
                  Monet Theme
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {DEMO_TRACKS.map((track) => {
                    const active = track.accent?.name === accentName
                    return (
                      <button
                        key={track.id}
                        type="button"
                        onClick={() => setTrackTheme(track)}
                        aria-pressed={active}
                        className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl px-2.5 py-2 text-xs font-medium transition-colors ${
                          active
                            ? 'bg-white/[0.12] text-white'
                            : 'bg-white/[0.04] text-[var(--text-secondary)] hover:bg-white/[0.08]'
                        }`}
                      >
                        <span
                          className="h-2.5 w-2.5 rounded-full ring-1 ring-white/25"
                          style={{ backgroundColor: track.accent?.pillBg }}
                        />
                        <span>{track.accent?.name}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3">
                <ThemeControls compact />
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.07] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]/90 hover:bg-white/[0.14]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                  <span className="inline-flex items-center gap-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                    <Star
                      className="h-2.5 w-2.5"
                      style={{ fill: accentPrimary, color: accentPrimary }}
                    />
                    {stars}
                  </span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
