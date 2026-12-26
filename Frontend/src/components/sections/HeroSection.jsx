import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import { useReleaseStore } from '../../store/useReleaseStore'
import { useThemeStore } from '../../store/useThemeStore'
import { formatBytes, formatDate } from '../../utils/formatters'
import { InteractivePhoneMockup } from '../mockups/InteractivePhoneMockup'

const SPRING = { type: 'spring', stiffness: 360, damping: 32 }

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

export function HeroSection() {
  const latestRelease = useReleaseStore((s) => s.latestRelease)
  const repoMeta = useReleaseStore((s) => s.repoMeta)
  const accent = useThemeStore((s) => s.accent)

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
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip px-4 pt-28 pb-16 sm:px-6 md:pt-32 md:pb-24 lg:px-8"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
        {/* Left editorial column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={SPRING}
          className="flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left"
        >
          {/* Minimal version eyebrow */}
          <Link
            to="/changelog"
            className="group inline-flex items-center gap-2 text-xs font-medium text-[#c4b5b2] transition hover:text-[#f6f1ef]"
          >
            <span
              className="h-2 w-2 rounded-full transition-colors duration-500"
              style={{ backgroundColor: primary }}
            />
            <span className="font-mono text-[#f6f1ef]">{latestTag}</span>
            <span className="text-[#8f7f7d]">·</span>
            <span>{publishedLabel}</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#8f7f7d] transition-transform group-hover:translate-x-0.5 group-hover:text-[#f6f1ef]" />
          </Link>

          {/* Balanced 2-line headline */}
          <h1
            id="hero-heading"
            className="mt-5 text-balance text-4xl font-extrabold tracking-tight text-[#f6f1ef] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]"
          >
            <span className="block">YouTube Music, made</span>
            <span
              className="block bg-clip-text text-transparent transition-all duration-700"
              style={{
                backgroundImage: `linear-gradient(110deg, #f6f1ef 0%, ${primary} 92%)`,
              }}
            >
              quiet and tactile.
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-[#c4b5b2] sm:text-lg">
            An open-source Android client built around warm Liquid Glass surfaces, a wavy seekbar,
            synchronized lyrics, and offline downloads — with zero ads and zero clutter.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center">
            <Link
              to="/download"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-[1.02] hover:brightness-110 active:scale-[0.98]"
              style={{
                backgroundColor: pillBg,
                boxShadow: `0 12px 32px -12px ${glow}`,
              }}
            >
              <Download className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
              <span>Download APK</span>
            </Link>

            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-pill inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold text-[#f6f1ef] transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>View on GitHub</span>
            </a>
          </div>

          {/* Clean inline spec strip */}
          <p className="mt-8 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#c4b5b2]/85 lg:justify-start">
            <span>{standardSize} APK</span>
            <span className="text-[#8f7f7d]">·</span>
            <span>Android 7+</span>
            <span className="text-[#8f7f7d]">·</span>
            <span>Ad-Free</span>
            <span className="text-[#8f7f7d]">·</span>
            <span>GPL-3.0</span>
          </p>
        </motion.div>

        {/* Right hybrid phone composition */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ ...SPRING, delay: 0.1 }}
          className="relative flex items-center justify-center lg:col-span-6"
        >
          {/* Ambient soft rim halo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 rounded-full opacity-40 blur-3xl transition-colors duration-700"
            style={{
              background: `radial-gradient(circle at center, ${pillBg}, transparent 70%)`,
            }}
          />

          <div className="relative flex w-full max-w-[540px] items-center justify-center">
            {/* Left angled real screenshot peek (Quick Picks & Side Rail) */}
            <motion.img
              src="/screenshots/2.png"
              alt="ViMusic Quick Picks and elastic side navigation rail"
              initial={{ opacity: 0, x: 18, rotate: -4, scale: 0.93 }}
              animate={{ opacity: 0.65, x: 0, rotate: -7, scale: 0.93 }}
              whileHover={{ y: -6, rotate: -5, opacity: 0.95, scale: 1 }}
              transition={SPRING}
              className="pointer-events-auto absolute left-0 z-10 hidden w-[195px] origin-bottom-right rounded-[24px] border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.65)] sm:block md:w-[210px] lg:-left-6 lg:w-[190px] xl:-left-10 xl:w-[215px]"
            />

            {/* Right angled real screenshot peek (Listening Stats) */}
            <motion.img
              src="/screenshots/7.png"
              alt="ViMusic Listening Stats screen"
              initial={{ opacity: 0, x: -18, rotate: 4, scale: 0.93 }}
              animate={{ opacity: 0.65, x: 0, rotate: 7, scale: 0.93 }}
              whileHover={{ y: -6, rotate: 5, opacity: 0.95, scale: 1 }}
              transition={SPRING}
              className="pointer-events-auto absolute right-0 z-10 hidden w-[195px] origin-bottom-left rounded-[24px] border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.65)] sm:block md:w-[210px] lg:-right-6 lg:w-[190px] xl:-right-10 xl:w-[215px]"
            />

            {/* Foreground faithful interactive ViMusic player */}
            <div className="relative z-20 w-full max-w-[332px] sm:max-w-[348px]">
              <InteractivePhoneMockup />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection
