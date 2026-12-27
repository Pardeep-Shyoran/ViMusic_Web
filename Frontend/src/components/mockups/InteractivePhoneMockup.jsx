import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Activity,
  Heart,
  Infinity as InfinityIcon,
  Layers,
  ListMusic,
  Minus,
  Moon,
  MoreHorizontal,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Sparkles,
  Square,
  Wifi,
  X,
} from 'lucide-react'
import { DEMO_TRACKS } from '../../data/demoTracks'
import { useThemeStore } from '../../store/useThemeStore'
import { formatDuration } from '../../utils/formatters'
import { WavySeekbar } from '../ui/WavySeekbar'

const FALLBACK_TRACK = {
  id: 'afterglow',
  title: 'Afterglow',
  artist: 'Reya Sen',
  album: 'Velvet Hours',
  duration: 214,
  accent: {
    name: 'Crimson',
    primary: '#e09a97',
    secondary: '#8e4848',
    pillBg: '#8e4848',
    controlBg: '#3a2223',
    surface: 'var(--surface-bg)',
    glow: 'rgba(142, 72, 72, 0.45)',
  },
  coverGradient: 'linear-gradient(145deg, #2a1516 0%, #6d3133 52%, #1a0f10 100%)',
  coverImage: null,
  lyrics: [{ time: 0, text: 'Tap artwork to toggle synced lyrics' }],
}

const TRACKS = Array.isArray(DEMO_TRACKS) && DEMO_TRACKS.length > 0 ? DEMO_TRACKS : [FALLBACK_TRACK]

function withAlpha(hex, alphaHex, fallback) {
  return typeof hex === 'string' && /^#[0-9a-f]{6}$/i.test(hex) ? `${hex}${alphaHex}` : fallback
}

function getTrackTokens(track) {
  const accent = track?.accent || FALLBACK_TRACK.accent
  return {
    name: accent.name || 'Crimson',
    primary: accent.primary || '#e09a97',
    secondary: accent.secondary || '#8e4848',
    pillBg: accent.pillBg || accent.secondary || '#8e4848',
    controlBg: accent.controlBg || '#3a2223',
    surface: accent.surface || 'var(--surface-bg)',
    glow: accent.glow || 'rgba(142, 72, 72, 0.45)',
  }
}

export function InteractivePhoneMockup({ className = '' }) {
  const [slideDir, setSlideDir] = useState(1)
  const [isPlaying, setIsPlaying] = useState(true)
  const [elapsed, setElapsed] = useState(64)
  const [wavy, setWavy] = useState(true)
  const [showLyrics, setShowLyrics] = useState(false)
  const [showQueue, setShowQueue] = useState(false)
  const [autoRadio, setAutoRadio] = useState(true)
  const [showRemaining, setShowRemaining] = useState(false)
  const [likedIds, setLikedIds] = useState(() => new Set([TRACKS[0]?.id]))
  const [heartBurstKey, setHeartBurstKey] = useState(0)
  const [showHeartBurst, setShowHeartBurst] = useState(false)

  const tapTimerRef = useRef(null)
  const heartTimerRef = useRef(null)
  const dragOccurredRef = useRef(false)
  const activeLyricRef = useRef(null)
  const elapsedRef = useRef(64)

  const surface = useThemeStore((s) => s.surface)
  const glassMode = useThemeStore((s) => s.glassMode)
  const activeCover = useThemeStore((s) => s.activeCover)
  const toggleSurface = useThemeStore((s) => s.toggleSurface)
  const toggleGlassMode = useThemeStore((s) => s.toggleGlassMode)
  const setAccent = useThemeStore((s) => s.setAccent)
  const setActiveCover = useThemeStore((s) => s.setActiveCover)
  const setTrackTheme = useThemeStore((s) => s.setTrackTheme)

  const globalTrackIndex = TRACKS.findIndex((t) => t.coverImage === activeCover)
  const trackIndex = globalTrackIndex >= 0 ? globalTrackIndex : 0
  const track = TRACKS[trackIndex] || FALLBACK_TRACK
  const tokens = getTrackTokens(track)
  const isAmoled = surface === 'amoled'
  const isGlass = glassMode === 'glass'
  const duration = Math.max(1, Number(track.duration) || 214)
  const progress = Math.min(1, Math.max(0, elapsed / duration))
  const isLiked = likedIds.has(track.id)

  const applyTrackTheme = useCallback(
    (nextTrack) => {
      if (!nextTrack) return
      if (typeof setTrackTheme === 'function') {
        setTrackTheme(nextTrack)
        return
      }
      if (nextTrack.accent) setAccent(nextTrack.accent)
      if (nextTrack.coverImage && typeof setActiveCover === 'function') {
        setActiveCover(nextTrack.coverImage)
      }
    },
    [setAccent, setActiveCover, setTrackTheme]
  )

  const goToTrack = useCallback(
    (nextIdx, direction = 1) => {
      const wrapped = (nextIdx + TRACKS.length) % TRACKS.length
      setSlideDir(direction)
      elapsedRef.current = 0
      setElapsed(0)
      applyTrackTheme(TRACKS[wrapped])
    },
    [applyTrackTheme]
  )

  const handleNext = useCallback(() => {
    goToTrack(trackIndex + 1, 1)
  }, [goToTrack, trackIndex])

  const handlePrev = useCallback(() => {
    if (elapsedRef.current > 5) {
      elapsedRef.current = 0
      setElapsed(0)
      return
    }
    goToTrack(trackIndex - 1, -1)
  }, [goToTrack, trackIndex])

  // Real ticking playback timer (StrictMode-safe via ref)
  useEffect(() => {
    if (!isPlaying) return undefined
    const interval = setInterval(() => {
      const next = elapsedRef.current + 0.1
      if (next >= duration) {
        goToTrack(trackIndex + 1, 1)
      } else {
        elapsedRef.current = next
        setElapsed(next)
      }
    }, 100)
    return () => clearInterval(interval)
  }, [isPlaying, duration, trackIndex, goToTrack])

  useEffect(
    () => () => {
      if (tapTimerRef.current) clearTimeout(tapTimerRef.current)
      if (heartTimerRef.current) clearTimeout(heartTimerRef.current)
    },
    []
  )

  const lyrics = useMemo(
    () =>
      Array.isArray(track.lyrics) && track.lyrics.length > 0 ? track.lyrics : FALLBACK_TRACK.lyrics,
    [track.lyrics]
  )

  const activeLyricIndex = useMemo(() => {
    let idx = 0
    for (let i = 0; i < lyrics.length; i += 1) {
      if ((lyrics[i]?.time ?? 0) <= elapsed + 0.15) idx = i
    }
    return idx
  }, [lyrics, elapsed])

  useEffect(() => {
    if (showLyrics && activeLyricRef.current) {
      activeLyricRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }, [activeLyricIndex, showLyrics])

  const toggleLike = () => {
    setLikedIds((prev) => {
      const next = new Set(prev)
      if (next.has(track.id)) {
        next.delete(track.id)
      } else {
        next.add(track.id)
      }
      return next
    })
  }

  const triggerHeartBurst = () => {
    setLikedIds((prev) => {
      const next = new Set(prev)
      next.add(track.id)
      return next
    })
    setHeartBurstKey((k) => k + 1)
    setShowHeartBurst(true)
    if (heartTimerRef.current) clearTimeout(heartTimerRef.current)
    heartTimerRef.current = setTimeout(() => setShowHeartBurst(false), 720)
  }

  const handleArtworkClick = () => {
    if (dragOccurredRef.current) {
      dragOccurredRef.current = false
      return
    }
    if (tapTimerRef.current) {
      clearTimeout(tapTimerRef.current)
      tapTimerRef.current = null
      triggerHeartBurst()
      return
    }
    tapTimerRef.current = setTimeout(() => {
      tapTimerRef.current = null
      setShowQueue(false)
      setShowLyrics((prev) => !prev)
    }, 220)
  }

  const handleArtworkDragEnd = (_event, info) => {
    if (Math.abs(info.offset.x) > 12) {
      dragOccurredRef.current = true
      setTimeout(() => {
        dragOccurredRef.current = false
      }, 60)
    }
    if (info.offset.x < -55 || info.velocity.x < -420) {
      goToTrack(trackIndex + 1, 1)
    } else if (info.offset.x > 55 || info.velocity.x > 420) {
      goToTrack(trackIndex - 1, -1)
    }
  }

  const handleSeek = (fraction) => {
    const next = fraction * duration
    elapsedRef.current = next
    setElapsed(next)
  }

  const handleLyricSeek = (e, time) => {
    e.stopPropagation()
    const next = Math.max(0, Math.min(duration, time))
    elapsedRef.current = next
    setElapsed(next)
    setIsPlaying(true)
  }

  const screenBg = isAmoled ? '#000000' : tokens.surface

  return (
    <div
      className={`mx-auto flex w-full max-w-[318px] flex-col items-center sm:max-w-[336px] ${className}`}
    >
      {/* Phone frame matching real ViMusic Modern Player */}
      <div
        className="relative w-full rounded-[44px] border border-[#fff4ee]/15 p-[8px] transition-shadow duration-700"
        style={{
          background:
            'linear-gradient(155deg, rgba(255,244,238,0.16) 0%, rgba(255,244,238,0.03) 40%, rgba(255,244,238,0.08) 100%)',
          boxShadow: `0 34px 90px rgba(0,0,0,0.72), 0 0 80px ${tokens.glow}`,
        }}
      >
        {/* Screen */}
        <div
          className="relative flex flex-col overflow-hidden rounded-[36px] px-5 pt-3 pb-3.5 transition-colors duration-700"
          style={{ backgroundColor: screenBg }}
        >
          {/* Full-bleed blurred album backdrop inside phone */}
          {track.coverImage && (
            <img
              src={track.coverImage}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover transition-opacity duration-700"
              style={{
                filter: 'blur(48px) saturate(140%)',
                opacity: isAmoled ? 0.22 : 0.42,
              }}
            />
          )}
          {/* Warm dark vertical Monet scrim matching 1.png */}
          <div
            className="pointer-events-none absolute inset-0 transition-colors duration-700"
            style={{
              background: isAmoled
                ? `linear-gradient(180deg, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.88) 62%, ${tokens.pillBg}30 100%)`
                : `linear-gradient(180deg, ${tokens.surface}b8 0%, ${tokens.surface}de 58%, ${tokens.pillBg}44 100%)`,
            }}
          />

          {/* Minimal Android status bar matching 1.png */}
          <div className="relative z-10 mb-5 flex items-center justify-between px-1 text-[11px] font-semibold text-[#f6f1ef]/90">
            <span className="tracking-tight tabular-nums">7:32</span>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <div className="flex items-end gap-[1.5px]">
                <span className="h-1 w-[2px] rounded-full bg-[#f6f1ef]/90" />
                <span className="h-1.5 w-[2px] rounded-full bg-[#f6f1ef]/90" />
                <span className="h-2 w-[2px] rounded-full bg-[#f6f1ef]/90" />
                <span className="h-2.5 w-[2px] rounded-full bg-[#f6f1ef]/90" />
              </div>
              <Wifi className="h-3 w-3" />
              <div className="flex h-2.5 w-5 items-center rounded-[3px] border border-[#f6f1ef]/60 p-[1px]">
                <div className="h-full w-4/5 rounded-[1px] bg-[#f6f1ef]" />
              </div>
            </div>
          </div>

          {/* Clean square rounded artwork — ZERO overlaid badges or hints */}
          <div className="relative z-10 mx-auto aspect-square w-full overflow-hidden rounded-2xl shadow-[0_20px_48px_rgba(0,0,0,0.5)]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={track.id}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={handleArtworkDragEnd}
                onClick={handleArtworkClick}
                initial={{ opacity: 0, x: slideDir * 36, scale: 0.97 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: slideDir * -36, scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                className="relative h-full w-full cursor-pointer select-none"
                style={{ background: track.coverGradient || FALLBACK_TRACK.coverGradient }}
                aria-label={`${track.title} artwork. Tap for lyrics, double-tap to like, swipe to switch tracks`}
              >
                {track.coverImage && (
                  <img
                    src={track.coverImage}
                    alt={`${track.title} by ${track.artist}`}
                    width={900}
                    height={900}
                    fetchPriority={trackIndex === 0 ? 'high' : 'auto'}
                    decoding="async"
                    className="h-full w-full object-cover"
                    draggable={false}
                  />
                )}

                {/* Synced Lyrics Overlay (on single tap or overflow ...) */}
                <AnimatePresence>
                  {showLyrics && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className={`absolute inset-0 flex flex-col p-4 ${isGlass ? 'backdrop-blur-xl' : ''}`}
                      style={{
                        backgroundColor: isGlass
                          ? isAmoled
                            ? 'rgba(0,0,0,0.72)'
                            : withAlpha(tokens.surface, 'b3', 'rgba(0,0,0,0.72)')
                          : isAmoled
                            ? 'rgba(0,0,0,0.94)'
                            : withAlpha(tokens.surface, 'f2', 'var(--surface-bg)'),
                      }}
                    >
                      <div className="mb-2 flex items-center justify-between text-[10px] font-semibold tracking-wider text-[#c4b5b2]/80 uppercase">
                        <span>Lyrics</span>
                        <span className="font-mono text-[10px] text-[#8f7f7d]">Tap to seek</span>
                      </div>
                      <div className="flex-1 space-y-2.5 overflow-y-auto pr-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                        {lyrics.map((line, i) => {
                          const isActive = i === activeLyricIndex
                          return (
                            <button
                              key={`${track.id}-${line.time}-${i}`}
                              ref={isActive ? activeLyricRef : null}
                              type="button"
                              onClick={(e) => handleLyricSeek(e, line.time)}
                              className={`block w-full cursor-pointer text-left text-[13px] leading-snug transition-all duration-300 ${
                                isActive
                                  ? 'scale-[1.01] font-bold text-[#f6f1ef]'
                                  : 'font-medium text-[#c4b5b2]/45 hover:text-[#f6f1ef]/80'
                              }`}
                              style={
                                isActive
                                  ? { textShadow: `0 0 16px ${tokens.primary}88` }
                                  : undefined
                              }
                            >
                              {line.text}
                            </button>
                          )
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Double-tap heart burst */}
                <AnimatePresence>
                  {showHeartBurst && (
                    <motion.div
                      key={heartBurstKey}
                      initial={{ opacity: 0, scale: 0.35 }}
                      animate={{ opacity: [0, 1, 1, 0], scale: [0.35, 1.2, 1.05, 1.4] }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.7, ease: 'easeOut' }}
                      className="pointer-events-none absolute inset-0 flex items-center justify-center"
                    >
                      <Heart
                        className="h-14 w-14 drop-shadow-[0_0_24px_rgba(0,0,0,0.65)]"
                        style={{ fill: tokens.primary, color: tokens.primary }}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Centered Title & Artist with persistent subtle Heart button */}
          <div className="relative z-10 mt-6 mb-5 flex items-center gap-2">
            <span className="h-8 w-8 shrink-0" aria-hidden="true" />
            <div className="min-w-0 flex-1 text-center">
              <p className="truncate text-[19px] font-bold tracking-tight text-[#f6f1ef]">
                {track.title}
              </p>
              <p className="mt-0.5 truncate text-[13px] font-medium text-[#c4b5b2]">
                {track.artist}
              </p>
            </div>
            <motion.button
              type="button"
              whileTap={{ scale: 0.82 }}
              onClick={toggleLike}
              aria-label={isLiked ? `Unlike ${track.title}` : `Like ${track.title}`}
              aria-pressed={isLiked}
              className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-[#fff4ee]/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fff4ee]/40"
            >
              <motion.span
                key={isLiked ? 'liked' : 'unliked'}
                initial={{ scale: 0.82 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 460, damping: 20 }}
                className="flex items-center justify-center"
              >
                <Heart
                  className="h-4.5 w-4.5 transition-colors"
                  style={
                    isLiked
                      ? { fill: tokens.primary, color: tokens.primary }
                      : { color: 'rgba(196,181,178,0.68)' }
                  }
                />
              </motion.span>
            </motion.button>
          </div>

          {/* Signature Row 1: Wide Monet Play/Pause Bar + Circular Next button */}
          <div className="relative z-10 flex items-center gap-3">
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              animate={{ borderRadius: isPlaying ? 16 : 30 }}
              transition={{ type: 'spring', stiffness: 420, damping: 26 }}
              className="flex h-13 flex-1 cursor-pointer items-center justify-center text-[#ffffff] shadow-[inset_0_1px_0_rgba(255,248,244,0.18)] transition-colors duration-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fff4ee]/45"
              style={{ backgroundColor: tokens.pillBg }}
            >
              {isPlaying ? (
                <Pause className="h-5 w-5 fill-current" />
              ) : (
                <Play className="ml-0.5 h-5 w-5 fill-current" />
              )}
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={handleNext}
              aria-label="Next track"
              className="flex h-13 w-13 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#f6f1ef] shadow-[inset_0_1px_0_rgba(255,248,244,0.1)] transition-colors duration-700 hover:brightness-115 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fff4ee]/40"
              style={{ backgroundColor: tokens.controlBg }}
            >
              <SkipForward className="h-4.5 w-4.5 fill-current" />
            </motion.button>
          </div>

          {/* Signature Row 2: Circular Prev button + Thick crisp white WavySeekbar */}
          <div className="relative z-10 mt-3.5 flex items-center gap-3">
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={handlePrev}
              aria-label="Previous track"
              className="flex h-13 w-13 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#f6f1ef] shadow-[inset_0_1px_0_rgba(255,248,244,0.1)] transition-colors duration-700 hover:brightness-115 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fff4ee]/40"
              style={{ backgroundColor: tokens.controlBg }}
            >
              <SkipBack className="h-4.5 w-4.5 fill-current" />
            </motion.button>

            <div className="min-w-0 flex-1 pt-2">
              <WavySeekbar
                variant="modern"
                progress={progress}
                duration={duration}
                isPlaying={isPlaying}
                wavy={wavy}
                onSeek={handleSeek}
                showRemaining={showRemaining}
                onToggleTimeMode={() => setShowRemaining((prev) => !prev)}
              />
            </div>
          </div>

          {/* Signature Bottom Frosted Pill: Infinity (Auto-radio) · Queue · Overflow (Lyrics) */}
          <div
            className={`relative z-10 mt-6 flex items-center justify-between rounded-full px-4 py-1.5 shadow-[inset_0_1px_0_rgba(255,248,244,0.12)] transition-all duration-700 ${
              isGlass ? 'backdrop-blur-xl' : ''
            }`}
            style={{
              backgroundColor: isGlass ? `${tokens.controlBg}cc` : tokens.controlBg,
            }}
          >
            <button
              type="button"
              onClick={() => setAutoRadio((r) => !r)}
              aria-label="Toggle auto-radio"
              aria-pressed={autoRadio}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-opacity hover:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              style={{
                color: autoRadio ? '#f6f1ef' : 'rgba(246,241,239,0.42)',
                opacity: autoRadio ? 1 : 0.7,
              }}
            >
              <InfinityIcon className="h-4.5 w-4.5" />
            </button>

            <button
              type="button"
              onClick={() => {
                setShowLyrics(false)
                setShowQueue((q) => !q)
              }}
              aria-label="Toggle playback queue"
              aria-pressed={showQueue}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors hover:text-[#f6f1ef] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              style={{ color: showQueue ? tokens.primary : 'rgba(246,241,239,0.9)' }}
            >
              <ListMusic className="h-4.5 w-4.5" />
            </button>

            <button
              type="button"
              onClick={() => {
                setShowQueue(false)
                setShowLyrics((l) => !l)
              }}
              aria-label="Toggle synced lyrics"
              aria-pressed={showLyrics}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors hover:text-[#f6f1ef] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              style={{ color: showLyrics ? tokens.primary : 'rgba(246,241,239,0.9)' }}
            >
              <MoreHorizontal className="h-4.5 w-4.5" />
            </button>
          </div>

          {/* Gesture home indicator */}
          <div className="relative z-10 mt-3 flex justify-center">
            <span className="h-1 w-22 rounded-full bg-[#f6f1ef]/75" aria-hidden="true" />
          </div>

          {/* Compact slide-up Queue sheet */}
          <AnimatePresence>
            {showQueue && (
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 24 }}
                transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                className="absolute inset-x-3 bottom-3 z-20 rounded-3xl border border-[#fff4ee]/15 p-4 backdrop-blur-2xl"
                style={{
                  backgroundColor: isAmoled
                    ? 'rgba(0,0,0,0.92)'
                    : withAlpha(tokens.surface, 'eb', 'var(--surface-bg)'),
                }}
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-wider text-[#f6f1ef] uppercase">
                    Up Next · {autoRadio ? 'Auto-radio on' : 'Queue'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowQueue(false)}
                    aria-label="Close queue"
                    className="cursor-pointer rounded-full p-1 text-[#c4b5b2] hover:bg-[#fff4ee]/10 hover:text-[#f6f1ef]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="space-y-1.5">
                  {TRACKS.map((item, idx) => {
                    const active = idx === trackIndex
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          goToTrack(idx, idx >= trackIndex ? 1 : -1)
                          setShowQueue(false)
                        }}
                        className={`flex w-full cursor-pointer items-center gap-2.5 rounded-2xl p-2 text-left transition-colors ${
                          active ? 'bg-[#fff4ee]/[0.1]' : 'hover:bg-[#fff4ee]/[0.06]'
                        }`}
                      >
                        <div
                          className="h-9 w-9 shrink-0 overflow-hidden rounded-lg"
                          style={{ background: item.coverGradient }}
                        >
                          {item.coverImage && (
                            <img
                              src={item.coverImage}
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p
                            className="truncate text-xs font-semibold"
                            style={{ color: active ? tokens.primary : '#f6f1ef' }}
                          >
                            {item.title}
                          </p>
                          <p className="truncate text-[11px] text-[#8f7f7d]">{item.artist}</p>
                        </div>
                        <span className="font-mono text-[10px] text-[#8f7f7d]">
                          {formatDuration(item.duration)}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Compact external control strip below phone */}
      <div
        className={`mt-4 flex flex-wrap items-center justify-center gap-1.5 rounded-full border p-1.5 transition-all duration-300 ${
          isGlass
            ? 'glass-pill border-[#fff4ee]/12 bg-[#fff4ee]/[0.055]'
            : 'solid-panel border-[#fff4ee]/12 bg-[var(--solid-bg)]'
        }`}
      >
        {/* 3 Monet track swatches */}
        <div className="flex items-center gap-0.5 px-1" role="group" aria-label="Theme swatches">
          {TRACKS.map((item, idx) => {
            const t = getTrackTokens(item)
            const active = idx === trackIndex
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => goToTrack(idx, idx >= trackIndex ? 1 : -1)}
                aria-label={`Switch to ${t.name} theme (${item.title})`}
                title={`${item.title} · ${t.name}`}
                className="group flex h-6 w-6 cursor-pointer items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                <span
                  aria-hidden="true"
                  className="h-4 w-4 rounded-full border transition-transform duration-200 group-hover:scale-110"
                  style={{
                    backgroundColor: t.pillBg,
                    borderColor: active ? '#f6f1ef' : 'rgba(255,244,238,0.2)',
                    transform: active ? 'scale(1.14)' : 'scale(1)',
                  }}
                />
              </button>
            )
          })}
        </div>

        <span className="h-3.5 w-px bg-[#fff4ee]/12" aria-hidden="true" />

        <button
          type="button"
          onClick={toggleSurface}
          aria-pressed={isAmoled}
          className={`inline-flex min-h-6 cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
            isAmoled ? 'bg-[#fff4ee]/[0.14] text-[#f6f1ef]' : 'text-[#c4b5b2] hover:text-[#f6f1ef]'
          }`}
        >
          {isAmoled ? <Sparkles className="h-3 w-3" /> : <Moon className="h-3 w-3" />}
          <span>{isAmoled ? 'AMOLED' : 'Dark'}</span>
        </button>

        <button
          type="button"
          onClick={toggleGlassMode}
          aria-pressed={isGlass}
          className={`inline-flex min-h-6 cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
            isGlass ? 'bg-[#fff4ee]/[0.14] text-[#f6f1ef]' : 'text-[#c4b5b2] hover:text-[#f6f1ef]'
          }`}
        >
          {isGlass ? <Layers className="h-3 w-3" /> : <Square className="h-3 w-3" />}
          <span>{isGlass ? 'Glass' : 'Solid'}</span>
        </button>

        <button
          type="button"
          onClick={() => setWavy((w) => !w)}
          aria-pressed={wavy}
          className={`inline-flex min-h-6 cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
            wavy ? 'bg-[#fff4ee]/[0.14] text-[#f6f1ef]' : 'text-[#c4b5b2] hover:text-[#f6f1ef]'
          }`}
        >
          {wavy ? <Activity className="h-3 w-3" /> : <Minus className="h-3 w-3" />}
          <span>{wavy ? 'Wavy' : 'Static'}</span>
        </button>
      </div>

      {/* Subtle status cue for liked state */}
      {isLiked && <span className="sr-only">{track.title} is liked</span>}
    </div>
  )
}

export default InteractivePhoneMockup
