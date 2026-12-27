import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import {
  Activity,
  Album,
  CheckCircle2,
  Flame,
  Gauge,
  Home,
  ListMusic,
  Minus,
  Music,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Wifi,
} from 'lucide-react'
import { DEMO_TRACKS } from '../../data/demoTracks'
import { useThemeStore } from '../../store/useThemeStore'
import { WavySeekbar } from '../ui/WavySeekbar'

const RAIL_ITEMS = [
  { id: 'quick-picks', label: 'Quick picks', icon: Home, subtitle: 'Instant personalized mixes' },
  { id: 'songs', label: 'Songs', icon: Music, subtitle: 'Your library, sorted fluidly' },
  {
    id: 'playlists',
    label: 'Playlists',
    icon: ListMusic,
    subtitle: 'Offline & synced collections',
  },
  { id: 'albums', label: 'Albums', icon: Album, subtitle: 'Full-bleed dynamic covers' },
  { id: 'trending', label: 'Trending', icon: Flame, subtitle: 'Charts updated daily' },
]

const EQ_BANDS = [
  { id: '60', label: '60', ariaLabel: '60 Hz' },
  { id: '230', label: '230', ariaLabel: '230 Hz' },
  { id: '910', label: '910', ariaLabel: '910 Hz' },
  { id: '3.6k', label: '3.6k', ariaLabel: '3.6 kHz' },
  { id: '14k', label: '14k', ariaLabel: '14 kHz' },
]

const EQ_PRESETS = {
  Warm: [4, 3, 1, -1, -2],
  Bass: [8, 6, 1, -1, 0],
  Vocal: [-2, 1, 6, 4, 1],
  Flat: [0, 0, 0, 0, 0],
}

const SPEED_OPTIONS = [1.0, 1.25, 1.5, 2.0]

const OFFLINE_VARIANTS = [
  {
    id: 'standard',
    label: 'Standard',
    size: '4.5 MB',
    engine: 'OkHttp + Brotli',
    note: 'Smallest universal APK for daily offline listening',
  },
  {
    id: 'http3',
    label: 'HTTP/3',
    size: '17.7 MB',
    engine: 'kathttp3 / QUIC',
    note: 'Experimental QUIC transport for faster reconnects',
  },
]

function useActiveTrack() {
  const activeCover = useThemeStore((s) => s.activeCover)
  return useMemo(() => {
    const matched = DEMO_TRACKS.find((t) => t.coverImage === activeCover)
    return matched || DEMO_TRACKS[0]
  }, [activeCover])
}

function SideRailStage() {
  const containerRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const [activeRailId, setActiveRailId] = useState('quick-picks')

  const accent = useThemeStore((s) => s.accent)
  const setTrackTheme = useThemeStore((s) => s.setTrackTheme)
  const activeTrack = useActiveTrack()

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })
  const deviceY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [26, -24])

  const accentPrimary = accent?.primary || 'var(--text-primary)'
  const accentPillBg = accent?.pillBg || 'rgba(255, 255, 255, 0.18)'
  const activeRail = RAIL_ITEMS.find((r) => r.id === activeRailId) || RAIL_ITEMS[0]

  return (
    <div
      ref={containerRef}
      className="relative grid h-full w-full grid-cols-1 items-end gap-8 px-6 pt-6 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-9 lg:pt-2"
    >
      {/* Left: Interactive Liquid Glass Vertical Pill Rail + active preview rows */}
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-stretch lg:col-span-7 lg:self-center lg:pb-8">
        {/* Vertical elastic rail */}
        <div
          role="tablist"
          aria-label="ViMusic navigation rail preview"
          className="flex w-full flex-row gap-1 overflow-x-auto rounded-[28px] border border-white/[0.11] bg-white/[0.05] p-1.5 backdrop-blur-2xl [scrollbar-width:none] sm:w-[176px] sm:shrink-0 sm:flex-col sm:overflow-visible [&::-webkit-scrollbar]:hidden"
        >
          {RAIL_ITEMS.map((item) => {
            const Icon = item.icon
            const isActive = item.id === activeRailId
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveRailId(item.id)}
                className={`relative flex shrink-0 cursor-pointer items-center gap-2.5 rounded-[20px] px-3.5 py-2.5 text-left text-[13px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
                  isActive
                    ? 'text-white'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="apple-rail-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 z-0 rounded-[20px] border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]"
                    style={{ backgroundColor: accentPillBg }}
                  />
                )}
                <Icon className="relative z-10 h-4 w-4 shrink-0" />
                <span className="relative z-10 whitespace-nowrap">{item.label}</span>
              </button>
            )
          })}
        </div>

        {/* Active section readout with live track switcher */}
        <div className="tonal-surface flex min-w-0 flex-1 flex-col justify-between rounded-[28px] p-4 sm:p-5">
          <div>
            <p
              className="text-[11px] font-semibold tracking-wider uppercase"
              style={{ color: accentPrimary }}
            >
              {activeRail.label}
            </p>
            <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
              {activeRail.subtitle}
            </p>
          </div>

          <div className="mt-4 space-y-2">
            {DEMO_TRACKS.map((track) => {
              const isCurrent = track.id === activeTrack.id
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setTrackTheme?.(track)}
                  className={`flex w-full cursor-pointer items-center gap-3 rounded-2xl p-2 text-left transition-all ${
                    isCurrent ? 'bg-white/[0.11]' : 'hover:bg-white/[0.06]'
                  }`}
                >
                  <img
                    src={track.coverImage}
                    alt={`${track.title} cover art`}
                    className="h-10 w-10 shrink-0 rounded-xl object-cover shadow-md"
                  />
                  <div className="min-w-0 flex-1">
                    <p
                      className="truncate text-sm font-semibold"
                      style={{ color: isCurrent ? accentPrimary : 'var(--text-primary)' }}
                    >
                      {track.title}
                    </p>
                    <p className="truncate text-xs text-[var(--text-muted)]">
                      {track.artist} · {track.accent?.name}
                    </p>
                  </div>
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full transition-transform"
                    style={{
                      backgroundColor: track.accent?.pillBg,
                      transform: isCurrent ? 'scale(1.2)' : 'scale(0.85)',
                    }}
                    aria-hidden="true"
                  />
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Right: Sculpted tilted bottom-cropped real Android screenshot */}
      <div className="relative flex h-[280px] justify-center overflow-hidden sm:h-[320px] lg:col-span-5 lg:h-[340px] lg:justify-end">
        <motion.div
          style={{ y: deviceY }}
          className="relative -mb-20 w-[238px] rotate-[3deg] rounded-[38px] border border-white/18 bg-black p-2 shadow-[0_30px_80px_rgba(0,0,0,0.72)] sm:w-[264px] lg:mr-3"
        >
          <div className="aspect-[9/19.5] w-full overflow-hidden rounded-[31px] bg-black">
            <img
              src="/screenshots/2.webp"
              alt="ViMusic Quick Picks screen featuring the frosted elastic vertical navigation rail"
              className="h-full w-full object-cover object-top"
              loading="lazy"
              decoding="async"
            />
          </div>
        </motion.div>
      </div>
    </div>
  )
}

function WavyTransportStage() {
  const accent = useThemeStore((s) => s.accent)
  const activeTrack = useActiveTrack()
  const [isPlaying, setIsPlaying] = useState(true)
  const [wavy, setWavy] = useState(true)
  const [elapsed, setElapsed] = useState(74)
  const [showRemaining, setShowRemaining] = useState(false)
  const elapsedRef = useRef(74)

  const duration = Math.max(1, Number(activeTrack?.duration) || 214)
  const accentPillBg = accent?.pillBg || 'rgba(255, 255, 255, 0.22)'
  const accentControlBg = accent?.controlBg || 'rgba(255, 255, 255, 0.10)'

  useEffect(() => {
    if (!isPlaying) return undefined
    const interval = setInterval(() => {
      const next = elapsedRef.current + 0.1 >= duration ? 0 : elapsedRef.current + 0.1
      elapsedRef.current = next
      setElapsed(next)
    }, 100)
    return () => clearInterval(interval)
  }, [isPlaying, duration])

  const handleSeek = (fraction) => {
    const next = fraction * duration
    elapsedRef.current = next
    setElapsed(next)
  }

  return (
    <div className="flex h-full w-full flex-col justify-end gap-7 px-6 pt-6 pb-7 sm:px-8 sm:pb-8 lg:px-9 lg:pb-9">
      {/* Mode switch + live track cue */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <img
            src={activeTrack.coverImage}
            alt=""
            className="h-11 w-11 rounded-2xl object-cover shadow-lg"
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
              {activeTrack.title}
            </p>
            <p className="truncate text-xs text-[var(--text-muted)]">{activeTrack.artist}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setWavy((w) => !w)}
          aria-pressed={wavy}
          className="glass-pill inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-transform active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
        >
          {wavy ? <Activity className="h-3.5 w-3.5" /> : <Minus className="h-3.5 w-3.5" />}
          <span>{wavy ? 'Wavy' : 'Static'}</span>
        </button>
      </div>

      {/* Oversized asymmetric Row 1: Wide Play/Pause pill + circular Next */}
      <div className="flex items-center gap-3.5 sm:gap-4">
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={() => setIsPlaying((p) => !p)}
          aria-label={isPlaying ? 'Pause preview' : 'Play preview'}
          animate={{ borderRadius: isPlaying ? 24 : 48 }}
          transition={{ type: 'spring', stiffness: 380, damping: 24 }}
          className="flex h-20 flex-1 cursor-pointer items-center justify-center text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_20px_48px_-16px_rgba(0,0,0,0.6)] transition-colors duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 sm:h-24"
          style={{ backgroundColor: accentPillBg }}
        >
          {isPlaying ? (
            <Pause className="h-8 w-8 fill-current sm:h-9 sm:w-9" />
          ) : (
            <Play className="ml-1 h-8 w-8 fill-current sm:h-9 sm:w-9" />
          )}
        </motion.button>

        <motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          onClick={() => handleSeek(Math.min(0.95, elapsedRef.current / duration + 0.12))}
          aria-label="Skip forward"
          className="flex h-20 w-20 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--text-primary)] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] transition-all duration-500 hover:brightness-115 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 sm:h-24 sm:w-24"
          style={{ backgroundColor: accentControlBg }}
        >
          <SkipForward className="h-6 w-6 fill-current sm:h-7 sm:w-7" />
        </motion.button>
      </div>

      {/* Oversized asymmetric Row 2: Circular Prev + Thick crisp white WavySeekbar */}
      <div className="flex items-center gap-3.5 sm:gap-4">
        <motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          onClick={() => handleSeek(Math.max(0, elapsedRef.current / duration - 0.12))}
          aria-label="Skip back"
          className="flex h-20 w-20 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--text-primary)] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] transition-all duration-500 hover:brightness-115 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 sm:h-24 sm:w-24"
          style={{ backgroundColor: accentControlBg }}
        >
          <SkipBack className="h-6 w-6 fill-current sm:h-7 sm:w-7" />
        </motion.button>

        <div className="min-w-0 flex-1 pt-2">
          <WavySeekbar
            variant="modern"
            progress={elapsed / duration}
            duration={duration}
            isPlaying={isPlaying}
            wavy={wavy}
            onSeek={handleSeek}
            showRemaining={showRemaining}
            onToggleTimeMode={() => setShowRemaining((r) => !r)}
          />
        </div>
      </div>
    </div>
  )
}

function FullBleedLyricsStage() {
  const activeTrack = useActiveTrack()
  const accent = useThemeStore((s) => s.accent)
  const [lineIndex, setLineIndex] = useState(4)

  const lyrics = useMemo(
    () => (Array.isArray(activeTrack?.lyrics) ? activeTrack.lyrics : []),
    [activeTrack]
  )
  const accentPrimary = accent?.primary || '#ffffff'
  const safeIndex = lyrics.length > 0 ? lineIndex % lyrics.length : 0

  useEffect(() => {
    if (lyrics.length < 2) return undefined
    const timer = setInterval(() => {
      setLineIndex((i) => (i + 1) % lyrics.length)
    }, 3200)
    return () => clearInterval(timer)
  }, [lyrics.length])

  const visibleIndices = useMemo(() => {
    if (lyrics.length === 0) return []
    const items = []
    for (let offset = -1; offset <= 2; offset += 1) {
      const idx = (safeIndex + offset + lyrics.length) % lyrics.length
      items.push({ idx, isActive: offset === 0, offset })
    }
    return items
  }, [lyrics.length, safeIndex])

  return (
    <div className="relative flex h-full w-full flex-col justify-end overflow-hidden p-7 sm:p-8">
      {/* Full-bleed blurred album art canvas */}
      {activeTrack?.coverImage && (
        <img
          src={activeTrack.coverImage}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover transition-all duration-700"
          style={{ filter: 'blur(38px) saturate(165%)' }}
        />
      )}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(0,0,0,0.68) 0%, rgba(0,0,0,0.36) 46%, rgba(0,0,0,0.74) 100%)',
        }}
      />

      {/* Centered-lower oversized Apple Music style lyrics */}
      <div className="relative z-10 mt-auto space-y-3.5 pt-48 sm:space-y-4 sm:pt-40">
        {visibleIndices.map(({ idx, isActive, offset }) => (
          <motion.button
            key={`${activeTrack.id}-${idx}`}
            type="button"
            onClick={() => setLineIndex(idx)}
            initial={{ opacity: isActive ? 0.65 : 0.3, y: 8 }}
            animate={{ opacity: isActive ? 1 : 0.38, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className={`w-full cursor-pointer text-left leading-[1.18] tracking-tight transition-colors hover:opacity-90 focus:outline-none ${
              offset === -1 ? 'hidden sm:block' : 'block'
            } ${
              isActive
                ? 'text-2xl font-bold text-white sm:text-[26px]'
                : 'text-lg font-semibold text-white sm:text-[19px]'
            }`}
            style={isActive ? { textShadow: `0 0 28px ${accentPrimary}66` } : undefined}
          >
            {lyrics[idx]?.text}
          </motion.button>
        ))}

        {/* Subtle active track footer */}
        <div className="flex items-center gap-2.5 pt-3">
          <img
            src={activeTrack.coverImage}
            alt=""
            className="h-7 w-7 rounded-lg object-cover ring-1 ring-white/20"
          />
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-white/90">{activeTrack.title}</p>
            <p className="truncate text-[11px] text-white/60">
              {activeTrack.artist} · Synced via LRCLIB
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function EqualizerStage() {
  const accent = useThemeStore((s) => s.accent)
  const [preset, setPreset] = useState('Warm')
  const [gains, setGains] = useState(EQ_PRESETS.Warm)
  const [speedIdx, setSpeedIdx] = useState(0)

  const accentPrimary = accent?.primary || 'var(--text-primary)'
  const accentPillBg = accent?.pillBg || 'rgba(255, 255, 255, 0.2)'
  const speed = SPEED_OPTIONS[speedIdx]

  const applyPreset = (name) => {
    setPreset(name)
    setGains(EQ_PRESETS[name])
  }

  const updateBand = (index, value) => {
    setPreset('Custom')
    setGains((prev) => prev.map((g, i) => (i === index ? Number(value) : g)))
  }

  return (
    <div className="flex h-full w-full flex-col justify-end gap-5 px-6 pt-6 pb-7 sm:px-8 sm:pb-8 lg:px-9 lg:pb-9">
      {/* Presets + Speed pill */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="EQ presets">
          {Object.keys(EQ_PRESETS).map((name) => {
            const active = preset === name
            return (
              <button
                key={name}
                type="button"
                onClick={() => applyPreset(name)}
                aria-pressed={active}
                className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
                  active
                    ? 'text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]'
                    : 'bg-white/[0.06] text-[var(--text-secondary)] hover:bg-white/[0.11] hover:text-[var(--text-primary)]'
                }`}
                style={active ? { backgroundColor: accentPillBg } : undefined}
              >
                {name}
              </button>
            )
          })}
        </div>

        <button
          type="button"
          onClick={() => setSpeedIdx((i) => (i + 1) % SPEED_OPTIONS.length)}
          aria-label={`Cycle playback speed (currently ${speed.toFixed(2)}x)`}
          className="glass-pill inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-xs font-semibold text-[var(--text-primary)] transition-transform active:scale-95"
        >
          <Gauge className="h-3.5 w-3.5" style={{ color: accentPrimary }} />
          {speed.toFixed(speed % 1 === 0 ? 1 : 2)}×
        </button>
      </div>

      {/* Sculptural 5-band tactile EQ console */}
      <div className="tonal-surface grid grid-cols-5 gap-3 rounded-[28px] px-4 py-6 sm:gap-5 sm:px-6">
        {EQ_BANDS.map((band, idx) => {
          const val = gains[idx]
          const pct = ((val + 10) / 20) * 100
          return (
            <div key={band.id} className="flex flex-col items-center gap-3">
              <span className="font-mono text-[11px] tabular-nums text-[var(--text-secondary)]">
                {val > 0 ? `+${val}` : val}
              </span>
              <div className="relative flex h-36 w-10 items-center justify-center">
                <div className="relative h-full w-2.5 overflow-hidden rounded-full bg-white/[0.10]">
                  <motion.div
                    className="absolute inset-x-0 bottom-0 rounded-full"
                    animate={{ height: `${pct}%` }}
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    style={{
                      background: `linear-gradient(180deg, ${accentPrimary}, ${accentPillBg})`,
                    }}
                  />
                </div>
                <input
                  type="range"
                  min={-10}
                  max={10}
                  step={1}
                  value={val}
                  aria-label={`${band.ariaLabel} band gain in decibels`}
                  onChange={(e) => updateBand(idx, e.target.value)}
                  className="absolute h-10 w-36 -rotate-90 cursor-pointer opacity-0"
                />
                <motion.div
                  animate={{ bottom: `calc(${pct}% - 9px)` }}
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  className="pointer-events-none absolute h-[18px] w-[18px] rounded-full bg-white shadow-[0_2px_10px_rgba(0,0,0,0.5)]"
                  style={{ boxShadow: `0 0 14px ${accentPrimary}88, 0 2px 8px rgba(0,0,0,0.55)` }}
                />
              </div>
              <span className="font-mono text-[11px] text-[var(--text-muted)]">{band.label}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function OfflineDeviceStage() {
  const containerRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const [variantId, setVariantId] = useState('standard')

  const accent = useThemeStore((s) => s.accent)
  const surface = useThemeStore((s) => s.surface)
  const glassMode = useThemeStore((s) => s.glassMode)
  const accentPrimary = accent?.primary || 'var(--text-primary)'
  const accentPillBg = accent?.pillBg || 'rgba(255, 255, 255, 0.2)'
  const isAmoled = surface === 'amoled'
  const isGlass = glassMode === 'glass'

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })
  const deviceY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [22, -20])

  const variant = OFFLINE_VARIANTS.find((v) => v.id === variantId) || OFFLINE_VARIANTS[0]

  return (
    <div ref={containerRef} className="relative flex h-full w-full flex-col justify-end pt-4">
      {/* Sculpted zoomed bottom-cropped real Downloads device frame */}
      <div className="relative flex h-[270px] justify-center overflow-hidden sm:h-[290px]">
        <motion.div
          style={{ y: deviceY }}
          className="relative -mb-24 w-[240px] rounded-[38px] border border-white/18 bg-black p-2 shadow-[0_30px_80px_rgba(0,0,0,0.72)] sm:w-[268px]"
        >
          <div className="aspect-[9/19.5] w-full overflow-hidden rounded-[31px] bg-black">
            <img
              src="/screenshots/9.webp"
              alt="ViMusic Downloads screen showing cached offline songs"
              className="h-full w-full object-cover object-top"
              loading="lazy"
              decoding="async"
            />
          </div>
        </motion.div>

        {/* Soft bottom scrim so 9.png track text fades cleanly beneath the capsule */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44"
          style={{
            background: isAmoled
              ? 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.72) 56%, rgba(0,0,0,0.92) 100%)'
              : 'linear-gradient(180deg, transparent 0%, color-mix(in srgb, var(--surface-bg) 72%, transparent) 58%, color-mix(in srgb, var(--surface-bg) 92%, transparent) 100%)',
          }}
          aria-hidden="true"
        />

        {/* Floating Liquid Glass transport capsule */}
        <div className="absolute inset-x-0 bottom-4 z-10 px-5 sm:px-8 lg:px-9">
          <div
            className={`mx-auto flex w-full max-w-[330px] flex-col gap-2.5 rounded-[24px] border border-white/[0.15] p-3.5 shadow-[0_18px_48px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(255,255,255,0.18)] ${
              isGlass ? 'backdrop-blur-2xl' : ''
            }`}
            style={{
              backgroundColor: isGlass
                ? isAmoled
                  ? 'rgba(10, 10, 10, 0.90)'
                  : 'color-mix(in srgb, var(--surface-elevated) 88%, transparent)'
                : 'var(--solid-bg)',
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex rounded-full bg-white/[0.06] p-0.5">
                {OFFLINE_VARIANTS.map((opt) => {
                  const active = opt.id === variantId
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setVariantId(opt.id)}
                      aria-pressed={active}
                      className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition-all ${
                        active
                          ? 'text-white'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                      style={active ? { backgroundColor: accentPillBg } : undefined}
                    >
                      {opt.label} · {opt.size}
                    </button>
                  )
                })}
              </div>
              <Wifi className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
            </div>

            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)]">
                <CheckCircle2 className="h-3.5 w-3.5" style={{ color: accentPrimary }} />
                {variant.engine}
              </span>
              <span className="font-mono text-[10px] text-[var(--text-muted)]">Ready offline</span>
            </div>

            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.12]">
              <motion.div
                key={variant.id}
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
                className="h-full rounded-full"
                style={{ backgroundColor: accentPrimary }}
              />
            </div>

            <p className="text-[11px] leading-snug text-[var(--text-secondary)]">{variant.note}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export function AppleFeatureStage({ previewKey }) {
  switch (previewKey) {
    case 'nav-rail':
      return <SideRailStage />
    case 'wavy-seekbar':
      return <WavyTransportStage />
    case 'synced-lyrics':
      return <FullBleedLyricsStage />
    case 'eq-speed':
      return <EqualizerStage />
    case 'offline-downloads':
      return <OfflineDeviceStage />
    default:
      return null
  }
}

export default AppleFeatureStage
