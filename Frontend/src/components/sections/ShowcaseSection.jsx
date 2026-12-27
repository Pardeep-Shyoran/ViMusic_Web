import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  Lock,
  Pause,
  PictureInPicture2,
  Play,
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

function getWrappedOffset(index, activeIndex, total) {
  let diff = index - activeIndex
  const half = Math.floor(total / 2)
  if (diff > half) diff -= total
  if (diff < -half) diff += total
  return diff
}

function useCarouselSpacing() {
  const [tier, setTier] = useState('lg')

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth
      if (w < 640) setTier('sm')
      else if (w < 1024) setTier('md')
      else setTier('lg')
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  if (tier === 'sm') return { step1: 148, step2: 245, showOuter: false }
  if (tier === 'md') return { step1: 225, step2: 390, showOuter: true }
  return { step1: 268, step2: 472, showOuter: true }
}

export function ShowcaseSection() {
  const [mode, setMode] = useState('screens')
  const [spotlightTab, setSpotlightTab] = useState('lockscreen')
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [isHovered, setIsHovered] = useState(false)
  const accent = useThemeStore((s) => s.accent)
  const primary = accent?.primary || '#e09a97'
  const pillBg = accent?.pillBg || '#8e4848'
  const { step1, step2, showOuter } = useCarouselSpacing()

  const activeSpotlight = SPOTLIGHT_TABS.find((t) => t.id === spotlightTab) || SPOTLIGHT_TABS[0]
  const ActiveMockup = activeSpotlight.Component
  const activeShot = lightboxIndex !== null ? SCREENSHOTS[lightboxIndex] : null
  const currentCarouselShot = SCREENSHOTS[activeIndex] || SCREENSHOTS[0]

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % SCREENSHOTS.length)
  }, [])

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + SCREENSHOTS.length) % SCREENSHOTS.length)
  }, [])

  useEffect(() => {
    if (mode !== 'screens' || !isAutoPlaying || isHovered || lightboxIndex !== null) {
      return undefined
    }
    const timer = window.setInterval(goNext, 3400)
    return () => window.clearInterval(timer)
  }, [mode, isAutoPlaying, isHovered, lightboxIndex, goNext])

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
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              {/* 3D Curved Phone Coverflow Stage */}
              <motion.div
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.12}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -45 || info.velocity.x < -300) goNext()
                  else if (info.offset.x > 45 || info.velocity.x > 300) goPrev()
                }}
                className="relative flex h-[520px] w-full cursor-grab items-center justify-center overflow-hidden select-none active:cursor-grabbing sm:h-[580px] lg:h-[600px]"
                style={{ perspective: '1200px' }}
              >
                {/* Soft radial backdrop glow behind center phone */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-[420px] w-[420px] rounded-full opacity-35 blur-3xl transition-colors duration-700"
                  style={{
                    background: `radial-gradient(circle, ${pillBg} 0%, transparent 70%)`,
                  }}
                />

                {/* Soft left/right viewport edge fades */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 z-20 w-12 bg-gradient-to-r from-[var(--surface-bg)] to-transparent sm:w-28 lg:w-36"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 z-20 w-12 bg-gradient-to-l from-[var(--surface-bg)] to-transparent sm:w-28 lg:w-36"
                />

                {/* Floating side arrows */}
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous screenshot"
                  className="glass-pill absolute left-2 z-40 flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-primary)] transition hover:scale-105 hover:bg-white/[0.14] sm:left-4 sm:h-11 sm:w-11"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next screenshot"
                  className="glass-pill absolute right-2 z-40 flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-primary)] transition hover:scale-105 hover:bg-white/[0.14] sm:right-4 sm:h-11 sm:w-11"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>

                {/* Moving curved carousel cards */}
                <div
                  className="relative flex h-full w-full items-center justify-center"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {SCREENSHOTS.map((shot, idx) => {
                    const offset = getWrappedOffset(idx, activeIndex, SCREENSHOTS.length)
                    const abs = Math.abs(offset)
                    const isCenter = offset === 0
                    const isVisible = showOuter ? abs <= 2 : abs <= 1

                    let x = 0
                    let rotateY = 0
                    let scale = 1
                    let opacity = 1
                    let zIndex = 30

                    if (offset === -1) {
                      x = -step1
                      rotateY = 18
                      scale = 0.84
                      opacity = 0.72
                      zIndex = 20
                    } else if (offset === 1) {
                      x = step1
                      rotateY = -18
                      scale = 0.84
                      opacity = 0.72
                      zIndex = 20
                    } else if (offset === -2) {
                      x = -step2
                      rotateY = 30
                      scale = 0.68
                      opacity = showOuter ? 0.36 : 0
                      zIndex = 10
                    } else if (offset === 2) {
                      x = step2
                      rotateY = -30
                      scale = 0.68
                      opacity = showOuter ? 0.36 : 0
                      zIndex = 10
                    } else if (offset < -2) {
                      x = -step2 - 120
                      rotateY = 36
                      scale = 0.58
                      opacity = 0
                      zIndex = 5
                    } else if (offset > 2) {
                      x = step2 + 120
                      rotateY = -36
                      scale = 0.58
                      opacity = 0
                      zIndex = 5
                    }

                    return (
                      <motion.button
                        key={shot.id || shot.src || idx}
                        type="button"
                        onClick={() => {
                          if (isCenter) setLightboxIndex(idx)
                          else setActiveIndex(idx)
                        }}
                        aria-label={
                          isCenter ? `Zoom ${shot.title}` : `Show ${shot.title} in center`
                        }
                        initial={false}
                        animate={{ x, rotateY, scale, opacity }}
                        transition={{ type: 'spring', stiffness: 260, damping: 28, mass: 0.9 }}
                        style={{
                          zIndex,
                          pointerEvents: isVisible ? 'auto' : 'none',
                          transformOrigin: 'center center',
                        }}
                        className={`group absolute aspect-[9/20] w-[224px] overflow-hidden bg-black shadow-[0_28px_65px_-20px_rgba(0,0,0,0.85)] focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:outline-none sm:w-[248px] lg:w-[258px] ${
                          isCenter
                            ? 'rounded-[29px] sm:rounded-[30px]'
                            : 'rounded-[24px] border border-white/[0.14]'
                        }`}
                      >
                        <img
                          src={shot.src}
                          alt={shot.title}
                          draggable={false}
                          loading={abs <= 2 ? 'eager' : 'lazy'}
                          decoding="async"
                          className="h-full w-full object-cover object-top"
                        />
                        {isCenter && (
                          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/25">
                            <span className="flex h-11 w-11 scale-90 items-center justify-center rounded-full bg-black/65 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                              <ZoomIn className="h-4 w-4" />
                            </span>
                          </div>
                        )}
                      </motion.button>
                    )
                  })}
                </div>

                {/* Fixed central phone bezel frame — box-content matches exact inner screen size */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute z-30 box-content aspect-[9/20] w-[224px] rounded-[36px] border-[7px] border-[#1b1b1e] shadow-[0_32px_80px_-12px_rgba(0,0,0,0.9)] ring-1 ring-white/[0.22] sm:w-[248px] sm:rounded-[38px] sm:border-[8px] lg:w-[258px]"
                >
                  {/* Inner hairline glass rim */}
                  <div className="absolute inset-0 rounded-[29px] ring-1 ring-inset ring-white/[0.12] sm:rounded-[30px]" />
                  {/* Subtle top punch-hole camera */}
                  <span className="absolute top-2 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-black/90 ring-1 ring-white/15" />
                </div>
              </motion.div>

              {/* Active screen info + controls + indicator pills */}
              <div className="mt-4 flex flex-col items-center gap-4 text-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentCarouselShot.id || activeIndex}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="flex flex-col items-center gap-1"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="font-mono text-xs font-semibold tracking-wider"
                        style={{ color: primary }}
                      >
                        {String(activeIndex + 1).padStart(2, '0')} /{' '}
                        {String(SCREENSHOTS.length).padStart(2, '0')}
                      </span>
                      <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                        {currentCarouselShot.title}
                      </h3>
                    </div>
                    {currentCarouselShot.caption && (
                      <p className="max-w-md text-xs text-[var(--text-secondary)] sm:text-sm">
                        {currentCarouselShot.caption}
                      </p>
                    )}
                  </motion.div>
                </AnimatePresence>

                <div className="flex items-center gap-3">
                  {/* Clickable elastic dot indicators (24px+ touch targets) */}
                  <div
                    role="tablist"
                    aria-label="Choose screenshot"
                    className="glass-pill flex items-center gap-0 rounded-full px-1.5 py-1"
                  >
                    {SCREENSHOTS.map((shot, idx) => {
                      const active = idx === activeIndex
                      return (
                        <button
                          key={shot.id || shot.src || idx}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          aria-label={`View ${shot.title}`}
                          onClick={() => setActiveIndex(idx)}
                          className="flex h-6 min-w-6 cursor-pointer items-center justify-center rounded-full px-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                        >
                          <span
                            aria-hidden="true"
                            className="h-2 rounded-full transition-all duration-300"
                            style={{
                              width: active ? 22 : 7,
                              backgroundColor: active ? primary : 'rgba(255,255,255,0.24)',
                            }}
                          />
                        </button>
                      )
                    })}
                  </div>

                  {/* Play / Pause auto-rotation toggle */}
                  <button
                    type="button"
                    onClick={() => setIsAutoPlaying((prev) => !prev)}
                    aria-label={isAutoPlaying ? 'Pause slideshow' : 'Play slideshow'}
                    aria-pressed={isAutoPlaying}
                    className="glass-pill flex h-8 w-8 items-center justify-center rounded-full text-[var(--text-primary)] transition hover:bg-white/[0.14]"
                  >
                    {isAutoPlaying ? (
                      <Pause className="h-3.5 w-3.5" />
                    ) : (
                      <Play className="h-3.5 w-3.5 translate-x-[1px]" />
                    )}
                  </button>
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
