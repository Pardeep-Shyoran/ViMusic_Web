import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  BarChart3,
  Clock,
  Compass,
  Download,
  Heart,
  Infinity as InfinityIcon,
  Library,
  ListMusic,
  Pause,
  PictureInPicture2,
  Play,
  Search,
  Sparkles,
} from 'lucide-react'
import { DEMO_TRACKS } from '../../data/demoTracks'
import { useThemeStore } from '../../store/useThemeStore'
import { WavySeekbar } from '../ui/WavySeekbar'

const SPRING = { type: 'spring', stiffness: 420, damping: 32 }

const NAV_ITEMS = [
  { id: 'picks', label: 'Quick picks', icon: Compass },
  { id: 'songs', label: 'Songs', icon: Sparkles },
  { id: 'playlists', label: 'Playlists', icon: Library },
  { id: 'search', label: 'Search', icon: Search },
]

function NavRailPreview({ accent }) {
  const [active, setActive] = useState('picks')
  const pillBg = accent?.pillBg || '#8e4848'
  const primary = accent?.primary || '#e09a97'

  return (
    <div className="tonal-surface flex items-center justify-between gap-4 rounded-2xl p-3.5">
      <div className="flex flex-col gap-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = active === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(item.id)}
              className={`relative flex items-center gap-2 rounded-full px-3 py-1.5 text-left text-[11px] font-medium transition-colors ${
                isActive ? 'text-white' : 'text-[#c4b5b2]/75 hover:text-[#f6f1ef]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="bento-nav-rail-pill"
                  transition={SPRING}
                  className="absolute inset-0 rounded-full"
                  style={{ backgroundColor: `${pillBg}cc` }}
                />
              )}
              <Icon
                className="relative z-10 h-3.5 w-3.5 shrink-0"
                style={{ color: isActive ? '#ffffff' : undefined }}
              />
              <span className="relative z-10 whitespace-nowrap">{item.label}</span>
            </button>
          )
        })}
      </div>

      <div className="flex flex-1 flex-col gap-2 overflow-hidden">
        {[0.85, 0.62, 0.45].map((w, i) => (
          <div key={i} className="flex items-center gap-2.5 rounded-xl bg-white/[0.04] p-2">
            <span
              className="h-7 w-7 shrink-0 rounded-lg transition-colors duration-500"
              style={{
                background:
                  i === 0
                    ? `linear-gradient(135deg, ${pillBg}, ${primary}66)`
                    : 'rgba(255,244,238,0.08)',
              }}
            />
            <div className="min-w-0 flex-1 space-y-1.5">
              <div
                className="h-2 rounded-full bg-white/25"
                style={{ width: `${Math.round(w * 100)}%` }}
              />
              <div className="h-1.5 w-1/2 rounded-full bg-white/10" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function SeekbarPreview({ accent }) {
  const [playing, setPlaying] = useState(true)
  const [wavy, setWavy] = useState(true)
  const [progress, setProgress] = useState(0.56)
  const pillBg = accent?.pillBg || '#8e4848'

  useEffect(() => {
    if (!playing) return undefined
    const id = window.setInterval(() => {
      setProgress((prev) => (prev >= 0.96 ? 0.14 : prev + 0.006))
    }, 120)
    return () => window.clearInterval(id)
  }, [playing])

  return (
    <div className="tonal-surface flex flex-col gap-3 rounded-2xl p-3.5">
      <div className="flex items-center gap-2.5">
        <motion.button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          whileTap={{ scale: 0.94 }}
          aria-label={playing ? 'Pause seekbar preview' : 'Play seekbar preview'}
          animate={{ borderRadius: playing ? 12 : 999 }}
          transition={SPRING}
          className="flex h-10 w-14 shrink-0 items-center justify-center text-white shadow-sm"
          style={{ backgroundColor: pillBg }}
        >
          {playing ? (
            <Pause className="h-4 w-4 fill-current" />
          ) : (
            <Play className="ml-0.5 h-4 w-4 fill-current" />
          )}
        </motion.button>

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

      <div className="flex items-center justify-between text-[11px]">
        <span className="text-[#c4b5b2]/80">Drag to scrub · Tap button</span>
        <button
          type="button"
          onClick={() => setWavy((w) => !w)}
          className="rounded-full bg-white/[0.08] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#f6f1ef] transition hover:bg-white/[0.15]"
        >
          {wavy ? 'Wavy' : 'Static'}
        </button>
      </div>
    </div>
  )
}

function LockscreenPipPreview({ accent, activeCover }) {
  const pillBg = accent?.pillBg || '#8e4848'
  const controlBg = accent?.controlBg || '#3a2223'
  const track = DEMO_TRACKS.find((t) => t.coverImage === activeCover) || DEMO_TRACKS[0]
  const cover = track.coverImage

  return (
    <div className="tonal-surface relative flex h-[126px] items-center justify-between gap-3 overflow-hidden rounded-2xl p-3.5">
      {/* Mini lockscreen card */}
      <div
        className="flex h-full flex-1 flex-col justify-between rounded-xl p-2.5"
        style={{ backgroundColor: `${controlBg}cc` }}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs font-semibold text-white">7:32</span>
          <span className="h-1.5 w-8 rounded-full bg-white/25" />
        </div>
        <div className="flex items-center gap-2">
          <img src={cover} alt="" className="h-8 w-8 rounded-lg object-cover" />
          <div className="min-w-0 flex-1">
            <div className="truncate text-[11px] font-semibold text-white">{track.title}</div>
            <div className="mt-1 h-1 w-full rounded-full bg-white/15">
              <div className="h-full w-3/5 rounded-full bg-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Floating 1:1 PiP tile */}
      <motion.div
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative flex h-[92px] w-[92px] shrink-0 overflow-hidden rounded-2xl shadow-xl"
      >
        <img src={cover} alt="" className="h-full w-full object-cover" />
        <div
          className="absolute inset-0 flex flex-col justify-between p-2"
          style={{
            background: 'linear-gradient(180deg, rgba(0,0,0,0.22) 0%, rgba(0,0,0,0.72) 100%)',
          }}
        >
          <span className="self-end rounded-full bg-black/45 p-1 text-white/90 backdrop-blur-md">
            <PictureInPicture2 className="h-3 w-3" />
          </span>
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-medium text-white/90">PiP 1:1</span>
            <span
              className="flex h-5 w-5 items-center justify-center rounded-full text-white"
              style={{ backgroundColor: pillBg }}
            >
              <Pause className="h-2.5 w-2.5 fill-current" />
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

function OfflineCachePreview({ accent }) {
  const [variant, setVariant] = useState('standard')
  const pillBg = accent?.pillBg || '#8e4848'
  const primary = accent?.primary || '#e09a97'

  const isStandard = variant === 'standard'
  const transportLabel = isStandard ? 'OkHttp + Brotli' : 'kathttp3 / QUIC'
  const noteLabel = isStandard ? 'Smallest universal APK' : 'Experimental QUIC engine'

  return (
    <div className="tonal-surface flex flex-col gap-3 rounded-2xl p-3.5">
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex rounded-full bg-black/25 p-0.5">
          {[
            { id: 'standard', label: 'Standard · 4.5 MB' },
            { id: 'http3', label: 'HTTP/3 · 17.7 MB' },
          ].map((opt) => {
            const active = variant === opt.id
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setVariant(opt.id)}
                className={`relative rounded-full px-2.5 py-1 text-[10px] font-medium transition-colors ${
                  active ? 'text-white' : 'text-[#c4b5b2]/75 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="bento-offline-pill"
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

        <Download className="h-3.5 w-3.5 shrink-0" style={{ color: primary }} />
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className="truncate text-[#f6f1ef]">
            <span className="font-mono text-[#c4b5b2]">{transportLabel}</span>
            <span className="mx-1.5 text-[#8f7f7d]">·</span>
            <span className="text-[#c4b5b2]">{noteLabel}</span>
          </span>
          <span className="shrink-0 font-mono text-[10px] font-medium text-[#f6f1ef]">
            Cached · Ready offline
          </span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <motion.div
            key={variant}
            initial={{ scaleX: 0.92, opacity: 0.8 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={SPRING}
            className="h-full w-full origin-left rounded-full"
            style={{ background: `linear-gradient(90deg, ${pillBg}, ${primary})` }}
          />
        </div>
      </div>
    </div>
  )
}

const LYRIC_SNIPPET = [
  'Amber light across the dashboard glass',
  'City hum dissolves into the lane',
  'Hold this quiet chord a second more',
]

function SyncedLyricsPreview({ accent }) {
  const [activeLine, setActiveLine] = useState(1)
  const primary = accent?.primary || '#e09a97'

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveLine((prev) => (prev + 1) % LYRIC_SNIPPET.length)
    }, 2600)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="tonal-surface flex flex-col gap-1.5 rounded-2xl p-3.5">
      {LYRIC_SNIPPET.map((line, idx) => {
        const active = idx === activeLine
        return (
          <button
            key={line}
            type="button"
            onClick={() => setActiveLine(idx)}
            className={`text-left text-xs leading-snug transition-all duration-300 sm:text-[13px] ${
              active
                ? 'translate-x-0.5 font-semibold text-white'
                : 'text-[#c4b5b2]/55 hover:text-[#c4b5b2]'
            }`}
            style={{ color: active ? primary : undefined }}
          >
            {line}
          </button>
        )
      })}
    </div>
  )
}

const EQ_HEIGHTS = [0.46, 0.82, 0.62, 0.9, 0.54]
const SPEEDS = ['1.0×', '1.25×', '1.5×']

function EqSpeedPreview({ accent }) {
  const [speedIdx, setSpeedIdx] = useState(0)
  const pillBg = accent?.pillBg || '#8e4848'
  const primary = accent?.primary || '#e09a97'

  return (
    <div className="tonal-surface flex items-center justify-between gap-4 rounded-2xl p-3.5">
      <div className="flex h-12 flex-1 items-end gap-2">
        {EQ_HEIGHTS.map((h, i) => (
          <motion.span
            key={i}
            animate={{
              height: [
                `${Math.round(h * 65)}%`,
                `${Math.round(h * 100)}%`,
                `${Math.round(h * 55)}%`,
              ],
            }}
            transition={{
              duration: 1.4 + i * 0.18,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-full rounded-full"
            style={{ background: `linear-gradient(180deg, ${primary}, ${pillBg})` }}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={() => setSpeedIdx((prev) => (prev + 1) % SPEEDS.length)}
        className="flex shrink-0 flex-col items-center rounded-xl px-3 py-2 text-white transition hover:brightness-110"
        style={{ backgroundColor: pillBg }}
      >
        <span className="font-mono text-xs font-bold">{SPEEDS[speedIdx]}</span>
        <span className="text-[9px] text-white/75">Speed</span>
      </button>
    </div>
  )
}

function PersistentQueuePreview({ accent }) {
  const [autoRadio, setAutoRadio] = useState(true)
  const pillBg = accent?.pillBg || '#8e4848'
  const primary = accent?.primary || '#e09a97'

  return (
    <div className="tonal-surface flex flex-col gap-2 rounded-2xl p-3.5">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#c4b5b2]">
          <ListMusic className="h-3.5 w-3.5" style={{ color: primary }} />
          Up next
        </span>
        <button
          type="button"
          onClick={() => setAutoRadio((r) => !r)}
          className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium transition-colors"
          style={{
            backgroundColor: autoRadio ? pillBg : 'rgba(255,244,238,0.08)',
            color: autoRadio ? '#ffffff' : '#c4b5b2',
          }}
        >
          <InfinityIcon className="h-3 w-3" />
          <span>Auto-radio</span>
        </button>
      </div>

      {DEMO_TRACKS.slice(0, 2).map((track, idx) => (
        <div key={track.id} className="flex items-center gap-2.5 rounded-xl bg-white/[0.04] p-1.5">
          <img src={track.coverImage} alt="" className="h-7 w-7 rounded-lg object-cover" />
          <div className="min-w-0 flex-1">
            <div className="truncate text-[11px] font-medium text-[#f6f1ef]">{track.title}</div>
            <div className="truncate text-[10px] text-[#c4b5b2]/70">{track.artist}</div>
          </div>
          {idx === 0 && <Heart className="mr-1 h-3 w-3 shrink-0" style={{ color: primary }} />}
        </div>
      ))}
    </div>
  )
}

function MonetStatsPreview() {
  const accent = useThemeStore((s) => s.accent)
  const setTrackTheme = useThemeStore((s) => s.setTrackTheme)

  const handleSelectTrack = (track) => {
    setTrackTheme(track)
  }

  const primary = accent?.primary || '#e09a97'
  const pillBg = accent?.pillBg || '#8e4848'

  return (
    <div className="tonal-surface flex flex-col gap-3 rounded-2xl p-3.5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-2">
        {DEMO_TRACKS.map((track) => {
          const isActive = accent?.name === track.accent?.name
          return (
            <button
              key={track.id}
              type="button"
              onClick={() => handleSelectTrack(track)}
              className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-medium transition ${
                isActive
                  ? 'bg-white/[0.14] text-white'
                  : 'bg-white/[0.04] text-[#c4b5b2] hover:bg-white/[0.09] hover:text-white'
              }`}
            >
              <span
                className="h-3 w-3 rounded-full"
                style={{
                  backgroundColor: track.accent?.pillBg || '#8e4848',
                  boxShadow: isActive ? `0 0 0 2px ${track.accent?.primary || '#e09a97'}` : 'none',
                }}
              />
              <span>{track.accent?.name || track.title}</span>
            </button>
          )
        })}
      </div>

      {/* Mini bronze Listening Stats bars */}
      <div className="flex items-center gap-3 rounded-xl bg-white/[0.04] px-3 py-2">
        <div className="flex items-center gap-1.5 text-[10px] text-[#c4b5b2]">
          <BarChart3 className="h-3.5 w-3.5" style={{ color: primary }} />
          <span className="font-mono font-semibold text-[#f6f1ef]">14h</span>
          <Clock className="ml-1 h-3 w-3 text-[#8f7f7d]" />
        </div>
        <div className="flex h-6 items-end gap-1">
          {[35, 65, 48, 88, 72, 100, 60].map((v, idx) => (
            <span
              key={idx}
              className="w-1.5 rounded-full transition-colors duration-500"
              style={{
                height: `${v}%`,
                backgroundColor: idx === 5 ? primary : `${pillBg}aa`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export function BentoMiniPreview({ previewKey }) {
  const accent = useThemeStore((s) => s.accent)
  const activeCover = useThemeStore((s) => s.activeCover)

  switch (previewKey) {
    case 'nav-rail':
      return <NavRailPreview accent={accent} />
    case 'wavy-seekbar':
      return <SeekbarPreview accent={accent} />
    case 'lockscreen-pip':
      return <LockscreenPipPreview accent={accent} activeCover={activeCover} />
    case 'offline-cache':
      return <OfflineCachePreview accent={accent} />
    case 'synced-lyrics':
      return <SyncedLyricsPreview accent={accent} />
    case 'eq-speed':
      return <EqSpeedPreview accent={accent} />
    case 'persistent-queue':
      return <PersistentQueuePreview accent={accent} />
    case 'monet-stats':
      return <MonetStatsPreview />
    default:
      return null
  }
}

export default BentoMiniPreview
