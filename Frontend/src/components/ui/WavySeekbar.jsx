import { useEffect, useMemo, useRef, useState } from 'react'
import { formatDuration } from '../../utils/formatters'

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function buildWavePath(startX, endX, centerY, amplitude, frequency, phase, step = 2.5) {
  const length = Math.max(0, endX - startX)
  if (length <= 0.5) return ''

  const points = []
  const count = Math.max(2, Math.ceil(length / step))

  for (let i = 0; i <= count; i += 1) {
    const x = startX + (length * i) / count
    const edgeFade = Math.min(1, (x - startX) / 6, (endX - x) / 6)
    const y =
      amplitude > 0.05
        ? centerY + Math.sin(x * frequency - phase) * amplitude * Math.max(0, edgeFade)
        : centerY
    points.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`)
  }

  return points.join(' ')
}

export function WavySeekbar({
  progress = 0,
  duration = 180,
  isPlaying = false,
  wavy = true,
  accentColor = '#e09a97',
  variant = 'modern',
  onSeek,
  showRemaining = false,
  onToggleTimeMode,
  showTimestamps = true,
  hideTimestamps = false,
  className = '',
}) {
  const trackRef = useRef(null)
  const [width, setWidth] = useState(240)
  const [isDragging, setIsDragging] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [dragProgress, setDragProgress] = useState(null)
  const [animState, setAnimState] = useState({ phase: 0, amp: isPlaying && wavy ? 1 : 0 })

  const phaseRef = useRef(0)
  const ampRef = useRef(isPlaying && wavy ? 1 : 0)
  const frameRef = useRef(null)
  const lastTimeRef = useRef(null)

  const isModern = variant === 'modern'
  const clampedProgress = clamp(dragProgress !== null ? dragProgress : progress, 0, 1)

  useEffect(() => {
    const el = trackRef.current
    if (!el) return undefined

    const updateWidth = () => {
      const next = el.getBoundingClientRect().width
      if (next > 0) setWidth(next)
    }

    updateWidth()
    if (typeof ResizeObserver === 'undefined') return undefined

    const observer = new ResizeObserver(updateWidth)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const targetAmp = isPlaying && wavy ? 1 : 0
    lastTimeRef.current = null

    const animate = (timestamp) => {
      if (lastTimeRef.current === null) lastTimeRef.current = timestamp
      const dt = Math.min(0.05, (timestamp - lastTimeRef.current) / 1000)
      lastTimeRef.current = timestamp

      const diff = targetAmp - ampRef.current
      ampRef.current += diff * Math.min(1, dt * 8)

      if (ampRef.current > 0.01 && (isPlaying || Math.abs(diff) > 0.01)) {
        phaseRef.current += dt * (isPlaying ? 4.2 : 1.1)
      }

      const settled = Math.abs(diff) < 0.008 && !isPlaying
      if (settled) {
        ampRef.current = targetAmp
      }

      setAnimState({ phase: phaseRef.current, amp: ampRef.current })

      if (!settled) {
        frameRef.current = requestAnimationFrame(animate)
      }
    }

    frameRef.current = requestAnimationFrame(animate)
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current)
    }
  }, [isPlaying, wavy])

  const height = 26
  const centerY = height / 2
  const padX = isModern ? 4 : 7
  const usableWidth = Math.max(10, width - padX * 2)
  const thumbX = padX + clampedProgress * usableWidth
  const waveAmp = (isModern ? 3.1 : 3.6) * animState.amp
  const waveFrequency = isModern ? 0.25 : 0.22
  const strokeColor = isModern ? '#ffffff' : accentColor
  const strokeWidth = isModern ? 3.2 : 3

  const activePath = useMemo(
    () => buildWavePath(padX, thumbX, centerY, waveAmp, waveFrequency, animState.phase),
    [padX, thumbX, centerY, waveAmp, waveFrequency, animState.phase]
  )

  const getFractionFromClientX = (clientX) => {
    const el = trackRef.current
    if (!el) return clampedProgress
    const rect = el.getBoundingClientRect()
    const x = clientX - rect.left - padX
    const span = Math.max(1, rect.width - padX * 2)
    return clamp(x / span, 0, 1)
  }

  const handlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return
    e.currentTarget.setPointerCapture?.(e.pointerId)
    const next = getFractionFromClientX(e.clientX)
    setIsDragging(true)
    setDragProgress(next)
    onSeek?.(next)
  }

  const handlePointerMove = (e) => {
    if (!isDragging) return
    const next = getFractionFromClientX(e.clientX)
    setDragProgress(next)
    onSeek?.(next)
  }

  const handlePointerUp = (e) => {
    if (!isDragging) return
    e.currentTarget.releasePointerCapture?.(e.pointerId)
    const next = getFractionFromClientX(e.clientX)
    setIsDragging(false)
    setDragProgress(null)
    onSeek?.(next)
  }

  const handleKeyDown = (e) => {
    if (!onSeek) return
    const step = e.shiftKey ? 0.1 : 0.03
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault()
      onSeek(clamp(clampedProgress + step, 0, 1))
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault()
      onSeek(clamp(clampedProgress - step, 0, 1))
    } else if (e.key === 'Home') {
      e.preventDefault()
      onSeek(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      onSeek(1)
    }
  }

  const elapsed = clampedProgress * duration
  const remaining = Math.max(0, duration - elapsed)
  const renderTimestamps = showTimestamps && !hideTimestamps
  const pillHeight = isDragging ? 22 : isHovered ? 20 : 18

  return (
    <div className={`w-full select-none ${className}`}>
      <div
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-label="Playback progress"
        aria-valuemin={0}
        aria-valuemax={Math.round(duration)}
        aria-valuenow={Math.round(elapsed)}
        aria-valuetext={`${formatDuration(elapsed)} of ${formatDuration(duration)}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerEnter={() => setIsHovered(true)}
        onPointerLeave={() => setIsHovered(false)}
        onKeyDown={handleKeyDown}
        className="relative flex h-7 w-full cursor-pointer touch-none items-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
      >
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          className="h-[26px] w-full overflow-visible"
          aria-hidden="true"
        >
          {/* Inactive straight track */}
          <line
            x1={Math.min(thumbX + (isModern ? 4 : 0), width - padX)}
            y1={centerY}
            x2={width - padX}
            y2={centerY}
            stroke={isModern ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.20)'}
            strokeWidth={isModern ? 3.2 : 3}
            strokeLinecap="round"
          />

          {/* Soft glow under active wave (subtle on modern) */}
          {activePath && (
            <path
              d={activePath}
              fill="none"
              stroke={isModern ? '#ffffff' : accentColor}
              strokeOpacity={isModern ? (isPlaying ? 0.14 : 0.06) : isPlaying ? 0.35 : 0.16}
              strokeWidth={isModern ? 6 : 7}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Active wavy or flat track */}
          {activePath && (
            <path
              d={activePath}
              fill="none"
              stroke={strokeColor}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Thumb handle: vertical rounded pill for modern, dot for classic */}
          {isModern ? (
            <rect
              x={thumbX - 2.2}
              y={centerY - pillHeight / 2}
              width={4.4}
              height={pillHeight}
              rx={2.2}
              fill="#ffffff"
              className="transition-[height,y] duration-150"
            />
          ) : (
            <>
              {(isHovered || isDragging) && (
                <circle cx={thumbX} cy={centerY} r={10} fill={accentColor} fillOpacity={0.22} />
              )}
              <circle
                cx={thumbX}
                cy={centerY}
                r={isDragging ? 6.5 : isHovered ? 5.8 : 4.8}
                fill="#ffffff"
                stroke={accentColor}
                strokeWidth={2}
                className="transition-[r] duration-150"
              />
            </>
          )}
        </svg>
      </div>

      {renderTimestamps && (
        <div className="mt-0.5 flex items-center justify-between px-0.5 font-mono text-[10px] font-medium tabular-nums text-[var(--text-secondary)]/80">
          <span>{formatDuration(elapsed)}</span>
          <button
            type="button"
            onClick={onToggleTimeMode}
            className="inline-flex min-h-6 min-w-6 cursor-pointer items-center justify-center rounded px-1.5 py-0.5 transition-colors hover:bg-white/10 hover:text-[var(--text-primary)] focus:outline-none focus-visible:ring-1 focus-visible:ring-white/40"
            title={showRemaining ? 'Show total duration' : 'Show remaining time'}
            aria-label={
              showRemaining
                ? `Remaining ${formatDuration(remaining)}. Click to show total duration`
                : `Total duration ${formatDuration(duration)}. Click to show remaining time`
            }
          >
            {showRemaining ? `-${formatDuration(remaining)}` : formatDuration(duration)}
          </button>
        </div>
      )}
    </div>
  )
}

export default WavySeekbar
