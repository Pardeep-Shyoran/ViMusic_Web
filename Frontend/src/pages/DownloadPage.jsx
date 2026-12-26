import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertCircle,
  Check,
  ChevronDown,
  Code2,
  Copy,
  Download,
  ExternalLink,
  FlaskConical,
  History,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Zap,
} from 'lucide-react'
import { useReleaseStore } from '../store/useReleaseStore'
import { useThemeStore } from '../store/useThemeStore'
import { formatBytes, formatDate, formatDownloadCount, truncateHash } from '../utils/formatters'
import { GlassCard } from '../components/ui/GlassCard'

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

function CopyHashTrigger({ digest }) {
  const [copied, setCopied] = useState(false)
  const cleanHash = normalizeDigest(digest)

  if (!cleanHash) {
    return <span className="font-mono text-xs text-[#8f7f7d]">Checksum unavailable</span>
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
      className="group inline-flex max-w-full items-center gap-2 font-mono text-xs text-[#c4b5b2] underline-offset-4 transition hover:text-[#f6f1ef] hover:underline"
    >
      <span className="truncate">{truncateHash(digest)}</span>
      {copied ? (
        <span className="inline-flex shrink-0 items-center gap-1 text-emerald-300 no-underline">
          <Check className="h-3.5 w-3.5" />
          Copied
        </span>
      ) : (
        <Copy className="h-3.5 w-3.5 shrink-0 text-[#8f7f7d] transition group-hover:text-[#f6f1ef]" />
      )}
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

  const [historyOpen, setHistoryOpen] = useState(false)

  const primary = accent?.primary || '#e09a97'
  const pillBg = accent?.pillBg || '#8e4848'
  const glow = accent?.glow || 'rgba(142, 72, 72, 0.45)'
  const repoUrl = repoMeta?.html_url || 'https://github.com/Pardeep-Shyoran/ViMusic'
  const current = latestRelease || releases[0]
  const previousReleases = releases.filter((r) => r.tag_name !== current?.tag_name)

  const standardAsset = getAssetByKind(current?.assets, 'standard')
  const http3Asset = getAssetByKind(current?.assets, 'http3')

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
      note: 'Best choice for most users — smallest download, stable networking, and fast startup.',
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
      note: 'Bundles the kathttp3 native engine for testing QUIC streaming on modern mobile networks.',
    },
  ]

  const installSteps = [
    {
      icon: Smartphone,
      title: '1. Choose & download',
      body: 'Grab app-standard-release.apk for everyday listening (or HTTP/3 to test QUIC). Requires Android 7.0+.',
    },
    {
      icon: ShieldCheck,
      title: '2. Allow sideloading',
      body: 'Tap the APK and allow "Install unknown apps" when prompted. Verify the SHA-256 checksum above if desired.',
    },
    {
      icon: Sparkles,
      title: '3. Live glass & blur',
      body: 'Hardware frosted blur runs automatically on Android 12+; older versions fall back cleanly to tinted surfaces.',
    },
    {
      icon: RefreshCw,
      title: '4. Update in-app',
      body: 'Settings → About checks GitHub Releases inside ViMusic so future updates stay effortless.',
    },
  ]

  return (
    <div className="px-4 pt-28 pb-24 sm:px-6 md:pt-32 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Open header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={SPRING}
          className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end"
        >
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#c4b5b2]/80 uppercase">
                Release Hub
              </p>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#c4b5b2]">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    source === 'live' ? 'bg-emerald-400' : 'bg-amber-400'
                  }`}
                />
                {source === 'live' ? 'Live GitHub data' : 'Cached release snapshot'}
              </span>
            </div>

            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#f6f1ef] sm:text-5xl">
              Download ViMusic
            </h1>
            <p className="mt-3 max-w-2xl text-base text-[#c4b5b2] sm:text-lg">
              Signed GPL-3.0 APK builds straight from GitHub Releases with exact SHA-256 checksums,
              install steps, and archived versions.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => loadReleases(true)}
              disabled={loading}
              className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[#f6f1ef] transition hover:brightness-110 disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>{loading ? 'Refreshing...' : 'Refresh'}</span>
            </button>

            <Link
              to="/changelog"
              className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[#f6f1ef] transition hover:brightness-110"
            >
              <History className="h-3.5 w-3.5" />
              <span>Changelog</span>
            </Link>
          </div>
        </motion.div>

        {/* Latest release header meta */}
        {current && (
          <>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="rounded-full px-3 py-1 font-mono text-xs font-bold text-white"
                  style={{ backgroundColor: pillBg }}
                >
                  {current.tag_name}
                </span>
                <span className="text-base font-semibold text-[#f6f1ef]">
                  {current.name || `ViMusic ${current.tag_name}`}
                </span>
                <span className="text-xs text-[#8f7f7d]">
                  Published {formatDate(current.published_at)}
                </span>
              </div>

              <a
                href={current.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#c4b5b2] transition hover:text-[#f6f1ef]"
              >
                <span>View on GitHub</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Flattened side-by-side glass APK cards */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...SPRING, delay: 0.06 }}
              className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6"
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
                  <GlassCard
                    key={variant.id}
                    className="relative flex flex-col overflow-hidden rounded-3xl p-6 sm:p-7"
                  >
                    {variant.recommended && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-20 right-0 h-44 w-64 rounded-full opacity-25 blur-3xl"
                        style={{
                          background: `radial-gradient(circle, ${primary}, ${pillBg}, transparent 70%)`,
                        }}
                      />
                    )}

                    <div className="relative z-10 flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/[0.06]">
                          <Icon
                            className="h-5 w-5"
                            style={{ color: variant.recommended ? primary : '#c4b5b2' }}
                          />
                        </div>
                        <div>
                          <h2 className="text-xl font-bold text-[#f6f1ef]">{variant.title}</h2>
                          <p className="font-mono text-[11px] text-[#8f7f7d]">
                            {variant.transport}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                          variant.recommended ? 'text-white' : 'bg-white/[0.07] text-[#c4b5b2]'
                        }`}
                        style={variant.recommended ? { backgroundColor: pillBg } : undefined}
                      >
                        {variant.badge}
                      </span>
                    </div>

                    <p className="relative z-10 mt-4 text-sm leading-relaxed text-[#c4b5b2]">
                      {variant.note}
                    </p>

                    {/* Single borderless tonal metadata strip */}
                    <dl className="tonal-surface relative z-10 mt-5 grid grid-cols-2 gap-4 rounded-2xl p-4 text-xs">
                      <div>
                        <dt className="text-[#8f7f7d]">File size</dt>
                        <dd className="mt-0.5 font-mono text-base font-semibold text-[#f6f1ef]">
                          {sizeLabel}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#8f7f7d]">Downloads</dt>
                        <dd className="mt-0.5 font-mono text-base font-semibold text-[#f6f1ef]">
                          {countLabel}
                        </dd>
                      </div>
                      <div className="col-span-2">
                        <dt className="text-[#8f7f7d]">Filename</dt>
                        <dd className="mt-0.5 truncate font-mono text-xs text-[#f6f1ef]/90">
                          {fileName}
                        </dd>
                      </div>
                      <div className="col-span-2">
                        <dt className="mb-1 text-[#8f7f7d]">SHA-256</dt>
                        <dd>
                          <CopyHashTrigger digest={asset?.digest} />
                        </dd>
                      </div>
                    </dl>

                    <a
                      href={downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`relative z-10 mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold transition-all hover:scale-[1.01] active:scale-[0.98] ${
                        variant.recommended
                          ? 'text-white shadow-lg hover:brightness-110'
                          : 'bg-white/[0.08] text-[#f6f1ef] hover:bg-white/[0.14]'
                      }`}
                      style={
                        variant.recommended
                          ? {
                              backgroundColor: pillBg,
                              boxShadow: `0 10px 26px -10px ${glow}`,
                            }
                          : undefined
                      }
                    >
                      <Download className="h-4 w-4" />
                      <span>Download {fileName}</span>
                    </a>
                  </GlassCard>
                )
              })}
            </motion.div>
          </>
        )}

        {/* Installation & sideload guide */}
        <section aria-labelledby="install-guide-heading" className="mt-16">
          <div className="mb-6">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#c4b5b2]/80 uppercase">
              Setup
            </p>
            <h2
              id="install-guide-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-[#f6f1ef] sm:text-3xl"
            >
              Android install &amp; sideload guide
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {installSteps.map((step) => {
              const Icon = step.icon
              return (
                <div key={step.title} className="tonal-surface rounded-2xl p-5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.06]">
                    <Icon className="h-4 w-4" style={{ color: primary }} />
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-[#f6f1ef]">{step.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#c4b5b2]">{step.body}</p>
                </div>
              )
            })}
          </div>
        </section>

        {/* Expandable previous releases */}
        <section aria-labelledby="older-releases-heading" className="mt-16">
          <div className="border-y border-white/[0.08]">
            <button
              type="button"
              aria-expanded={historyOpen}
              aria-controls="older-releases-panel"
              onClick={() => setHistoryOpen((prev) => !prev)}
              className="flex w-full items-center justify-between gap-4 py-5 text-left transition hover:text-white"
            >
              <div>
                <h2
                  id="older-releases-heading"
                  className="text-lg font-bold text-[#f6f1ef] sm:text-xl"
                >
                  Previous releases
                </h2>
                <p className="mt-0.5 text-xs text-[#c4b5b2] sm:text-sm">
                  {previousReleases.length} archived versions (
                  {previousReleases.length > 0
                    ? `${previousReleases[previousReleases.length - 1].tag_name} – ${previousReleases[0].tag_name}`
                    : 'none'}
                  )
                </p>
              </div>
              <motion.span
                animate={{ rotate: historyOpen ? 180 : 0 }}
                transition={SPRING}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-[#c4b5b2]"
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
                  className="overflow-hidden"
                >
                  <div className="overflow-x-auto border-t border-white/[0.06] pb-4">
                    <table className="w-full min-w-[640px] text-left text-sm">
                      <thead className="text-[11px] font-semibold tracking-wide text-[#8f7f7d] uppercase">
                        <tr>
                          <th className="py-3.5 pr-4">Version</th>
                          <th className="px-4 py-3.5">Published</th>
                          <th className="px-4 py-3.5">Assets</th>
                          <th className="py-3.5 pl-4 text-right">Notes</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.06]">
                        {previousReleases.map((release) => {
                          const apkAssets = (release.assets || []).filter((a) =>
                            /\.apk$/i.test(a.name)
                          )
                          return (
                            <tr key={release.id || release.tag_name}>
                              <td className="py-4 pr-4 whitespace-nowrap">
                                <span className="font-mono text-xs font-semibold text-[#f6f1ef]">
                                  {release.tag_name}
                                </span>
                              </td>
                              <td className="px-4 py-4 whitespace-nowrap text-xs text-[#c4b5b2]">
                                {formatDate(release.published_at)}
                              </td>
                              <td className="px-4 py-4">
                                <div className="flex flex-wrap gap-2">
                                  {apkAssets.length > 0 ? (
                                    apkAssets.map((asset) => (
                                      <a
                                        key={asset.name}
                                        href={asset.browser_download_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="tonal-surface inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] text-[#f6f1ef] transition hover:bg-white/[0.12]"
                                      >
                                        <Download className="h-3 w-3" style={{ color: primary }} />
                                        <span>{asset.name}</span>
                                        <span className="text-[#8f7f7d]">
                                          {formatBytes(asset.size)}
                                        </span>
                                      </a>
                                    ))
                                  ) : (
                                    <span className="text-xs text-[#8f7f7d]">No APK attached</span>
                                  )}
                                </div>
                              </td>
                              <td className="py-4 pl-4 text-right whitespace-nowrap">
                                <a
                                  href={release.html_url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-xs font-medium text-[#c4b5b2] transition hover:text-[#f6f1ef]"
                                >
                                  <span>GitHub</span>
                                  <ExternalLink className="h-3 w-3" />
                                </a>
                              </td>
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* Build from source */}
        <GlassCard className="mt-10 flex flex-col items-start justify-between gap-5 rounded-3xl p-6 sm:flex-row sm:items-center sm:p-7">
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/[0.06]">
              <Code2 className="h-5 w-5" style={{ color: primary }} />
            </div>
            <div>
              <h3 className="text-base font-semibold text-[#f6f1ef] sm:text-lg">
                Prefer building from source?
              </h3>
              <p className="mt-1 text-sm text-[#c4b5b2]">
                ViMusic is 100% open source under GPL-3.0. Inspect commits, open issues, or compile
                your own APK with Gradle.
              </p>
            </div>
          </div>

          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white/[0.08] px-5 py-2.5 text-sm font-semibold text-[#f6f1ef] transition hover:bg-white/[0.14]"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>View Source</span>
          </a>
        </GlassCard>

        {source !== 'live' && (
          <p className="mt-5 flex items-center justify-center gap-1.5 text-center text-xs text-[#8f7f7d]">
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
