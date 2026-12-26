import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  AlignLeft,
  Cast,
  Gauge,
  Headphones,
  Heart,
  ListMusic,
  Lock,
  Maximize2,
  Pause,
  Play,
  Repeat,
  RotateCcw,
  Shuffle,
  SkipBack,
  SkipForward,
  Sliders,
  Volume2,
  X,
} from 'lucide-react'
import { DEMO_TRACKS } from '../../data/demoTracks'
import { useThemeStore } from '../../store/useThemeStore'
import { WavySeekbar } from '../ui/WavySeekbar'

const EQ_BANDS = [
  { id: '60', label: '60Hz' },
  { id: '230', label: '230Hz' },
  { id: '910', label: '910Hz' },
  { id: '3.6k', label: '3.6k' },
  { id: '14k', label: '14k' },
]

const EQ_PRESETS = {
  Flat: [0, 0, 0, 0, 0],
  'Bass Boost': [7, 5, 1, -1, 0],
  Vocal: [-2, 1, 5, 4, 1],
  'Late Night': [4, 2, -1, -2, -3],
  Crisp: [1, 0, 2, 5, 7],
}

export function LockscreenMockup() {
  const accent = useThemeStore((s) => s.accent)
  const activeCover = useThemeStore((s) => s.activeCover)
  const glassMode = useThemeStore((s) => s.glassMode)
  const track = DEMO_TRACKS.find((t) => t.coverImage === activeCover) ||
    DEMO_TRACKS[0] || {
      title: 'Afterglow',
      artist: 'Reya Sen',
      duration: 214,
      coverGradient: 'linear-gradient(145deg, #2a1516 0%, #6d3133 52%, #1a0f10 100%)',
      coverImage: null,
    }

  const [isPlaying, setIsPlaying] = useState(true)
  const [elapsed, setElapsed] = useState(64)
  const [liked, setLiked] = useState(true)
  const [shuffle, setShuffle] = useState(false)
  const [repeat, setRepeat] = useState(true)
  const [showRemaining, setShowRemaining] = useState(false)

  const duration = Math.max(1, Number(track.duration) || 214)
  const accentPrimary = accent?.primary || '#e09a97'
  const accentPillBg = accent?.pillBg || '#8e4848'
  const accentControlBg = accent?.controlBg || '#3a2223'
  const accentSurface = accent?.surface || 'var(--surface-bg)'
  const isGlass = glassMode === 'glass'

  useEffect(() => {
    if (!isPlaying) return undefined
    const timer = setInterval(() => {
      setElapsed((prev) => (prev + 0.1 >= duration ? 0 : prev + 0.1))
    }, 100)
    return () => clearInterval(timer)
  }, [isPlaying, duration])

  return (
    <div className="mx-auto w-full max-w-[360px]">
      <div
        className="relative overflow-hidden rounded-[34px] border border-[#fff4ee]/14 p-5 shadow-[0_24px_70px_rgba(0,0,0,0.62)]"
        style={{ backgroundColor: accentSurface }}
      >
        {/* Blurred cover backdrop */}
        {track.coverImage && (
          <img
            src={track.coverImage}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover opacity-45"
            style={{ filter: 'blur(42px) saturate(140%)' }}
          />
        )}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `linear-gradient(180deg, ${accentSurface}99 0%, ${accentSurface}cc 55%, ${accentSurface}f2 100%)`,
          }}
        />

        <div className="relative z-10 flex flex-col">
          {/* Lockscreen clock */}
          <div className="mb-5 flex flex-col items-center text-center">
            <div className="mb-1.5 inline-flex items-center gap-1 rounded-full bg-[#fff4ee]/10 px-2.5 py-0.5 text-[10px] font-medium text-[#f6f1ef]/80 backdrop-blur-md">
              <Lock className="h-2.5 w-2.5" />
              <span>Full-Screen Lockscreen</span>
            </div>
            <p className="font-mono text-4xl font-bold tracking-tight text-[#f6f1ef]">07:32</p>
            <p className="text-xs font-medium text-[#c4b5b2]">Saturday, December 26</p>
          </div>

          {/* Glass control card */}
          <div
            className={`rounded-[26px] border p-4 ${
              isGlass
                ? 'glass-panel border-[#fff4ee]/14 bg-[#fff4ee]/[0.07]'
                : 'solid-panel border-[#fff4ee]/12 bg-[var(--solid-bg)]'
            }`}
          >
            {/* Header row */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className="h-12 w-12 shrink-0 overflow-hidden rounded-xl shadow-md"
                  style={{ background: track.coverGradient }}
                >
                  {track.coverImage && (
                    <img src={track.coverImage} alt="" className="h-full w-full object-cover" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-[#f6f1ef]">{track.title}</p>
                  <p className="truncate text-xs text-[#c4b5b2]">{track.artist}</p>
                </div>
              </div>
              <span
                className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-medium text-[#f6f1ef]/85"
                style={{ backgroundColor: `${accentControlBg}cc` }}
              >
                <Headphones className="h-3 w-3" style={{ color: accentPrimary }} />
                Buds
              </span>
            </div>

            {/* Wavy Seekbar */}
            <div className="mt-3">
              <WavySeekbar
                variant="modern"
                progress={elapsed / duration}
                duration={duration}
                isPlaying={isPlaying}
                wavy
                onSeek={(f) => setElapsed(f * duration)}
                showRemaining={showRemaining}
                onToggleTimeMode={() => setShowRemaining((r) => !r)}
              />
            </div>

            {/* Row 1: Secondary controls */}
            <div className="mt-2 grid grid-cols-4 gap-2">
              <button
                type="button"
                onClick={() => setShuffle((s) => !s)}
                aria-label="Shuffle"
                className="flex cursor-pointer items-center justify-center rounded-xl py-2 transition-colors hover:brightness-115"
                style={{
                  backgroundColor: `${accentControlBg}aa`,
                  color: shuffle ? accentPrimary : '#c4b5b2',
                }}
              >
                <Shuffle className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setRepeat((r) => !r)}
                aria-label="Repeat"
                className="flex cursor-pointer items-center justify-center rounded-xl py-2 transition-colors hover:brightness-115"
                style={{
                  backgroundColor: `${accentControlBg}aa`,
                  color: repeat ? accentPrimary : '#c4b5b2',
                }}
              >
                <Repeat className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setLiked((l) => !l)}
                aria-label="Like"
                className="flex cursor-pointer items-center justify-center rounded-xl py-2 transition-colors hover:brightness-115"
                style={{ backgroundColor: `${accentControlBg}aa` }}
              >
                <Heart
                  className="h-3.5 w-3.5"
                  style={
                    liked ? { fill: accentPrimary, color: accentPrimary } : { color: '#c4b5b2' }
                  }
                />
              </button>
              <button
                type="button"
                aria-label="Lyrics"
                className="flex cursor-pointer items-center justify-center rounded-xl py-2 text-[#c4b5b2] transition-colors hover:text-[#f6f1ef]"
                style={{ backgroundColor: `${accentControlBg}aa` }}
              >
                <AlignLeft className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Row 2: Transport controls */}
            <div className="mt-2.5 flex items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => setElapsed(0)}
                aria-label="Previous"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#f6f1ef] transition-colors hover:brightness-115"
                style={{ backgroundColor: accentControlBg }}
              >
                <SkipBack className="h-4 w-4 fill-current" />
              </button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => setIsPlaying((p) => !p)}
                animate={{ borderRadius: isPlaying ? 16 : 28 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                aria-label={isPlaying ? 'Pause' : 'Play'}
                className="flex h-12 w-24 cursor-pointer items-center justify-center text-white"
                style={{ backgroundColor: accentPillBg }}
              >
                {isPlaying ? (
                  <Pause className="h-5 w-5 fill-current" />
                ) : (
                  <Play className="ml-0.5 h-5 w-5 fill-current" />
                )}
              </motion.button>
              <button
                type="button"
                onClick={() => setElapsed((prev) => Math.min(duration - 5, prev + 25))}
                aria-label="Next"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#f6f1ef] transition-colors hover:brightness-115"
                style={{ backgroundColor: accentControlBg }}
              >
                <SkipForward className="h-4 w-4 fill-current" />
              </button>
            </div>
          </div>

          {/* Bottom quick bar */}
          <div className="mt-4 flex items-center justify-between px-3 text-[#c4b5b2]">
            <span className="inline-flex items-center gap-1.5 text-[11px]">
              <ListMusic className="h-3.5 w-3.5" />
              Queue
            </span>
            <span className="h-1 w-20 rounded-full bg-[#f6f1ef]/40" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5 text-[11px]">
              <Cast className="h-3.5 w-3.5" />
              Cast
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export function PipMockup() {
  const accent = useThemeStore((s) => s.accent)
  const activeCover = useThemeStore((s) => s.activeCover)
  const setTrackTheme = useThemeStore((s) => s.setTrackTheme)
  const [isPlaying, setIsPlaying] = useState(true)
  const [lineIdx, setLineIdx] = useState(1)

  const tracks = Array.isArray(DEMO_TRACKS) && DEMO_TRACKS.length > 0 ? DEMO_TRACKS : []
  const currentIdx = Math.max(
    0,
    tracks.findIndex((t) => t.coverImage === activeCover)
  )
  const track = tracks[currentIdx] || {
    title: 'Afterglow',
    artist: 'Reya Sen',
    coverGradient: 'linear-gradient(145deg, #2a1516 0%, #6d3133 52%, #1a0f10 100%)',
    coverImage: null,
    lyrics: [{ time: 0, text: 'Floating seamlessly above every app' }],
  }

  const lyrics = useMemo(
    () => (track.lyrics?.length ? track.lyrics : [{ time: 0, text: 'Synchronized lyrics in PiP' }]),
    [track.lyrics]
  )
  const currentLine = lyrics[lineIdx % lyrics.length]?.text || 'Floating above your apps'
  const accentPrimary = accent?.primary || '#e09a97'
  const accentSurface = accent?.surface || 'var(--surface-bg)'

  const switchTrack = (delta) => {
    if (!tracks.length) return
    const nextIdx = (currentIdx + delta + tracks.length) % tracks.length
    const nextTrack = tracks[nextIdx]
    setLineIdx(0)
    if (nextTrack && typeof setTrackTheme === 'function') {
      setTrackTheme(nextTrack)
    }
  }

  useEffect(() => {
    if (!isPlaying) return undefined
    const timer = setInterval(() => {
      setLineIdx((i) => (i + 1) % lyrics.length)
    }, 2800)
    return () => clearInterval(timer)
  }, [isPlaying, lyrics.length])

  return (
    <div
      className="relative mx-auto flex h-[340px] w-full max-w-[440px] items-center justify-center overflow-hidden rounded-[32px] border border-[#fff4ee]/10 p-5"
      style={{ backgroundColor: `${accentSurface}e0` }}
    >
      {/* Simulated background app cards */}
      <div className="pointer-events-none absolute inset-4 grid grid-cols-2 gap-3 opacity-30">
        <div className="rounded-2xl bg-[#fff4ee]/[0.05] p-3">
          <div className="h-2.5 w-2/3 rounded-full bg-[#fff4ee]/25" />
          <div className="mt-2 h-2 w-full rounded-full bg-[#fff4ee]/12" />
          <div className="mt-1.5 h-2 w-5/6 rounded-full bg-[#fff4ee]/12" />
          <div className="mt-4 h-20 rounded-xl bg-[#fff4ee]/[0.05]" />
        </div>
        <div className="rounded-2xl bg-[#fff4ee]/[0.05] p-3">
          <div className="h-20 rounded-xl bg-[#fff4ee]/[0.05]" />
          <div className="mt-3 h-2.5 w-3/4 rounded-full bg-[#fff4ee]/25" />
          <div className="mt-2 h-2 w-full rounded-full bg-[#fff4ee]/12" />
          <div className="mt-1.5 h-2 w-1/2 rounded-full bg-[#fff4ee]/12" />
        </div>
      </div>

      {/* Hint */}
      <span className="pointer-events-none absolute bottom-3 left-4 text-[11px] font-medium text-[#8f7f7d]">
        Drag the PiP window around
      </span>

      {/* Floating 1:1 draggable PiP window */}
      <motion.div
        drag
        dragConstraints={{ left: -90, right: 90, top: -48, bottom: 48 }}
        dragElastic={0.14}
        whileDrag={{ scale: 1.04, cursor: 'grabbing' }}
        className="relative z-10 flex h-56 w-56 cursor-grab flex-col justify-between overflow-hidden rounded-[26px] border border-[#fff4ee]/22 p-3.5 shadow-[0_24px_60px_rgba(0,0,0,0.75)]"
        style={{ background: track.coverGradient }}
      >
        {track.coverImage && (
          <img
            src={track.coverImage}
            alt=""
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />
        )}
        {/* Scrim */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,10,10,0.5) 0%, rgba(16,10,10,0.34) 45%, rgba(16,10,10,0.86) 100%)',
          }}
        />

        {/* Top chrome */}
        <div className="relative z-10 flex items-center justify-between">
          <span className="rounded-full bg-black/45 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-[#f6f1ef]/90 backdrop-blur-md">
            PiP 1:1
          </span>
          <div className="flex items-center gap-1">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black/45 text-[#f6f1ef]/80 backdrop-blur-md">
              <Maximize2 className="h-3 w-3" />
            </span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black/45 text-[#f6f1ef]/80 backdrop-blur-md">
              <X className="h-3 w-3" />
            </span>
          </div>
        </div>

        {/* Center active lyric line */}
        <div className="relative z-10 my-auto px-1 text-center">
          <motion.p
            key={`${currentIdx}-${lineIdx}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="line-clamp-2 text-[13px] font-semibold leading-snug text-[#f6f1ef] drop-shadow"
            style={{ textShadow: `0 0 14px ${accentPrimary}88` }}
          >
            {currentLine}
          </motion.p>
        </div>

        {/* Bottom track info + controls */}
        <div className="relative z-10">
          <div className="mb-2 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-[#f6f1ef]">{track.title}</p>
              <p className="truncate text-[10px] text-[#c4b5b2]">{track.artist}</p>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => switchTrack(-1)}
                aria-label="Previous track in PiP"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-black/45 text-[#f6f1ef] backdrop-blur-md hover:bg-black/65"
              >
                <SkipBack className="h-3.5 w-3.5 fill-current" />
              </button>
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? 'Pause PiP' : 'Play PiP'}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-[#f6f1ef] text-black/90"
              >
                {isPlaying ? (
                  <Pause className="h-3.5 w-3.5 fill-current" />
                ) : (
                  <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                )}
              </button>
              <button
                type="button"
                onClick={() => switchTrack(1)}
                aria-label="Next track in PiP"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-black/45 text-[#f6f1ef] backdrop-blur-md hover:bg-black/65"
              >
                <SkipForward className="h-3.5 w-3.5 fill-current" />
              </button>
            </div>
          </div>
          <div className="h-1 w-full overflow-hidden rounded-full bg-[#fff4ee]/25">
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: accentPrimary }}
              animate={{ width: `${((lineIdx + 1) / Math.max(1, lyrics.length)) * 100}%` }}
              transition={{ duration: 0.45 }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export function EqualizerMockup() {
  const accent = useThemeStore((s) => s.accent)
  const glassMode = useThemeStore((s) => s.glassMode)
  const accentPrimary = accent?.primary || '#e09a97'
  const accentPillBg = accent?.pillBg || '#8e4848'
  const isGlass = glassMode === 'glass'

  const [preset, setPreset] = useState('Bass Boost')
  const [gains, setGains] = useState(EQ_PRESETS['Bass Boost'])
  const [speed, setSpeed] = useState(1.0)
  const [pitch, setPitch] = useState(0)
  const [boost, setBoost] = useState(115)

  const applyPreset = (name) => {
    setPreset(name)
    setGains(EQ_PRESETS[name])
  }

  const updateBand = (idx, value) => {
    setPreset('Custom')
    setGains((prev) => prev.map((g, i) => (i === idx ? Number(value) : g)))
  }

  const resetAudio = () => {
    applyPreset('Flat')
    setSpeed(1.0)
    setPitch(0)
    setBoost(100)
  }

  return (
    <div
      className={`mx-auto w-full max-w-[480px] rounded-[30px] border p-5 sm:p-6 ${
        isGlass
          ? 'glass-panel border-[#fff4ee]/12 bg-[#fff4ee]/[0.055]'
          : 'solid-panel border-[#fff4ee]/12 bg-[var(--solid-bg)]'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#fff4ee]/[0.07]"
            style={{ color: accentPrimary }}
          >
            <Sliders className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-bold text-[#f6f1ef]">5-Band Equalizer</p>
            <p className="text-[11px] text-[#8f7f7d]">Preset: {preset}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={resetAudio}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#fff4ee]/[0.07] px-2.5 py-1 text-[11px] font-medium text-[#c4b5b2] transition-colors hover:bg-[#fff4ee]/[0.13] hover:text-[#f6f1ef]"
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      </div>

      {/* Preset chips */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {Object.keys(EQ_PRESETS).map((name) => {
          const active = preset === name
          return (
            <button
              key={name}
              type="button"
              onClick={() => applyPreset(name)}
              className={`cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-medium transition-all ${
                active
                  ? 'text-[#f6f1ef]'
                  : 'border-[#fff4ee]/10 bg-[#fff4ee]/[0.04] text-[#c4b5b2] hover:text-[#f6f1ef]'
              }`}
              style={
                active
                  ? { backgroundColor: `${accentPillBg}88`, borderColor: `${accentPrimary}66` }
                  : undefined
              }
            >
              {name}
            </button>
          )
        })}
      </div>

      {/* 5 Vertical EQ bars */}
      <div className="tonal-surface mt-5 grid grid-cols-5 gap-3 rounded-2xl px-3 py-4">
        {EQ_BANDS.map((band, idx) => {
          const val = gains[idx]
          const pct = ((val + 10) / 20) * 100
          return (
            <div key={band.id} className="flex flex-col items-center gap-2">
              <span className="font-mono text-[10px] tabular-nums text-[#c4b5b2]">
                {val > 0 ? `+${val}` : val}dB
              </span>
              <div className="relative flex h-28 w-8 items-center justify-center">
                <div className="relative h-full w-2 overflow-hidden rounded-full bg-[#fff4ee]/12">
                  <div
                    className="absolute inset-x-0 bottom-0 rounded-full transition-all duration-150"
                    style={{
                      height: `${pct}%`,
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
                  aria-label={`${band.label} gain in decibels`}
                  onChange={(e) => updateBand(idx, e.target.value)}
                  className="absolute h-8 w-28 -rotate-90 cursor-pointer opacity-0"
                />
                <div
                  className="pointer-events-none absolute h-3.5 w-3.5 rounded-full border-2 border-[#f6f1ef] bg-[var(--surface-bg)] shadow"
                  style={{
                    bottom: `calc(${pct}% - 7px)`,
                    boxShadow: `0 0 10px ${accentPrimary}99`,
                  }}
                />
              </div>
              <span className="font-mono text-[10px] text-[#8f7f7d]">{band.label}</span>
            </div>
          )
        })}
      </div>

      {/* Speed, Pitch & Volume Boost sliders */}
      <div className="mt-4 space-y-3">
        <label className="block">
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 text-[#c4b5b2]">
              <Gauge className="h-3.5 w-3.5" style={{ color: accentPrimary }} />
              Playback Speed
            </span>
            <span className="font-mono tabular-nums text-[#f6f1ef]">{speed.toFixed(2)}×</span>
          </div>
          <input
            type="range"
            min={0.25}
            max={2.5}
            step={0.05}
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#fff4ee]/15"
            style={{ accentColor: accentPrimary }}
          />
        </label>

        <label className="block">
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 text-[#c4b5b2]">
              <Sliders className="h-3.5 w-3.5" style={{ color: accentPrimary }} />
              Pitch Shift
            </span>
            <span className="font-mono tabular-nums text-[#f6f1ef]">
              {pitch > 0 ? `+${pitch}` : pitch} st
            </span>
          </div>
          <input
            type="range"
            min={-12}
            max={12}
            step={1}
            value={pitch}
            onChange={(e) => setPitch(Number(e.target.value))}
            className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#fff4ee]/15"
            style={{ accentColor: accentPrimary }}
          />
        </label>

        <label className="block">
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 text-[#c4b5b2]">
              <Volume2 className="h-3.5 w-3.5" style={{ color: accentPrimary }} />
              Volume Boost
            </span>
            <span className="font-mono tabular-nums text-[#f6f1ef]">{boost}%</span>
          </div>
          <input
            type="range"
            min={50}
            max={200}
            step={5}
            value={boost}
            onChange={(e) => setBoost(Number(e.target.value))}
            className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#fff4ee]/15"
            style={{ accentColor: accentPrimary }}
          />
        </label>
      </div>
    </div>
  )
}
