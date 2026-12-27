import { useEffect, useId, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, X } from 'lucide-react'
import { useThemeStore } from '../../store/useThemeStore'

export function FeatureDetailModal({ feature, onClose }) {
  const titleId = useId()
  const closeBtnRef = useRef(null)
  const previousFocusRef = useRef(null)

  const accent = useThemeStore((s) => s.accent)
  const glassMode = useThemeStore((s) => s.glassMode)
  const surface = useThemeStore((s) => s.surface)

  const accentPrimary = accent?.primary || 'var(--text-primary)'
  const accentPillBg = accent?.pillBg || 'rgba(255, 255, 255, 0.14)'
  const accentGlow = accent?.glow || 'rgba(255, 255, 255, 0.12)'
  const isGlass = glassMode === 'glass'
  const isAmoled = surface === 'amoled'

  useEffect(() => {
    if (!feature) return undefined

    previousFocusRef.current = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = requestAnimationFrame(() => {
      closeBtnRef.current?.focus()
    })

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      cancelAnimationFrame(focusTimer)
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = prevOverflow
      previousFocusRef.current?.focus?.()
    }
  }, [feature, onClose])

  const details = feature?.details || {}
  const highlights = Array.isArray(details.highlights) ? details.highlights : []
  const specs = Array.isArray(details.specs) ? details.specs : []

  return (
    <AnimatePresence>
      {feature && (
        <motion.div
          key="feature-detail-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-0 backdrop-blur-md sm:items-center sm:p-6"
        >
          <motion.div
            key={feature.id}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 28, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className={`relative max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-t-[32px] border p-6 shadow-[0_32px_90px_rgba(0,0,0,0.72)] sm:rounded-[32px] sm:p-8 ${
              isGlass
                ? 'apple-glass-card border-white/14'
                : 'solid-panel border-white/12 bg-[var(--solid-bg)]'
            }`}
            style={{
              backgroundColor: isGlass
                ? isAmoled
                  ? 'rgba(8, 8, 8, 0.72)'
                  : 'color-mix(in srgb, var(--surface-elevated) 72%, transparent)'
                : 'var(--solid-bg)',
              boxShadow: `0 32px 96px rgba(0,0,0,0.75), 0 0 64px -20px ${accentGlow}`,
            }}
          >
            {/* Mobile grab bar */}
            <div
              className="mx-auto mb-4 h-1 w-10 rounded-full bg-white/20 sm:hidden"
              aria-hidden="true"
            />

            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <span
                  className="inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold tracking-wider uppercase"
                  style={{
                    backgroundColor: `${accentPillBg}40`,
                    color: accentPrimary,
                  }}
                >
                  {feature.eyebrow || feature.meta || 'Highlight'}
                </span>
                <h3
                  id={titleId}
                  className="mt-3 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-[26px]"
                >
                  {feature.headline || feature.title}
                </h3>
                {feature.headline && feature.title && (
                  <p className="mt-1 text-xs font-medium tracking-wide text-[var(--text-muted)] uppercase">
                    {feature.title}
                  </p>
                )}
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close details"
                className="apple-expand-btn flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/45"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Lead paragraph */}
            {(details.lead || feature.description) && (
              <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                {details.lead || feature.description}
              </p>
            )}

            {/* Highlights list */}
            {highlights.length > 0 && (
              <ul className="mt-6 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {highlights.map((item, idx) => (
                  <li key={`${feature.id}-hl-${idx}`} className="flex items-start gap-3 py-3">
                    <span
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                      style={{ backgroundColor: `${accentPillBg}55`, color: accentPrimary }}
                      aria-hidden="true"
                    >
                      <Check className="h-3 w-3 stroke-[2.5]" />
                    </span>
                    <span className="text-sm leading-snug text-[var(--text-primary)]/90">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            {/* Specs 2-column monospace grid */}
            {specs.length > 0 && (
              <dl className="tonal-surface mt-6 grid grid-cols-2 gap-x-4 gap-y-3.5 rounded-2xl p-4">
                {specs.map((spec) => (
                  <div key={spec.label} className="min-w-0">
                    <dt className="text-[10px] font-medium tracking-wider text-[var(--text-muted)] uppercase">
                      {spec.label}
                    </dt>
                    <dd className="mt-0.5 truncate font-mono text-xs font-medium text-[var(--text-primary)]">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default FeatureDetailModal
