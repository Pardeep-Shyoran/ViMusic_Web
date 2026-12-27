import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import { useReleaseStore } from '../../store/useReleaseStore'
import { useThemeStore } from '../../store/useThemeStore'
import { formatBytes, formatDate } from '../../utils/formatters'
import { InteractivePhoneMockup } from '../mockups/InteractivePhoneMockup'

const SPRING = { type: 'spring', stiffness: 320, damping: 32 }

function GitHubIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}

function findStandardAsset(assets) {
  if (!Array.isArray(assets)) return null
  return (
    assets.find((a) => a.kind === 'standard') ||
    assets.find((a) => /standard.*\.apk$/i.test(a.name)) ||
    assets.find((a) => /\.apk$/i.test(a.name)) ||
    null
  )
}

function PeekFrame({ src, alt, className, style, initial, animate, whileHover }) {
  return (
    <motion.div
      initial={initial}
      animate={animate}
      whileHover={whileHover}
      transition={SPRING}
      style={style}
      className={`pointer-events-auto overflow-hidden rounded-[28px] border border-white/[0.14] bg-black/50 p-1 shadow-[0_28px_70px_-18px_rgba(0,0,0,0.78),inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-xl ${className}`}
    >
      <img
        src={src}
        alt={alt}
        width={674}
        height={1500}
        decoding="async"
        className="block w-full rounded-[24px] object-cover object-top"
      />
    </motion.div>
  )
}

export function HeroSection() {
  const sectionRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const leftPeekY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, -34])
  const rightPeekY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, 28])
  const phoneY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, -14])

  const latestRelease = useReleaseStore((s) => s.latestRelease)
  const repoMeta = useReleaseStore((s) => s.repoMeta)
  const accent = useThemeStore((s) => s.accent)
  const glassMode = useThemeStore((s) => s.glassMode)
  const isSolid = glassMode === 'solid'

  const primary = accent?.primary || '#e09a97'
  const pillBg = accent?.pillBg || '#8e4848'
  const glow = accent?.glow || 'rgba(142, 72, 72, 0.45)'

  const latestTag = latestRelease?.tag_name || 'v0.6.1'
  const publishedLabel = latestRelease?.published_at
    ? `Released ${formatDate(latestRelease.published_at)}`
    : 'Latest Release'
  const standardAsset = findStandardAsset(latestRelease?.assets)
  const standardSize = standardAsset?.size ? formatBytes(standardAsset.size) : '4.5 MB'
  const repoUrl = repoMeta?.html_url || 'https://github.com/Pardeep-Shyoran/ViMusic'

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip px-4 pt-28 pb-20 sm:px-6 md:pt-36 md:pb-28 lg:px-8"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
        {/* Left editorial column — Apple product launch typography */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={SPRING}
          className="flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left"
        >
          {/* Optical Liquid Glass release capsule */}
          <Link
            to="/changelog"
            className={`group inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:text-[var(--text-primary)] ${
              isSolid
                ? 'border border-white/[0.12] bg-[var(--solid-bg)]'
                : 'glass-pill hover:border-white/[0.22]'
            }`}
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span
                className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60"
                style={{ backgroundColor: primary }}
              />
              <span
                className="relative inline-flex h-2 w-2 rounded-full transition-colors duration-500"
                style={{ backgroundColor: primary }}
              />
            </span>
            <span className="font-mono font-semibold text-[var(--text-primary)]">{latestTag}</span>
            <span className="text-[var(--text-muted)]">·</span>
            <span>{publishedLabel}</span>
            <ArrowRight className="h-3.5 w-3.5 text-[var(--text-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[var(--text-primary)]" />
          </Link>

          {/* Dramatic two-tone Apple display headline */}
          <h1
            id="hero-heading"
            className="mt-6 text-balance text-4xl font-bold tracking-[-0.035em] text-[var(--text-primary)] sm:text-5xl lg:text-[3.85rem] lg:leading-[1.03]"
          >
            <span className="block">YouTube Music,</span>
            <span
              className="block bg-clip-text text-transparent transition-all duration-700"
              style={{
                backgroundImage: `linear-gradient(108deg, var(--text-primary) 0%, ${primary} 95%)`,
              }}
            >
              reimagined quietly.
            </span>
          </h1>

          <p className="mt-6 max-w-[30rem] text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            An open-source Android client crafted with Liquid Glass surfaces, an animated wavy
            seekbar, synchronized lyrics, and effortless offline playback.
          </p>

          {/* Tactile Apple pill CTAs */}
          <div className="mt-9 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center">
            <Link
              to="/download"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:brightness-110 active:scale-[0.98]"
              style={{
                backgroundColor: pillBg,
                boxShadow: `inset 0 1px 0 rgba(255,255,255,0.28), 0 16px 38px -12px ${glow}`,
              }}
            >
              <Download className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
              <span>Download APK</span>
            </Link>

            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition-all duration-200 hover:brightness-110 active:scale-[0.98] ${
                isSolid ? 'border border-white/[0.12] bg-[var(--solid-bg)]' : 'glass-pill'
              }`}
            >
              <GitHubIcon className="h-4 w-4" />
              <span>View on GitHub</span>
            </a>
          </div>

          {/* Quiet Apple spec line */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-white/[0.08] pt-5 font-mono text-[11px] font-medium tracking-wide text-[var(--text-muted)] lg:justify-start">
            <span className="text-[var(--text-secondary)]">{standardSize} APK</span>
            <span aria-hidden="true">·</span>
            <span>Android 7+</span>
            <span aria-hidden="true">·</span>
            <span>Ad-Free</span>
            <span aria-hidden="true">·</span>
            <span>GPL-3.0</span>
          </div>
        </motion.div>

        {/* Right optical Liquid Glass showcase stage */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ ...SPRING, delay: 0.08 }}
          className="relative flex items-center justify-center lg:col-span-6"
        >
          {/* Soft ambient optical glow reacting dynamically to active Monet theme */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-8 rounded-full opacity-45 blur-[88px] transition-colors duration-700"
            style={{
              background: `radial-gradient(circle at center, ${pillBg}, transparent 68%)`,
            }}
          />

          <div className="relative flex w-full max-w-[560px] items-center justify-center">
            {/* Left sculpted device peek (Quick Picks & Side Rail) with scroll parallax */}
            <PeekFrame
              src="/screenshots/2.webp"
              alt="ViMusic Quick Picks and elastic side navigation rail"
              initial={{ opacity: 0, x: 18, rotate: -5, scale: 0.92 }}
              animate={{ opacity: 0.68, x: 0, rotate: -8, scale: 0.92 }}
              whileHover={{ y: -8, rotate: -5, opacity: 0.98, scale: 0.99 }}
              style={{ y: leftPeekY }}
              className="absolute left-0 z-10 hidden w-[198px] origin-bottom-right sm:block md:w-[214px] lg:-left-6 lg:w-[196px] xl:-left-10 xl:w-[220px]"
            />

            {/* Right sculpted device peek (Listening Stats) with opposing scroll parallax */}
            <PeekFrame
              src="/screenshots/7.webp"
              alt="ViMusic Listening Stats screen"
              initial={{ opacity: 0, x: -18, rotate: 5, scale: 0.92 }}
              animate={{ opacity: 0.68, x: 0, rotate: 8, scale: 0.92 }}
              whileHover={{ y: -8, rotate: 5, opacity: 0.98, scale: 0.99 }}
              style={{ y: rightPeekY }}
              className="absolute right-0 z-10 hidden w-[198px] origin-bottom-left sm:block md:w-[214px] lg:-right-6 lg:w-[196px] xl:-right-10 xl:w-[220px]"
            />

            {/* Foreground faithful interactive ViMusic player */}
            <motion.div
              style={{ y: phoneY }}
              className="relative z-20 w-full max-w-[336px] sm:max-w-[354px]"
            >
              <InteractivePhoneMockup />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection
