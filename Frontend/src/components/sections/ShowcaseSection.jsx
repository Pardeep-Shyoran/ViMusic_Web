import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  Lock,
  PictureInPicture2,
  SlidersHorizontal,
  Smartphone,
  X,
  ZoomIn,
} from 'lucide-react'
import { APP_SCREENSHOTS } from '../../data/features'
import { useThemeStore } from '../../store/useThemeStore'
import { GlassCard } from '../ui/GlassCard'
import { EqualizerMockup, LockscreenMockup, PipMockup } from '../mockups/SpotlightMockups'

const SPRING = { type: 'spring', stiffness: 380, damping: 32 }

const SCREENSHOTS = APP_SCREENSHOTS

const MODES = [
  { id: 'screens', label: 'Real App Screens', icon: Smartphone },
  { id: 'controls', label: 'Interactive Controls', icon: SlidersHorizontal },
]

const SPOTLIGHT_TABS = [
  {
    id: 'lockscreen',
    label: 'Lockscreen Player',
    icon: Lock,
    title: 'Full-screen Lockscreen Player',
    description:
      'Control playback directly from the lock screen with the asymmetric Modern transport layout, animated wavy seekbar, and quick-access bottom actions.',
    highlights: [
      'Two-row transport with generous thumb targets',
      'Live wavy seekbar synced to play/pause state',
      'Swipe up to unlock without leaving your queue',
    ],
    Component: LockscreenMockup,
  },
  {
    id: 'pip',
    label: 'Picture-in-Picture',
    icon: PictureInPicture2,
    title: 'Floating Picture-in-Picture',
    description:
      'Keep album art, live lyric lines, and playback controls floating neatly in a compact 1:1 window while multitasking across Android.',
    highlights: [
      'Compact 1:1 draggable PiP window',
      'Displays live synchronized lyric line on the go',
      'Instant pause, skip, and return to full player',
    ],
    Component: PipMockup,
  },
  {
    id: 'eq',
    label: 'EQ & Speed',
    icon: SlidersHorizontal,
    title: 'Equalizer, Speed & Volume Boost',
    description:
      'Dial in your headphones or speaker setup with a responsive 5-band equalizer, presets, independent speed and pitch controls, and loudness boost.',
    highlights: [
      'Interactive 5-band EQ with instant visual feedback',
      'Playback speed control from 0.25x to 2.50x',
      'Independent pitch shift and volume boost sliders',
    ],
    Component: EqualizerMockup,
  },
]

export function ShowcaseSection() {
  const [mode, setMode] = useState('screens')
  const [spotlightTab, setSpotlightTab] = useState('lockscreen')
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const stripRef = useRef(null)
  const accent = useThemeStore((s) => s.accent)
  const primary = accent?.primary || '#e09a97'
  const pillBg = accent?.pillBg || '#8e4848'

  const activeSpotlight = SPOTLIGHT_TABS.find((t) => t.id === spotlightTab) || SPOTLIGHT_TABS[0]
  const ActiveMockup = activeSpotlight.Component
  const activeShot = lightboxIndex !== null ? SCREENSHOTS[lightboxIndex] : null

  const updateScrollState = useCallback(() => {
    const el = stripRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 8)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8)
  }, [])

  const scrollStrip = (direction) => {
    const el = stripRef.current
    if (!el) return
    const delta = Math.max(280, Math.round(el.clientWidth * 0.72)) * direction
    el.scrollBy({ left: delta, behavior: 'smooth' })
  }

  useEffect(() => {
    if (mode !== 'screens') return undefined
    updateScrollState()
    const el = stripRef.current
    if (!el) return undefined
    el.addEventListener('scroll', updateScrollState, { passive: true })
    window.addEventListener('resize', updateScrollState)
    return () => {
      el.removeEventListener('scroll', updateScrollState)
      window.removeEventListener('resize', updateScrollState)
    }
  }, [mode, updateScrollState])

  useEffect(() => {
    if (lightboxIndex === null) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null)
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % SCREENSHOTS.length))
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + SCREENSHOTS.length) % SCREENSHOTS.length
        )
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [lightboxIndex])

  return (
    <section
      id="showcase"
      aria-labelledby="showcase-heading"
      className="relative px-4 py-20 sm:px-6 md:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0.96, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={SPRING}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-[11px] font-semibold tracking-[0.2em] text-[var(--text-secondary)]/80 uppercase">
            Screenshots &amp; Controls
          </p>
          <h2
            id="showcase-heading"
            className="mt-3 text-balance text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl"
          >
            Inside ViMusic
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-[var(--text-secondary)]">
            Real Android screens from everyday listening — plus interactive previews of lockscreen,
            PiP, and audio tuning controls.
          </p>
        </motion.div>

        {/* Elastic mode switcher */}
        <div className="mt-10 flex justify-center">
          <div
            role="tablist"
            aria-label="Showcase view"
            className="glass-pill inline-flex flex-wrap items-center justify-center gap-1 rounded-full p-1.5"
          >
            {MODES.map((item) => {
              const Icon = item.icon
              const isActive = mode === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setMode(item.id)}
                  className={`relative flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="showcase-mode-pill"
                      transition={SPRING}
                      className="absolute inset-0 rounded-full"
                      style={{
                        backgroundColor: pillBg,
                        boxShadow: `0 6px 20px -6px ${accent?.glow || 'rgba(142,72,72,0.45)'}`,
                      }}
                    />
                  )}
                  <Icon className="relative z-10 h-4 w-4" />
                  <span className="relative z-10">{item.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {mode === 'screens' ? (
            <motion.div
              key="screens"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={SPRING}
              className="relative mt-10"
            >
              {/* Strip header with scroll controls */}
              <div className="mb-5 flex items-center justify-between gap-4 px-1">
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  Swipe or scroll to browse all {SCREENSHOTS.length} screens · Click any phone to
                  zoom
                </p>
                <div className="hidden items-center gap-2 sm:flex">
                  <button
                    type="button"
                    onClick={() => scrollStrip(-1)}
                    disabled={!canScrollLeft}
                    aria-label="Scroll screenshots left"
                    className="glass-pill flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-primary)] transition hover:bg-white/[0.12] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollStrip(1)}
                    disabled={!canScrollRight}
                    aria-label="Scroll screenshots right"
                    className="glass-pill flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-primary)] transition hover:bg-white/[0.12] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Horizontal snap-scroll phone strip */}
              <div className="relative">
                {/* Soft edge fade masks */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[var(--surface-bg)] to-transparent transition-opacity duration-300 sm:w-14 ${
                    canScrollLeft ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[var(--surface-bg)] to-transparent transition-opacity duration-300 sm:w-14 ${
                    canScrollRight ? 'opacity-100' : 'opacity-0'
                  }`}
                />

                <div
                  ref={stripRef}
                  className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-1 pt-2 pb-6 [scrollbar-width:none] sm:gap-6 [&::-webkit-scrollbar]:hidden"
                >
                  {SCREENSHOTS.map((shot, idx) => (
                    <motion.button
                      key={shot.id || shot.src || idx}
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      whileHover={{ y: -6 }}
                      transition={SPRING}
                      className="group flex w-[228px] shrink-0 snap-start flex-col items-center text-left focus-visible:outline-none sm:w-[248px] lg:w-[264px]"
                    >
                      {/* Slim bezel phone frame — true 9:20 aspect so bottom bars never crop */}
                      <div className="relative w-full overflow-hidden rounded-[30px] border border-white/[0.14] bg-black/80 p-1.5 shadow-[0_24px_56px_-18px_rgba(0,0,0,0.75)] ring-1 ring-white/[0.05] transition duration-300 group-hover:border-white/[0.26] group-focus-visible:ring-2 group-focus-visible:ring-white/40">
                        <div className="relative aspect-[9/20] w-full overflow-hidden rounded-[24px] bg-black">
                          <img
                            src={shot.src}
                            alt={shot.title}
                            loading={idx < 4 ? 'eager' : 'lazy'}
                            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                          />
                          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/28">
                            <span className="flex h-10 w-10 scale-90 items-center justify-center rounded-full bg-black/65 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                              <ZoomIn className="h-4 w-4" />
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-3.5 w-full px-1">
                        <div className="flex items-center gap-2">
                          <span
                            className="font-mono text-[10px] font-semibold tracking-wider"
                            style={{ color: primary }}
                          >
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                            {shot.title}
                          </p>
                        </div>
                        {shot.caption && (
                          <p className="mt-0.5 truncate pl-6 text-xs text-[var(--text-muted)]">
                            {shot.caption}
                          </p>
                        )}
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="controls"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={SPRING}
              className="mt-10"
            >
              {/* Spotlight sub-tabs */}
              <div className="mb-8 flex justify-center">
                <div
                  role="tablist"
                  aria-label="Interactive control previews"
                  className="tonal-surface inline-flex flex-wrap items-center justify-center gap-1 rounded-2xl p-1 sm:rounded-full"
                >
                  {SPOTLIGHT_TABS.map((tab) => {
                    const Icon = tab.icon
                    const isActive = spotlightTab === tab.id
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setSpotlightTab(tab.id)}
                        className={`relative flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                          isActive ? 'text-white' : 'text-[#c4b5b2]/80 hover:text-[#f6f1ef]'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="spotlight-sub-pill"
                            transition={SPRING}
                            className="absolute inset-0 rounded-full bg-white/[0.12]"
                          />
                        )}
                        <Icon
                          className="relative z-10 h-4 w-4"
                          style={{ color: isActive ? primary : undefined }}
                        />
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <GlassCard className="overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSpotlight.id}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={SPRING}
                    className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
                  >
                    <div className="order-2 lg:order-1 lg:col-span-5">
                      <p className="text-[11px] font-semibold tracking-[0.18em] text-[var(--text-secondary)]/75 uppercase">
                        Interactive Preview
                      </p>
                      <h3 className="mt-2.5 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                        {activeSpotlight.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                        {activeSpotlight.description}
                      </p>

                      <ul className="mt-6 space-y-3">
                        {activeSpotlight.highlights.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-3 text-sm text-[var(--text-primary)]/90"
                          >
                            <span
                              className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                              style={{ backgroundColor: primary }}
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="order-1 flex justify-center lg:order-2 lg:col-span-7">
                      <div className="w-full max-w-lg">
                        <ActiveMockup />
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Lightbox modal */}
      <AnimatePresence>
        {activeShot && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeShot.title}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xl sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={SPRING}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative flex max-h-[92vh] w-full max-w-3xl flex-col items-center gap-4 rounded-3xl p-4 shadow-2xl sm:p-6"
            >
              <div className="flex w-full items-center justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="truncate text-base font-semibold text-[#f6f1ef] sm:text-lg">
                    {activeShot.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#c4b5b2]">
                    {activeShot.caption ? `${activeShot.caption} · ` : ''}
                    <span className="font-mono">
                      {lightboxIndex + 1} / {SCREENSHOTS.length}
                    </span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close preview"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/[0.08] text-[#f6f1ef] transition hover:bg-white/[0.16]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative flex w-full flex-1 items-center justify-center overflow-hidden">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex - 1 + SCREENSHOTS.length) % SCREENSHOTS.length)
                  }
                  aria-label="Previous screenshot"
                  className="absolute left-1 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-md transition hover:bg-black/85 sm:left-2"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <img
                  src={activeShot.src}
                  alt={activeShot.title}
                  className="max-h-[70vh] w-auto rounded-2xl object-contain shadow-2xl"
                />

                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % SCREENSHOTS.length)}
                  aria-label="Next screenshot"
                  className="absolute right-1 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-md transition hover:bg-black/85 sm:right-2"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default ShowcaseSection
