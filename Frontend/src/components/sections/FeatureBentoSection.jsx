import { motion } from 'framer-motion'
import {
  AlignLeft,
  AudioLines,
  Download,
  ListMusic,
  Palette,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
} from 'lucide-react'
import { FEATURES } from '../../data/features'
import { useThemeStore } from '../../store/useThemeStore'
import { GlassCard } from '../ui/GlassCard'
import { BentoMiniPreview } from '../mockups/BentoMiniPreviews'

const ICON_MAP = {
  AlignLeft,
  AudioLines,
  Download,
  ListMusic,
  Palette,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
}

const SPRING = { type: 'spring', stiffness: 320, damping: 28 }

export function FeatureBentoSection() {
  const accent = useThemeStore((s) => s.accent)
  const primary = accent?.primary || '#e09a97'
  const pillBg = accent?.pillBg || '#8e4848'

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="relative scroll-mt-24 px-4 py-20 sm:px-6 md:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0.96, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={SPRING}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-[11px] font-semibold tracking-[0.2em] text-[#c4b5b2]/80 uppercase">
            Features
          </p>
          <h2
            id="features-heading"
            className="mt-3 text-balance text-3xl font-bold tracking-tight text-[#f6f1ef] sm:text-4xl lg:text-5xl"
          >
            Built around motion, warmth, and control.
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-[#c4b5b2]">
            Every surface pairs real Android glass physics with thoughtful playback tools — try them
            right inside each card.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = ICON_MAP[feature.iconName] || Sparkles
            const isWide = feature.size === 'wide'

            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0.96, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={SPRING}
                className={isWide ? 'md:col-span-2 lg:col-span-2' : ''}
              >
                <GlassCard
                  hover
                  className="group relative flex h-full flex-col justify-between gap-5 overflow-hidden rounded-3xl p-5 sm:p-6"
                >
                  {/* Soft hover glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-25"
                    style={{
                      background: `radial-gradient(circle, ${primary}, ${pillBg}, transparent 70%)`,
                    }}
                  />

                  <div className="relative z-10">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.06]">
                          <Icon className="h-4 w-4" style={{ color: primary }} />
                        </div>
                        <h3 className="text-base font-semibold tracking-tight text-[#f6f1ef] sm:text-lg">
                          {feature.title}
                        </h3>
                      </div>

                      {feature.badge && (
                        <span className="shrink-0 rounded-full bg-white/[0.06] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#c4b5b2]">
                          {feature.badge}
                        </span>
                      )}
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#c4b5b2]">
                      {feature.description}
                    </p>
                  </div>

                  <div className="relative z-10">
                    <BentoMiniPreview previewKey={feature.previewKey} />
                  </div>
                </GlassCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FeatureBentoSection
