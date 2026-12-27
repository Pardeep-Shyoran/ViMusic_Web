import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Download, FlaskConical, Zap } from 'lucide-react'
import vimusicIcon from '../../assets/vimusic-icon.png'
import { useReleaseStore } from '../../store/useReleaseStore'
import { useThemeStore } from '../../store/useThemeStore'
import { formatBytes, formatDownloadCount } from '../../utils/formatters'

const SPRING = { type: 'spring', stiffness: 360, damping: 32 }

function pickAsset(assets, kind) {
  if (!Array.isArray(assets)) return null
  const byKind = assets.find((a) => a.kind === kind)
  if (byKind) return byKind
  if (kind === 'standard') {
    return assets.find((a) => /standard.*\.apk$/i.test(a.name)) || null
  }
  return assets.find((a) => /http3.*\.apk$/i.test(a.name)) || null
}

export function DownloadCTASection() {
  const [selectedId, setSelectedId] = useState('standard')

  const latestRelease = useReleaseStore((s) => s.latestRelease)
  const accent = useThemeStore((s) => s.accent)
  const glassMode = useThemeStore((s) => s.glassMode)

  const isSolid = glassMode === 'solid'
  const primary = accent?.primary || 'var(--text-primary)'
  const pillBg = accent?.pillBg || 'rgba(255, 255, 255, 0.18)'
  const glow = accent?.glow || 'rgba(255, 255, 255, 0.16)'

  const standardAsset = pickAsset(latestRelease?.assets, 'standard')
  const http3Asset = pickAsset(latestRelease?.assets, 'http3')
  const latestTag = latestRelease?.tag_name || 'v0.6.1'
  const fallbackUrl =
    latestRelease?.html_url || 'https://github.com/Pardeep-Shyoran/ViMusic/releases/latest'

  const builds = [
    {
      id: 'standard',
      label: 'Standard',
      badge: 'Recommended',
      icon: Zap,
      fileName: standardAsset?.name || 'app-standard-release.apk',
      size: standardAsset?.size ? formatBytes(standardAsset.size) : '4.5 MB',
      downloads:
        typeof standardAsset?.download_count === 'number'
          ? formatDownloadCount(standardAsset.download_count)
          : 'GitHub hosted',
      transport: 'OkHttp + Brotli',
      note: 'Smallest universal APK with proven stability and fast startup.',
      url: standardAsset?.browser_download_url || fallbackUrl,
    },
    {
      id: 'http3',
      label: 'HTTP/3',
      badge: 'Experimental',
      icon: FlaskConical,
      fileName: http3Asset?.name || 'app-http3-release.apk',
      size: http3Asset?.size ? formatBytes(http3Asset.size) : '17.7 MB',
      downloads:
        typeof http3Asset?.download_count === 'number'
          ? formatDownloadCount(http3Asset.download_count)
          : 'GitHub hosted',
      transport: 'kathttp3 / QUIC',
      note: 'Native kathttp3 engine for testing QUIC streaming on mobile networks.',
      url: http3Asset?.browser_download_url || fallbackUrl,
    },
  ]

  const activeBuild = builds.find((b) => b.id === selectedId) || builds[0]
  const ActiveIcon = activeBuild.icon

  return (
    <section
      id="download-cta"
      aria-labelledby="download-cta-heading"
      className="relative px-4 py-20 sm:px-6 md:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0.96, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={SPRING}
          className={`apple-glass-card relative overflow-hidden rounded-[36px] px-6 py-14 text-center sm:rounded-[40px] sm:px-12 sm:py-16 lg:px-16 lg:py-20 ${
            isSolid ? 'is-solid' : ''
          }`}
        >
          {/* Ambient Monet halo behind top stage */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 left-1/2 h-72 w-[540px] -translate-x-1/2 rounded-full opacity-40 blur-[100px] transition-colors duration-700"
            style={{ background: `radial-gradient(circle, ${glow}, transparent 70%)` }}
          />

          <div className="relative z-10 flex flex-col items-center">
            {/* Rounded ViMusic icon */}
            <div className="relative mb-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-5 rounded-full opacity-60 blur-2xl transition-colors duration-700"
                style={{ background: `radial-gradient(circle, ${glow}, transparent 72%)` }}
              />
              <div className="relative h-18 w-18 overflow-hidden rounded-[22px] shadow-[0_20px_48px_-12px_rgba(0,0,0,0.75)] ring-1 ring-white/18 sm:h-20 sm:w-20 sm:rounded-[24px]">
                <img
                  src={vimusicIcon}
                  alt="ViMusic app icon"
                  className="h-full w-full object-cover"
                  draggable={false}
                />
              </div>
            </div>

            {/* Quiet micro-label */}
            <div className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.2em] text-[var(--text-muted)] uppercase">
              <span>Get ViMusic</span>
              <span className="h-1 w-1 rounded-full bg-white/25" aria-hidden="true" />
              <span className="font-mono tracking-normal text-[var(--text-secondary)] normal-case">
                {latestTag}
              </span>
            </div>

            {/* Two-tone display headline */}
            <h2
              id="download-cta-heading"
              className="mt-4 max-w-2xl text-4xl leading-[1.06] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-[58px]"
            >
              <span className="block text-[var(--text-primary)]">Ready to listen.</span>
              <span
                className="block bg-clip-text text-transparent"
                style={{
                  backgroundImage: `linear-gradient(120deg, var(--text-primary) 0%, ${primary} 56%, var(--text-secondary) 100%)`,
                }}
              >
                Free and open source.
              </span>
            </h2>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              Direct signed APK builds from GitHub Releases. Pick your networking stack and start
              listening in seconds.
            </p>

            {/* Interactive Segmented Build Switcher */}
            <div
              role="tablist"
              aria-label="Choose APK networking build"
              className="mt-9 inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-white/[0.11] bg-white/[0.05] p-1 backdrop-blur-2xl"
            >
              {builds.map((build) => {
                const Icon = build.icon
                const isActive = build.id === selectedId
                return (
                  <button
                    key={build.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setSelectedId(build.id)}
                    className={`relative inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 sm:text-[13px] ${
                      isActive
                        ? 'text-white'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="home-download-variant"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 z-0 rounded-full border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]"
                        style={{ backgroundColor: pillBg }}
                      />
                    )}
                    <Icon className="relative z-10 h-3.5 w-3.5" />
                    <span className="relative z-10">
                      {build.label} · {build.size}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Morphing Tonal Summary Panel */}
            <div className="mt-6 w-full max-w-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeBuild.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="tonal-surface rounded-[24px] p-5 text-left sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
                    <div className="flex items-center gap-2.5">
                      <ActiveIcon className="h-4 w-4" style={{ color: primary }} />
                      <span className="text-sm font-semibold text-[var(--text-primary)]">
                        {activeBuild.label} APK
                      </span>
                      <span
                        className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide"
                        style={{ backgroundColor: `${pillBg}44`, color: primary }}
                      >
                        {activeBuild.badge}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--text-secondary)]">{activeBuild.note}</p>
                  </div>

                  <dl className="grid grid-cols-2 gap-x-5 gap-y-3 border-t border-white/[0.08] pt-4 sm:grid-cols-4">
                    <div>
                      <dt className="text-[10px] font-medium tracking-wider text-[var(--text-muted)] uppercase">
                        Size
                      </dt>
                      <dd className="mt-0.5 font-mono text-sm font-semibold text-[var(--text-primary)]">
                        {activeBuild.size}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10px] font-medium tracking-wider text-[var(--text-muted)] uppercase">
                        Downloads
                      </dt>
                      <dd className="mt-0.5 font-mono text-sm font-semibold text-[var(--text-primary)]">
                        {activeBuild.downloads}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10px] font-medium tracking-wider text-[var(--text-muted)] uppercase">
                        Engine
                      </dt>
                      <dd className="mt-0.5 font-mono text-xs font-medium text-[var(--text-primary)]">
                        {activeBuild.transport}
                      </dd>
                    </div>
                    <div className="min-w-0">
                      <dt className="text-[10px] font-medium tracking-wider text-[var(--text-muted)] uppercase">
                        File
                      </dt>
                      <dd
                        className="mt-0.5 truncate font-mono text-xs text-[var(--text-secondary)]"
                        title={activeBuild.fileName}
                      >
                        {activeBuild.fileName}
                      </dd>
                    </div>
                  </dl>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Primary Download Pill + Archive Link */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={activeBuild.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold text-white transition-all hover:scale-[1.02] hover:brightness-110 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                style={{
                  backgroundColor: pillBg,
                  boxShadow: `inset 0 1px 0 rgba(255,255,255,0.26), 0 18px 42px -12px ${glow}`,
                }}
              >
                <Download className="h-4 w-4" />
                <span>Download {activeBuild.label} APK</span>
              </a>

              <Link
                to="/download"
                className="group inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                <span>Checksums &amp; archive</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            {/* Calm Apple specs strip */}
            <p className="mt-8 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs text-[var(--text-muted)]">
              <span>Android 7.0+</span>
              <span aria-hidden="true">·</span>
              <span>Signed universal APK</span>
              <span aria-hidden="true">·</span>
              <span>In-app updater</span>
              <span aria-hidden="true">·</span>
              <span>GPL-3.0</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default DownloadCTASection
