import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  BarChart3,
  Car,
  ListMusic,
  PictureInPicture2,
  Plus,
  ShieldCheck,
  Smartphone,
} from 'lucide-react'
import { SECONDARY_FEATURES, SPOTLIGHT_FEATURES } from '../../data/features'
import { useThemeStore } from '../../store/useThemeStore'
import { AppleFeatureStage } from '../mockups/AppleFeatureStages'
import { FeatureDetailModal } from '../mockups/FeatureDetailModal'

const SECONDARY_ICON_MAP = {
  BarChart3,
  Car,
  ListMusic,
  PictureInPicture2,
  ShieldCheck,
  Smartphone,
}

const SPRING = { type: 'spring', stiffness: 320, damping: 30 }

function SpotlightCard({
  feature,
  onExpand,
  glassMode,
  primary,
  fullBleed = false,
  className = '',
  stageClassName = '',
}) {
  if (!feature) return null

  const cardSurfaceClass = glassMode === 'solid' ? 'apple-glass-card is-solid' : 'apple-glass-card'

  return (
    <motion.article
      initial={{ opacity: 0.96, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={SPRING}
      className={`${cardSurfaceClass} group relative flex flex-col overflow-hidden rounded-[36px] sm:rounded-[40px] ${className}`}
    >
      {fullBleed && (
        <div className="absolute inset-0 z-0">
          <AppleFeatureStage previewKey={feature.previewKey} />
        </div>
      )}

      {/* Top-left editorial typography + corner '+' button */}
      <div
        className={`relative z-20 flex items-start justify-between gap-4 p-6 sm:p-8 lg:p-9 ${
          fullBleed ? 'pointer-events-none' : ''
        }`}
      >
        <div className="max-w-xl">
          {feature.eyebrow && (
            <p
              className="text-[11px] font-semibold tracking-[0.18em] uppercase"
              style={{ color: fullBleed ? 'rgba(255, 255, 255, 0.78)' : primary }}
            >
              {feature.eyebrow}
            </p>
          )}
          <h3
            className={`mt-2 text-balance text-2xl font-bold tracking-[-0.025em] sm:text-[28px] lg:text-[32px] lg:leading-[1.1] ${
              fullBleed ? 'text-white drop-shadow-[0_1px_14px_rgba(0,0,0,0.35)]' : ''
            }`}
            style={fullBleed ? undefined : { color: 'var(--text-primary)' }}
          >
            {feature.headline || feature.title}
          </h3>
          {(feature.summary || feature.description) && (
            <p
              className={`mt-2 max-w-lg text-sm leading-relaxed sm:text-[15px] ${
                fullBleed ? 'text-white/80 drop-shadow-[0_1px_10px_rgba(0,0,0,0.35)]' : ''
              }`}
              style={fullBleed ? undefined : { color: 'var(--text-secondary)' }}
            >
              {feature.summary || feature.description}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => onExpand(feature)}
          aria-label={`Learn more about ${feature.title}`}
          className="apple-expand-btn pointer-events-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none sm:h-10 sm:w-10"
        >
          <Plus className="h-4 w-4 sm:h-[18px] sm:w-[18px]" strokeWidth={2.2} />
        </button>
      </div>

      {!fullBleed && (
        <div className={`relative z-10 flex flex-1 flex-col justify-end ${stageClassName}`}>
          <AppleFeatureStage previewKey={feature.previewKey} />
        </div>
      )}
    </motion.article>
  )
}

export function FeatureBentoSection() {
  const [selectedFeature, setSelectedFeature] = useState(null)
  const accent = useThemeStore((s) => s.accent)
  const glassMode = useThemeStore((s) => s.glassMode)
  const primary = accent?.primary || 'var(--text-primary)'

  const [navRail, wavySeekbar, syncedLyrics, eqSpeed, offlineDownloads] = SPOTLIGHT_FEATURES
  const cardSurfaceClass = glassMode === 'solid' ? 'apple-glass-card is-solid' : 'apple-glass-card'

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="relative scroll-mt-24 px-4 py-20 sm:px-6 md:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Dramatic left-aligned Apple editorial header */}
        <motion.div
          initial={{ opacity: 0.96, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={SPRING}
          className="max-w-3xl text-left"
        >
          <p
            className="text-xs font-semibold tracking-[0.2em] uppercase"
            style={{ color: 'var(--text-muted)' }}
          >
            Features
          </p>
          <h2
            id="features-heading"
            className="mt-3 text-balance text-3xl font-bold tracking-[-0.03em] sm:text-5xl lg:text-[54px] lg:leading-[1.06]"
          >
            <span className="block" style={{ color: 'var(--text-primary)' }}>
              Designed around the music.
            </span>
            <span className="block" style={{ color: 'var(--text-secondary)' }}>
              Every control, fluid and quiet.
            </span>
          </h2>
        </motion.div>

        {/* Apple Bento 2.0 Showcase */}
        <div className="mt-12 space-y-5 lg:mt-14 lg:space-y-6">
          {/* Row 1: Full-width flagship hero (12 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <SpotlightCard
              feature={navRail}
              onExpand={setSelectedFeature}
              glassMode={glassMode}
              primary={primary}
              className="min-h-[420px] sm:min-h-[460px] lg:col-span-12"
            />
          </div>

          {/* Row 2: Asymmetric tall pair (7 + 5 cols) */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
            <SpotlightCard
              feature={wavySeekbar}
              onExpand={setSelectedFeature}
              glassMode={glassMode}
              primary={primary}
              className="min-h-[460px] lg:col-span-7"
            />
            <SpotlightCard
              feature={syncedLyrics}
              onExpand={setSelectedFeature}
              glassMode={glassMode}
              primary={primary}
              fullBleed
              className="min-h-[460px] lg:col-span-5"
            />
          </div>

          {/* Row 3: Balanced duo (6 + 6 cols) */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
            <SpotlightCard
              feature={eqSpeed}
              onExpand={setSelectedFeature}
              glassMode={glassMode}
              primary={primary}
              className="min-h-[420px]"
            />
            <SpotlightCard
              feature={offlineDownloads}
              onExpand={setSelectedFeature}
              glassMode={glassMode}
              primary={primary}
              className="min-h-[420px]"
            />
          </div>
        </div>

        {/* Row 4: "And so much more." 3x2 compact highlights grid */}
        <div className="mt-16 lg:mt-20">
          <motion.h3
            initial={{ opacity: 0.96, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={SPRING}
            className="text-2xl font-bold tracking-[-0.025em] sm:text-3xl"
            style={{ color: 'var(--text-primary)' }}
          >
            And so much more.
          </motion.h3>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {SECONDARY_FEATURES.map((item) => {
              const Icon = SECONDARY_ICON_MAP[item.iconName] || Smartphone
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0.96, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={SPRING}
                  className={`${cardSurfaceClass} flex flex-col gap-4 rounded-[28px] p-6`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/[0.08]"
                      style={{ color: primary }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    {item.meta && (
                      <span
                        className="font-mono text-[11px] font-medium"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {item.meta}
                      </span>
                    )}
                  </div>

                  <div>
                    <h4
                      className="text-base font-semibold tracking-[-0.015em]"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {item.title}
                    </h4>
                    <p
                      className="mt-1.5 text-sm leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>

      <FeatureDetailModal feature={selectedFeature} onClose={() => setSelectedFeature(null)} />
    </section>
  )
}

export default FeatureBentoSection
