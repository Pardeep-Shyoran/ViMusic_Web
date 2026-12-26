import { motion } from 'framer-motion'
import { SECONDARY_FEATURES, SPOTLIGHT_FEATURES } from '../../data/features'
import { useThemeStore } from '../../store/useThemeStore'
import { GlassCard } from '../ui/GlassCard'
import { BentoMiniPreview } from '../mockups/BentoMiniPreviews'

const SPRING = { type: 'spring', stiffness: 320, damping: 28 }

function FeaturePanel({ feature, className = '' }) {
  const accent = useThemeStore((s) => s.accent)
  const primary = accent?.primary || '#e09a97'
  const pillBg = accent?.pillBg || '#8e4848'

  return (
    <motion.div
      initial={{ opacity: 0.96, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={SPRING}
      className={className}
    >
      <GlassCard
        hover
        className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[32px]"
      >
        {/* Soft hover glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-28 h-60 w-60 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-20"
          style={{
            background: `radial-gradient(circle, ${primary}, ${pillBg}, transparent 70%)`,
          }}
        />

        {/* Visual-first stage blending cleanly into copy */}
        <div className="relative z-10">
          <BentoMiniPreview previewKey={feature.previewKey} />
        </div>

        {/* Soft seamless copy band — no harsh divider seam */}
        <div className="relative z-10 px-6 pt-2 pb-6 sm:px-7 sm:pb-7">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-base font-semibold tracking-tight text-[var(--text-primary)] sm:text-lg">
              {feature.title}
            </h3>
            {feature.meta && (
              <span className="shrink-0 font-mono text-[10px] font-medium text-[var(--text-muted)]">
                {feature.meta}
              </span>
            )}
          </div>
          <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
            {feature.description}
          </p>
        </div>
      </GlassCard>
    </motion.div>
  )
}

export function FeatureBentoSection() {
  const [heroLeft, heroRight, ...trio] = SPOTLIGHT_FEATURES

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="relative scroll-mt-24 px-4 py-20 sm:px-6 md:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Left-aligned editorial header */}
        <motion.div
          initial={{ opacity: 0.96, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={SPRING}
          className="max-w-2xl"
        >
          <p className="text-[11px] font-semibold tracking-[0.2em] text-[var(--text-muted)] uppercase">
            Features
          </p>
          <h2
            id="features-heading"
            className="mt-3 text-balance text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl"
          >
            Quiet details that feel effortless.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            Five signature interactions up close — plus the everyday essentials underneath.
          </p>
        </motion.div>

        {/* Tier 1: Signature asymmetric pair (7 + 5) */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {heroLeft && <FeaturePanel feature={heroLeft} className="lg:col-span-7" />}
          {heroRight && <FeaturePanel feature={heroRight} className="lg:col-span-5" />}
        </div>

        {/* Tier 2: Focused visual trio */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {trio.map((feature) => (
            <FeaturePanel key={feature.id} feature={feature} />
          ))}
        </div>

        {/* Tier 3: Quiet borderless strip */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-white/[0.05] pt-10 md:grid-cols-3 md:gap-10">
          {SECONDARY_FEATURES.map((item) => (
            <div key={item.id} className="flex flex-col">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-sm font-semibold tracking-tight text-[var(--text-primary)] sm:text-base">
                  {item.title}
                </h3>
                <span className="shrink-0 font-mono text-[10px] font-medium text-[var(--text-muted)]">
                  {item.meta}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeatureBentoSection
