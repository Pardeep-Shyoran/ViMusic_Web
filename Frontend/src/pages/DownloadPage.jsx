import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertCircle,
  ArrowRight,
  Check,
  ChevronDown,
  Code2,
  Copy,
  Download,
  ExternalLink,
  FlaskConical,
  MessageSquare,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Zap,
} from 'lucide-react'
import vimusicIcon from '../assets/vimusic-icon.png'
import { useReleaseStore } from '../store/useReleaseStore'
import { useThemeStore } from '../store/useThemeStore'
import { formatBytes, formatDate, formatDownloadCount, truncateHash } from '../utils/formatters'

const SPRING = { type: 'spring', stiffness: 360, damping: 32 }

function GitHubIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}

function getAssetByKind(assets, kind) {
  if (!Array.isArray(assets)) return null
  const byKind = assets.find((a) => a.kind === kind)
  if (byKind) return byKind
  if (kind === 'standard') {
    return assets.find((a) => /standard.*\.apk$/i.test(a.name)) || null
  }
  return assets.find((a) => /http3.*\.apk$/i.test(a.name)) || null
}

function normalizeDigest(digest) {
  if (!digest) return ''
  return String(digest).replace(/^sha256:/i, '')
}

function CopyHashTrigger({ digest, accentPrimary }) {
  const [copied, setCopied] = useState(false)
  const cleanHash = normalizeDigest(digest)

  if (!cleanHash) {
    return <span className="font-mono text-xs text-[var(--text-muted)]">Unavailable</span>
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cleanHash)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = cleanHash
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={`Copy SHA-256: ${cleanHash}`}
      aria-label={copied ? 'SHA-256 copied to clipboard' : `Copy SHA-256 checksum ${cleanHash}`}
      className="group inline-flex max-w-full cursor-pointer items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
    >
      <span className="truncate">{truncateHash(digest)}</span>
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <motion.span
            key="copied"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            className="inline-flex shrink-0 items-center gap-1 font-sans text-[11px] font-semibold"
            style={{ color: accentPrimary }}
          >
            <Check className="h-3.5 w-3.5" />
            Copied
          </motion.span>
        ) : (
          <motion.span
            key="copy"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="inline-flex shrink-0 text-[var(--text-muted)] transition-colors group-hover:text-[var(--text-primary)]"
          >
            <Copy className="h-3.5 w-3.5" />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  )
}

export function DownloadPage() {
  const releases = useReleaseStore((s) => s.releases)
  const latestRelease = useReleaseStore((s) => s.latestRelease)
  const repoMeta = useReleaseStore((s) => s.repoMeta)
  const loading = useReleaseStore((s) => s.loading)
  const source = useReleaseStore((s) => s.source)
  const loadReleases = useReleaseStore((s) => s.loadReleases)

  const accent = useThemeStore((s) => s.accent)
  const glassMode = useThemeStore((s) => s.glassMode)

  const [historyOpen, setHistoryOpen] = useState(false)

  const isSolid = glassMode === 'solid'
  const cardSurface = isSolid ? 'apple-glass-card is-solid' : 'apple-glass-card'
  const primary = accent?.primary || 'var(--text-primary)'
  const pillBg = accent?.pillBg || 'rgba(255, 255, 255, 0.18)'
  const glow = accent?.glow || 'rgba(255, 255, 255, 0.16)'
  const repoUrl = repoMeta?.html_url || 'https://github.com/Pardeep-Shyoran/ViMusic'
  const current = latestRelease || releases[0]
  const previousReleases = releases.filter((r) => r.tag_name !== current?.tag_name)

  const standardAsset = getAssetByKind(current?.assets, 'standard')
  const http3Asset = getAssetByKind(current?.assets, 'http3')
  const primaryDownloadUrl = standardAsset?.browser_download_url || current?.html_url || repoUrl
  const primarySizeLabel = standardAsset?.size ? formatBytes(standardAsset.size) : null

  const variants = [
    {
      id: 'standard',
      title: 'Standard APK',
      badge: 'Recommended',
      recommended: true,
      icon: Zap,
      transport: 'OkHttp + Brotli',
      asset: standardAsset,
      fallbackName: 'app-standard-release.apk',
      note: 'Smallest universal build with dependable networking and fast cold starts.',
    },
    {
      id: 'http3',
      title: 'HTTP/3 APK',
      badge: 'Experimental',
      recommended: false,
      icon: FlaskConical,
      transport: 'kathttp3 / QUIC',
      asset: http3Asset,
      fallbackName: 'app-http3-release.apk',
      note: 'Bundles the native kathttp3 engine for testing QUIC on mobile networks.',
    },
  ]

  const installSteps = [
    {
      icon: Smartphone,
      title: 'Choose APK',
      body: 'Grab Standard for daily listening or HTTP/3 to test QUIC. Android 7.0+.',
    },
    {
      icon: ShieldCheck,
      title: 'Allow install',
      body: 'Enable "Install unknown apps" and verify the SHA-256 hash anytime.',
    },
    {
      icon: Sparkles,
      title: 'Liquid Glass blur',
      body: 'Hardware frosted blur on Android 12+, clean tonal fallback below.',
    },
    {
      icon: RefreshCw,
      title: 'In-app updates',
      body: 'Settings → About checks GitHub Releases directly inside ViMusic.',
    },
  ]

  return (
    <div className="px-4 pt-28 pb-24 sm:px-6 md:pt-36 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* 1. Apple Release Hub Hero */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={SPRING}
          className="relative flex flex-col items-center text-center"
        >
          {/* App icon with soft Monet ambient glow */}
          <div className="relative mb-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-full opacity-55 blur-2xl transition-colors duration-700"
              style={{ background: `radial-gradient(circle, ${glow}, transparent 70%)` }}
            />
            <div className="relative h-20 w-20 overflow-hidden rounded-[24px] shadow-[0_24px_60px_-14px_rgba(0,0,0,0.75)] ring-1 ring-white/18 sm:h-24 sm:w-24 sm:rounded-[28px]">
              <img
                src={vimusicIcon}
                alt="ViMusic app icon"
                className="h-full w-full object-cover"
                draggable={false}
              />
            </div>
          </div>

          {/* Quiet micro-label + live status dot + Refresh */}
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[11px] font-semibold tracking-[0.18em] text-[var(--text-muted)] uppercase">
            <span>Release Hub</span>
            <span className="h-1 w-1 rounded-full bg-white/25" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5 tracking-normal text-[var(--text-secondary)] normal-case">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  source === 'live' ? 'bg-emerald-400' : 'bg-amber-400'
                }`}
              />
              {source === 'live' ? 'Live from GitHub' : 'Cached snapshot'}
            </span>
            <button
              type="button"
              onClick={() => loadReleases(true)}
              disabled={loading}
              aria-label="Refresh release data from GitHub"
              className="inline-flex cursor-pointer items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium tracking-normal text-[var(--text-secondary)] normal-case transition-colors hover:bg-white/[0.08] hover:text-[var(--text-primary)] disabled:opacity-50"
            >
              <RefreshCw className={`h-3 w-3 ${loading ? 'animate-spin' : ''}`} />
              <span>{loading ? 'Refreshing' : 'Refresh'}</span>
            </button>
          </div>

          {/* Dramatic two-tone display headline */}
          <h1 className="mt-5 max-w-3xl text-[42px] leading-[1.05] font-extrabold tracking-tight text-balance sm:text-6xl lg:text-[68px]">
            <span className="block text-[var(--text-primary)]">Get ViMusic.</span>
            <span
              className="block bg-clip-text text-transparent"
              style={{
                backgroundImage: `linear-gradient(120deg, var(--text-primary) 0%, ${primary} 58%, var(--text-secondary) 100%)`,
              }}
            >
              For Android.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            Signed GPL-3.0 builds straight from GitHub Releases — fast, tracker-free, and verified
            with SHA-256 checksums.
          </p>

          {/* Primary Download CTA + quiet Changelog link */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={primaryDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] transition-all hover:scale-[1.02] hover:brightness-110 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
              style={{
                backgroundColor: pillBg,
                boxShadow: `inset 0 1px 0 rgba(255,255,255,0.26), 0 18px 42px -12px ${glow}`,
              }}
            >
              <Download className="h-4 w-4" />
              <span>
                Download {current?.tag_name || 'Latest'}
                {primarySizeLabel ? ` · ${primarySizeLabel}` : ''}
              </span>
            </a>

            <Link
              to="/changelog"
              className="group inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              <span>Read Changelog</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          {current && (
            <p className="mt-5 font-mono text-[11px] text-[var(--text-muted)]">
              {current.tag_name} · Published {formatDate(current.published_at)} · Android 7.0+
            </p>
          )}
        </motion.section>

        {/* 2. Side-by-Side Build Comparison */}
        {current && (
          <motion.section
            aria-label="Choose your APK build"
            initial={{ opacity: 0.96, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING, delay: 0.06 }}
            className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-20 lg:gap-6"
          >
            {variants.map((variant) => {
              const Icon = variant.icon
              const asset = variant.asset
              const fileName = asset?.name || variant.fallbackName
              const downloadUrl = asset?.browser_download_url || current.html_url
              const sizeLabel = asset?.size ? formatBytes(asset.size) : '—'
              const countLabel =
                typeof asset?.download_count === 'number'
                  ? formatDownloadCount(asset.download_count)
                  : 'GitHub hosted'

              return (
                <article
                  key={variant.id}
                  className={`${cardSurface} relative flex flex-col overflow-hidden rounded-[36px] p-7 sm:p-9`}
                >
                  {variant.recommended && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-24 -right-12 h-56 w-72 rounded-full opacity-25 blur-3xl transition-colors duration-700"
                      style={{ background: `radial-gradient(circle, ${primary}, transparent 70%)` }}
                    />
                  )}

                  <div className="relative z-10 flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <span
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/[0.07]"
                        style={{ color: variant.recommended ? primary : 'var(--text-secondary)' }}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                          {variant.title}
                        </h2>
                        <p className="font-mono text-[11px] text-[var(--text-muted)]">
                          {variant.transport}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold ${
                        variant.recommended
                          ? 'text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]'
                          : 'bg-white/[0.07] text-[var(--text-secondary)]'
                      }`}
                      style={variant.recommended ? { backgroundColor: pillBg } : undefined}
                    >
                      {variant.badge}
                    </span>
                  </div>

                  <p className="relative z-10 mt-4 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                    {variant.note}
                  </p>

                  {/* Borderless tonal 2x2 spec block */}
                  <dl className="tonal-surface relative z-10 mt-6 grid grid-cols-2 gap-x-5 gap-y-4 rounded-[24px] p-5">
                    <div>
                      <dt className="text-[11px] font-medium tracking-wider text-[var(--text-muted)] uppercase">
                        File size
                      </dt>
                      <dd className="mt-1 font-mono text-base font-semibold text-[var(--text-primary)]">
                        {sizeLabel}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] font-medium tracking-wider text-[var(--text-muted)] uppercase">
                        Downloads
                      </dt>
                      <dd className="mt-1 font-mono text-base font-semibold text-[var(--text-primary)]">
                        {countLabel}
                      </dd>
                    </div>
                    <div className="min-w-0">
                      <dt className="text-[11px] font-medium tracking-wider text-[var(--text-muted)] uppercase">
                        Filename
                      </dt>
                      <dd className="mt-1 truncate font-mono text-xs text-[var(--text-primary)]/90">
                        {fileName}
                      </dd>
                    </div>
                    <div className="min-w-0">
                      <dt className="text-[11px] font-medium tracking-wider text-[var(--text-muted)] uppercase">
                        SHA-256
                      </dt>
                      <dd className="mt-1">
                        <CopyHashTrigger digest={asset?.digest} accentPrimary={primary} />
                      </dd>
                    </div>
                  </dl>

                  <a
                    href={downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`relative z-10 mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all hover:scale-[1.01] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/45 ${
                      variant.recommended
                        ? 'text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.24)] hover:brightness-110'
                        : 'glass-pill text-[var(--text-primary)] hover:bg-white/[0.13]'
                    }`}
                    style={
                      variant.recommended
                        ? {
                            backgroundColor: pillBg,
                            boxShadow: `inset 0 1px 0 rgba(255,255,255,0.22), 0 12px 30px -12px ${glow}`,
                          }
                        : undefined
                    }
                  >
                    <Download className="h-4 w-4" />
                    <span>Download {variant.title}</span>
                  </a>
                </article>
              )
            })}
          </motion.section>
        )}

        {/* 3. "Set up in seconds." 4-step Apple Grid */}
        <section aria-labelledby="install-guide-heading" className="mt-20">
          <div className="mb-7">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[var(--text-muted)] uppercase">
              Setup
            </p>
            <h2
              id="install-guide-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            >
              Set up in seconds.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {installSteps.map((step, index) => {
              const Icon = step.icon
              return (
                <div key={step.title} className={`${cardSurface} flex flex-col rounded-[28px] p-6`}>
                  <div className="flex items-center justify-between">
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/[0.07]"
                      style={{ color: primary }}
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <span className="font-mono text-xs text-[var(--text-muted)]">0{index + 1}</span>
                  </div>
                  <h3 className="mt-5 text-[15px] font-semibold text-[var(--text-primary)]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {step.body}
                  </p>
                </div>
              )
            })}
          </div>
        </section>

        {/* 4. Previous Releases Archive */}
        <section aria-labelledby="older-releases-heading" className="mt-14">
          <div className={`${cardSurface} overflow-hidden rounded-[32px]`}>
            <button
              type="button"
              aria-expanded={historyOpen}
              aria-controls="older-releases-panel"
              onClick={() => setHistoryOpen((prev) => !prev)}
              className="flex w-full cursor-pointer items-center justify-between gap-4 px-7 py-6 text-left transition-colors hover:bg-white/[0.025] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 sm:px-8"
            >
              <div>
                <h2
                  id="older-releases-heading"
                  className="text-xl font-bold tracking-tight text-[var(--text-primary)]"
                >
                  Previous releases
                </h2>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {previousReleases.length} archived versions
                  {previousReleases.length > 0
                    ? ` (${previousReleases[previousReleases.length - 1].tag_name} – ${previousReleases[0].tag_name})`
                    : ''}
                </p>
              </div>
              <motion.span
                animate={{ rotate: historyOpen ? 180 : 0 }}
                transition={SPRING}
                className="apple-expand-btn flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[var(--text-primary)]"
              >
                <ChevronDown className="h-4 w-4" />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {historyOpen && (
                <motion.div
                  id="older-releases-panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden border-t border-white/[0.08]"
                >
                  <ul className="divide-y divide-white/[0.08]">
                    {previousReleases.map((release) => {
                      const apkAssets = (release.assets || []).filter((a) => /\.apk$/i.test(a.name))
                      return (
                        <li
                          key={release.id || release.tag_name}
                          className="flex flex-col gap-3 px-7 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8"
                        >
                          <div className="flex flex-wrap items-center gap-3">
                            <span
                              className="rounded-full px-2.5 py-0.5 font-mono text-xs font-semibold"
                              style={{ backgroundColor: `${pillBg}44`, color: primary }}
                            >
                              {release.tag_name}
                            </span>
                            <span className="text-xs text-[var(--text-secondary)]">
                              {formatDate(release.published_at)}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            {apkAssets.map((asset) => (
                              <a
                                key={asset.name}
                                href={asset.browser_download_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="tonal-surface inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] text-[var(--text-primary)] transition-colors hover:bg-white/[0.11]"
                              >
                                <Download className="h-3 w-3" style={{ color: primary }} />
                                <span>{asset.kind === 'http3' ? 'HTTP/3' : 'Standard'}</span>
                                <span className="text-[var(--text-muted)]">
                                  {formatBytes(asset.size)}
                                </span>
                              </a>
                            ))}
                            <a
                              href={release.html_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                            >
                              <span>GitHub</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          </div>
                        </li>
                      )
                    })}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* 5. Open Source / Build from Source Strip */}
        <section
          aria-label="Open source repository"
          className={`${cardSurface} mt-6 flex flex-col items-start justify-between gap-6 rounded-[32px] p-7 sm:flex-row sm:items-center sm:p-8`}
        >
          <div className="flex items-start gap-4">
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/[0.07]"
              style={{ color: primary }}
            >
              <Code2 className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                Open source. Build it yourself.
              </h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Inspect every commit under GPL-3.0, compile with Gradle, or report issues on GitHub.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-white/[0.13]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>Repository</span>
            </a>
            <a
              href={`${repoUrl}/issues`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:bg-white/[0.06] hover:text-[var(--text-primary)]"
            >
              <MessageSquare className="h-4 w-4" />
              <span>Issues</span>
            </a>
          </div>
        </section>

        <p className="mt-8 text-center text-xs text-[var(--text-muted)]">
          Provided strictly for{' '}
          <strong className="font-semibold text-[var(--text-secondary)]">
            experimental and study purposes only
          </strong>{' '}
          —{' '}
          <strong className="font-semibold text-[var(--text-secondary)]">
            commercial use is strictly prohibited
          </strong>
          .
        </p>

        {source !== 'live' && (
          <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-[var(--text-muted)]">
            <AlertCircle className="h-3.5 w-3.5" />
            GitHub API was temporarily unavailable or rate-limited; displaying the verified static
            release snapshot.
          </p>
        )}
      </div>
    </div>
  )
}

export default DownloadPage
