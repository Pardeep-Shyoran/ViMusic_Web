import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Check,
  Compass,
  Disc3,
  Download,
  HardDrive,
  Library,
  Pause,
  Play,
  SkipBack,
  Sparkles,
} from 'lucide-react'
import { DEMO_TRACKS } from '../../data/demoTracks'
import { useThemeStore } from '../../store/useThemeStore'
import { formatDuration } from '../../utils/formatters'
import { WavySeekbar } from '../ui/WavySeekbar'

const SPRING = { type: 'spring', stiffness: 420, damping: 32 }

const NAV_ITEMS = [
  { id: 'picks', label: 'Quick picks', icon: Compass },
  { id: 'songs', label: 'Songs', icon: Sparkles },
  { id: 'playlists', label: 'Playlists', icon: Library },
  { id: 'albums', label: 'Albums', icon: Disc3 },
]

const RAIL_LISTS = {
  picks: [
    { track: DEMO_TRACKS[0], subtitle: DEMO_TRACKS[0].artist },
    { track: DEMO_TRACKS[1], subtitle: DEMO_TRACKS[1].artist },
    { track: DEMO_TRACKS[2], subtitle: DEMO_TRACKS[2].artist },
  ],
  songs: [
    { track: DEMO_TRACKS[1], subtitle: `${DEMO_TRACKS[1].artist} · Single` },
    { track: DEMO_TRACKS[2], subtitle: `${DEMO_TRACKS[2].artist} · Acoustic` },
    { track: DEMO_TRACKS[0], subtitle: `${DEMO_TRACKS[0].artist} · Late Cut` },
  ],
  playlists: [
    { track: DEMO_TRACKS[0], subtitle: 'Night Drive · 18 tracks' },
    { track: DEMO_TRACKS[1], subtitle: 'Blue Hour Focus · 24 tracks' },
    { track: DEMO_TRACKS[2], subtitle: 'Warm Vinyl · 14 tracks' },
  ],
  albums: [
    { track: DEMO_TRACKS[2], subtitle: `${DEMO_TRACKS[2].album} · 2026` },
    { track: DEMO_TRACKS[0], subtitle: `${DEMO_TRACKS[0].album} · 2026` },
    { track: DEMO_TRACKS[1], subtitle: `${DEMO_TRACKS[1].album} · 2025` },
  ],
}

function NavRailVisual({ accent }) {
  const [active, setActive] = useState('picks')
  const pillBg = accent?.pillBg || '#8e4848'
  const primary = accent?.primary || '#e09a97'
  const rows = RAIL_LISTS[active] || RAIL_LISTS.picks

  return (
    <div className="relative flex h-[236px] overflow-hidden px-5 pt-6 pb-2 sm:px-6">
      {/* Vertical elastic pill rail matching ViMusic's side rail */}
      <div
        role="tablist"
        aria-label="Preview navigation rail"
        className="flex w-[124px] shrink-0 flex-col gap-1.5 pr-3"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = active === item.id
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(item.id)}
              className={`relative flex items-center gap-2 rounded-full px-3 py-2 text-left text-[11px] font-medium transition-colors ${
                isActive
                  ? 'text-white'
                  : 'text-[var(--text-secondary)]/75 hover:text-[var(--text-primary)]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="feature-nav-rail"
                  transition={SPRING}
                  className="absolute inset-0 rounded-full"
                  style={{
                    backgroundColor: pillBg,
                    boxShadow: `0 6px 18px -6px ${accent?.glow || 'rgba(142,72,72,0.45)'}`,
                  }}
                />
              )}
              <Icon className="relative z-10 h-3.5 w-3.5 shrink-0" />
              <span className="relative z-10 whitespace-nowrap">{item.label}</span>
            </button>
          )
        })}
      </div>

      {/* Real track rows replacing placeholder skeleton bars */}
      <motion.div
        key={active}
        initial={{ opacity: 0.72, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={SPRING}
        className="flex min-w-0 flex-1 flex-col gap-2 pl-4 sm:pl-5"
      >
        <p className="px-1 text-[11px] font-semibold tracking-wide text-[var(--text-muted)] uppercase">
          {NAV_ITEMS.find((item) => item.id === active)?.label}
        </p>

        {rows.map(({ track, subtitle }, idx) => (
          <div
            key={`${active}-${track.id}`}
            className={`flex items-center gap-3 rounded-2xl px-2.5 py-2 transition-colors ${
              idx === 0 ? 'bg-white/[0.06]' : idx === 2 ? 'opacity-75' : 'hover:bg-white/[0.04]'
            }`}
          >
            <img
              src={track.coverImage}
              alt=""
              className="h-10 w-10 shrink-0 rounded-xl object-cover shadow-md"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-[var(--text-primary)] sm:text-[13px]">
                {track.title}
              </p>
              <p className="truncate text-[11px] text-[var(--text-secondary)]/80">{subtitle}</p>
            </div>
            <span
              className="shrink-0 font-mono text-[10px] tabular-nums"
              style={{ color: idx === 0 ? primary : 'var(--text-muted)' }}
            >
              {formatDuration(track.duration)}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  )
}

function WavySeekbarVisual({ accent }) {
  const [playing, setPlaying] = useState(true)
  const [wavy, setWavy] = useState(true)
  const [progress, setProgress] = useState(0.58)
  const pillBg = accent?.pillBg || '#8e4848'
  const controlBg = accent?.controlBg || '#3a2223'

  useEffect(() => {
    if (!playing) return undefined
    const id = window.setInterval(() => {
      setProgress((prev) => (prev >= 0.94 ? 0.16 : prev + 0.005))
    }, 120)
    return () => window.clearInterval(id)
  }, [playing])

  return (
    <div className="relative flex h-[236px] flex-col justify-between px-5 pt-5 pb-2 sm:px-6">
      <div className="flex items-center justify-end">
        <button
          type="button"
          onClick={() => setWavy((prev) => !prev)}
          aria-pressed={wavy}
          className="rounded-full bg-white/[0.06] px-3 py-1 font-mono text-[10px] font-medium text-[var(--text-primary)] transition hover:bg-white/[0.12]"
        >
          {wavy ? 'Wavy' : 'Static'}
        </button>
      </div>

      {/* Asymmetric signature transport close-up */}
      <div className="my-auto flex flex-col gap-5">
        <motion.button
          type="button"
          onClick={() => setPlaying((prev) => !prev)}
          whileTap={{ scale: 0.96 }}
          aria-label={playing ? 'Pause seekbar preview' : 'Play seekbar preview'}
          animate={{ borderRadius: playing ? 26 : 999 }}
          transition={SPRING}
          className="flex h-16 w-full max-w-[230px] items-center justify-center gap-2.5 text-white shadow-lg"
          style={{
            backgroundColor: pillBg,
            boxShadow: `0 16px 36px -14px ${accent?.glow || 'rgba(142,72,72,0.55)'}`,
          }}
        >
          {playing ? (
            <Pause className="h-6 w-6 fill-current" />
          ) : (
            <Play className="ml-0.5 h-6 w-6 fill-current" />
          )}
        </motion.button>

        <div className="flex items-center gap-3.5">
          <button
            type="button"
            onClick={() => setProgress(0.14)}
            aria-label="Restart seekbar preview"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white transition hover:brightness-110 active:scale-95"
            style={{ backgroundColor: controlBg }}
          >
            <SkipBack className="h-4 w-4 fill-current" />
          </button>

          <div className="min-w-0 flex-1">
            <WavySeekbar
              variant="modern"
              progress={progress}
              duration={214}
              isPlaying={playing}
              wavy={wavy}
              showTimestamps={false}
              onSeek={(next) => setProgress(next)}
            />
          </div>
        </div>
      </div>

      <div className="h-2" aria-hidden="true" />
    </div>
  )
}

function SyncedLyricsVisual({ accent, activeCover }) {
  const track = DEMO_TRACKS.find((t) => t.coverImage === activeCover) || DEMO_TRACKS[0]
  const lines = track.lyrics.slice(0, 4)
  const [activeLine, setActiveLine] = useState(1)
  const primary = accent?.primary || '#e09a97'

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveLine((prev) => (prev + 1) % lines.length)
    }, 2800)
    return () => window.clearInterval(id)
  }, [lines.length])

  return (
    <div className="relative flex h-[230px] flex-col justify-end overflow-hidden px-6 pt-6 pb-4 sm:px-7">
      {/* Blurred active cover melting softly into the card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          maskImage:
            'linear-gradient(180deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.75) 62%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(180deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.75) 62%, transparent 100%)',
        }}
      >
        <img
          src={track.coverImage}
          alt=""
          className="h-full w-full scale-125 object-cover blur-2xl saturate-140 transition-all duration-700"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.42) 60%, rgba(0,0,0,0.68) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 flex flex-col gap-2.5">
        {lines.map((entry, idx) => {
          const isActive = idx === activeLine
          return (
            <button
              key={`${track.id}-${entry.time}`}
              type="button"
              onClick={() => setActiveLine(idx)}
              className={`text-left leading-snug tracking-tight transition-all duration-300 ${
                isActive
                  ? 'origin-left scale-[1.02] text-[17px] font-bold text-white sm:text-[18px]'
                  : 'text-sm font-medium text-white/45 hover:text-white/75'
              }`}
              style={{ color: isActive ? '#ffffff' : undefined }}
            >
              <span
                className="transition-colors duration-300"
                style={{
                  textShadow: isActive ? `0 2px 18px ${primary}66` : 'none',
                }}
              >
                {entry.text}
              </span>
            </button>
          )
        })}
      </div>

      <p className="relative z-10 mt-4 font-mono text-[10px] tracking-wide text-white/60 uppercase">
        {track.title} · {track.artist}
      </p>
    </div>
  )
}

const EQ_BANDS = ['60', '230', '910', '3.6k', '14k']
const EQ_PRESETS = {
  Flat: [50, 50, 50, 50, 50],
  Bass: [84, 72, 48, 52, 58],
  Vocal: [36, 48, 78, 74, 52],
  Warm: [68, 66, 56, 42, 34],
}
const SPEEDS = ['1.0×', '1.25×', '1.5×']

function EqualizerVisual({ accent }) {
  const [preset, setPreset] = useState('Warm')
  const [bands, setBands] = useState(EQ_PRESETS.Warm)
  const [speedIdx, setSpeedIdx] = useState(0)
  const pillBg = accent?.pillBg || '#8e4848'
  const primary = accent?.primary || '#e09a97'

  const handlePreset = (name) => {
    setPreset(name)
    setBands(EQ_PRESETS[name])
  }

  const handleBandChange = (idx, value) => {
    setPreset(null)
    setBands((prev) => prev.map((v, i) => (i === idx ? Number(value) : v)))
  }

  return (
    <div className="flex h-[230px] flex-col justify-between px-5 pt-5 pb-3 sm:px-6">
      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1">
          {Object.keys(EQ_PRESETS).map((name) => {
            const isActive = preset === name
            return (
              <button
                key={name}
                type="button"
                onClick={() => handlePreset(name)}
                className={`rounded-full px-2.5 py-1 text-[10px] font-medium transition-colors ${
                  isActive
                    ? 'text-white'
                    : 'text-[var(--text-secondary)]/80 hover:bg-white/[0.06] hover:text-[var(--text-primary)]'
                }`}
                style={{ backgroundColor: isActive ? pillBg : undefined }}
              >
                {name}
              </button>
            )
          })}
        </div>

        <button
          type="button"
          onClick={() => setSpeedIdx((prev) => (prev + 1) % SPEEDS.length)}
          aria-label={`Playback speed ${SPEEDS[speedIdx]}. Click to cycle`}
          className="shrink-0 rounded-full bg-white/[0.06] px-2.5 py-1 font-mono text-[10px] font-semibold text-[var(--text-primary)] transition hover:bg-white/[0.12]"
        >
          {SPEEDS[speedIdx]}
        </button>
      </div>

      {/* Real interactive 5-band vertical sliders */}
      <div className="grid flex-1 grid-cols-5 items-center gap-2 pt-3 pb-1">
        {EQ_BANDS.map((freq, idx) => {
          const val = bands[idx]
          return (
            <div key={freq} className="flex h-full flex-col items-center justify-between gap-2">
              <div className="relative flex h-[112px] w-7 items-center justify-center">
                <div className="h-full w-1 rounded-full bg-white/10" />
                <motion.div
                  animate={{ height: `${val}%` }}
                  transition={SPRING}
                  className="pointer-events-none absolute bottom-0 w-1 rounded-full"
                  style={{
                    background: `linear-gradient(180deg, ${primary}, ${pillBg})`,
                  }}
                />
                <motion.div
                  animate={{ bottom: `calc(${val}% - 6px)` }}
                  transition={SPRING}
                  className="pointer-events-none absolute h-3 w-3 rounded-full bg-white shadow-[0_2px_8px_rgba(0,0,0,0.4)]"
                />
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={val}
                  aria-label={`${freq} Hz band`}
                  onChange={(e) => handleBandChange(idx, e.target.value)}
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                  style={{ writingMode: 'vertical-lr', direction: 'rtl' }}
                />
              </div>
              <span className="font-mono text-[9px] text-[var(--text-muted)]">{freq}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function OfflineDownloadsVisual({ accent }) {
  const [tab, setTab] = useState('downloads')
  const pillBg = accent?.pillBg || '#8e4848'
  const primary = accent?.primary || '#e09a97'

  const items =
    tab === 'downloads'
      ? DEMO_TRACKS.map((track, idx) => ({
          track,
          status: idx === 2 ? 'Saved · HQ' : 'Saved',
          saved: true,
        }))
      : DEMO_TRACKS.slice(0, 2).map((track, idx) => ({
          track,
          status: idx === 0 ? 'Cached · 4.2 MB' : 'Cached · 3.8 MB',
          saved: false,
        }))

  return (
    <div className="flex h-[230px] flex-col justify-between px-5 pt-5 pb-3 sm:px-6">
      <div className="flex items-center justify-between gap-2">
        <div
          role="tablist"
          aria-label="Offline storage view"
          className="inline-flex rounded-full bg-white/[0.05] p-0.5"
        >
          {[
            { id: 'downloads', label: 'Downloads (3)' },
            { id: 'cached', label: 'Cached (2)' },
          ].map((opt) => {
            const isActive = tab === opt.id
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setTab(opt.id)}
                className={`relative rounded-full px-3 py-1 text-[10px] font-medium transition-colors ${
                  isActive
                    ? 'text-white'
                    : 'text-[var(--text-secondary)]/80 hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="feature-offline-tab"
                    transition={SPRING}
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: pillBg }}
                  />
                )}
                <span className="relative z-10 whitespace-nowrap">{opt.label}</span>
              </button>
            )
          })}
        </div>

        {tab === 'downloads' ? (
          <Download className="h-3.5 w-3.5 shrink-0" style={{ color: primary }} />
        ) : (
          <HardDrive className="h-3.5 w-3.5 shrink-0" style={{ color: primary }} />
        )}
      </div>

      <motion.div
        key={tab}
        initial={{ opacity: 0.72, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={SPRING}
        className="flex flex-1 flex-col justify-center gap-1.5 py-2"
      >
        {items.map(({ track, status, saved }) => (
          <div key={`${tab}-${track.id}`} className="flex items-center gap-2.5 py-1.5">
            <img
              src={track.coverImage}
              alt=""
              className="h-9 w-9 shrink-0 rounded-lg object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-[var(--text-primary)]">
                {track.title}
              </p>
              <p className="truncate text-[10px] text-[var(--text-muted)]">{track.artist}</p>
            </div>
            <span
              className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] font-medium"
              style={{ color: saved ? primary : 'var(--text-secondary)' }}
            >
              {saved && <Check className="h-3 w-3" />}
              {status}
            </span>
          </div>
        ))}
      </motion.div>

      <div className="flex items-center justify-between pt-1.5 font-mono text-[10px] text-[var(--text-muted)]">
        <span>Standard 4.5 MB</span>
        <span>HTTP/3 17.7 MB</span>
      </div>
    </div>
  )
}

export function BentoMiniPreview({ previewKey }) {
  const accent = useThemeStore((s) => s.accent)
  const activeCover = useThemeStore((s) => s.activeCover)

  switch (previewKey) {
    case 'nav-rail':
      return <NavRailVisual accent={accent} />
    case 'wavy-seekbar':
      return <WavySeekbarVisual accent={accent} />
    case 'synced-lyrics':
      return <SyncedLyricsVisual accent={accent} activeCover={activeCover} />
    case 'eq-speed':
      return <EqualizerVisual accent={accent} />
    case 'offline-downloads':
      return <OfflineDownloadsVisual accent={accent} />
    default:
      return null
  }
}

export default BentoMiniPreview
