import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Check, Download, FlaskConical, ShieldCheck, Zap } from 'lucide-react'
import { useReleaseStore } from '../../store/useReleaseStore'
import { useThemeStore } from '../../store/useThemeStore'
import { formatBytes, formatDownloadCount } from '../../utils/formatters'
import { GlassCard } from '../ui/GlassCard'

const SPRING = { type: 'spring', stiffness: 320, damping: 28 }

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
  const latestRelease = useReleaseStore((s) => s.latestRelease)
  const accent = useThemeStore((s) => s.accent)
  const primary = accent?.primary || '#e09a97'
  const pillBg = accent?.pillBg || '#8e4848'
  const glow = accent?.glow || 'rgba(142, 72, 72, 0.45)'

  const standardAsset = pickAsset(latestRelease?.assets, 'standard')
  const http3Asset = pickAsset(latestRelease?.assets, 'http3')
  const latestTag = latestRelease?.tag_name || 'v0.6.1'
  const fallbackUrl =
    latestRelease?.html_url || 'https://github.com/Pardeep-Shyoran/ViMusic/releases/latest'

  const cards = [
    {
      id: 'standard',
      badge: 'Recommended',
      icon: Zap,
      title: 'Standard APK',
      fileName: standardAsset?.name || 'app-standard-release.apk',
      size: standardAsset?.size ? formatBytes(standardAsset.size) : '4.5 MB',
      downloads:
        typeof standardAsset?.download_count === 'number'
          ? formatDownloadCount(standardAsset.download_count)
          : null,
      transport: 'OkHttp + Brotli',
      description:
        'Lightweight daily driver tuned for minimal storage footprint and fast startup on Android 7.0+.',
      url: standardAsset?.browser_download_url || fallbackUrl,
      features: [
        'Smallest APK footprint (~4× lighter)',
        'Proven OkHttp + Brotli compression',
        'Android 12+ blur with clean fallback',
        'In-app GitHub release updater',
      ],
      recommended: true,
    },
    {
      id: 'http3',
      badge: 'Experimental HTTP/3',
      icon: FlaskConical,
      title: 'HTTP/3 APK',
      fileName: http3Asset?.name || 'app-http3-release.apk',
      size: http3Asset?.size ? formatBytes(http3Asset.size) : '17.7 MB',
      downloads:
        typeof http3Asset?.download_count === 'number'
          ? formatDownloadCount(http3Asset.download_count)
          : null,
      transport: 'kathttp3 / QUIC',
      description:
        'Ships the native kathttp3 transport layer for testing QUIC handshakes on mobile networks.',
      url: http3Asset?.browser_download_url || fallbackUrl,
      features: [
        'Bundled kathttp3 native QUIC engine',
        'Smoother Wi-Fi to cellular handoffs',
        'Identical UI, lyrics, EQ & downloads',
        'Easy to swap back to Standard anytime',
      ],
      recommended: false,
    },
  ]

  return (
    <section
      id="download-cta"
      aria-labelledby="download-cta-heading"
      className="relative px-4 py-20 sm:px-6 md:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0.96, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={SPRING}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-[11px] font-semibold tracking-[0.2em] text-[#c4b5b2]/80 uppercase">
            Release {latestTag}
          </p>
          <h2
            id="download-cta-heading"
            className="mt-3 text-balance text-3xl font-bold tracking-tight text-[#f6f1ef] sm:text-4xl lg:text-5xl"
          >
            Choose your build.
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-[#c4b5b2]">
            Both signed GPL-3.0 builds share identical features — only the networking stack differs.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
          {cards.map((card, index) => {
            const Icon = card.icon
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0.96, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ ...SPRING, delay: index * 0.05 }}
                className="flex"
              >
                <GlassCard
                  hover
                  className="relative flex h-full w-full flex-col overflow-hidden rounded-3xl p-6 sm:p-8"
                >
                  {card.recommended && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-24 left-1/2 h-44 w-80 -translate-x-1/2 rounded-full opacity-25 blur-3xl"
                      style={{
                        background: `radial-gradient(circle, ${primary}, ${pillBg}, transparent 70%)`,
                      }}
                    />
                  )}

                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/[0.06]">
                      <Icon
                        className="h-5 w-5"
                        style={{ color: card.recommended ? primary : '#c4b5b2' }}
                      />
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                        card.recommended ? 'text-white' : 'bg-white/[0.07] text-[#c4b5b2]'
                      }`}
                      style={card.recommended ? { backgroundColor: pillBg } : undefined}
                    >
                      {card.badge}
                    </span>
                  </div>

                  <div className="relative z-10 mt-6">
                    <h3 className="text-2xl font-bold tracking-tight text-[#f6f1ef]">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 font-mono text-xs text-[#c4b5b2]/80">
                      {card.fileName} · {card.transport}
                      {card.downloads ? ` · ${card.downloads}` : ''}
                    </p>

                    <div className="mt-5 flex items-baseline gap-2">
                      <span className="font-mono text-3xl font-bold tracking-tight text-[#f6f1ef] sm:text-4xl">
                        {card.size}
                      </span>
                      <span className="text-xs font-medium text-[#8f7f7d] uppercase">APK</span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#c4b5b2]">
                      {card.description}
                    </p>
                  </div>

                  <ul className="relative z-10 mt-6 flex-1 space-y-2.5 border-t border-white/[0.08] pt-6">
                    {card.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-[#f6f1ef]/90">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: card.recommended ? primary : '#8f7f7d' }}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={card.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`relative z-10 mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-200 hover:scale-[1.01] active:scale-[0.98] ${
                      card.recommended
                        ? 'text-white shadow-lg hover:brightness-110'
                        : 'bg-white/[0.08] text-[#f6f1ef] hover:bg-white/[0.14]'
                    }`}
                    style={
                      card.recommended
                        ? {
                            backgroundColor: pillBg,
                            boxShadow: `0 10px 28px -10px ${glow}`,
                          }
                        : undefined
                    }
                  >
                    <Download className="h-4 w-4" />
                    <span>Download {card.title}</span>
                  </a>
                </GlassCard>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0.96, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={SPRING}
          className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm text-[#c4b5b2]"
        >
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4" style={{ color: primary }} />
            Need SHA-256 checksums, install steps, or older builds?
          </span>
          <Link
            to="/download"
            className="group inline-flex items-center gap-1.5 font-semibold transition hover:opacity-85"
            style={{ color: primary }}
          >
            <span>Open Download Hub</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default DownloadCTASection
