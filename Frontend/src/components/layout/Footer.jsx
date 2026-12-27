import { Link } from 'react-router-dom'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import vimusicIcon from '../../assets/vimusic-icon.png'
import { DEMO_TRACKS } from '../../data/demoTracks'
import { useThemeStore } from '../../store/useThemeStore'
import { useReleaseStore } from '../../store/useReleaseStore'

const REPO_URL = 'https://github.com/Pardeep-Shyoran/ViMusic'

function GitHubIcon({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.95 10.95 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}

const EXPLORE_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Features', to: '/#features' },
  { label: 'Showcase', to: '/#showcase' },
  { label: 'Download', to: '/download' },
  { label: 'Changelog', to: '/changelog' },
]

const COMMUNITY_LINKS = [
  { label: 'GitHub Repository', href: REPO_URL },
  { label: 'Releases', href: `${REPO_URL}/releases` },
  { label: 'Report an Issue', href: `${REPO_URL}/issues` },
  { label: 'License (GPL-3.0)', href: `${REPO_URL}/blob/master/LICENSE` },
]

const CREDIT_LINKS = [
  { label: '@Pardeep-Shyoran', href: 'https://github.com/Pardeep-Shyoran' },
  { label: 'vfsfitvnm/ViMusic', href: 'https://github.com/vfsfitvnm/ViMusic' },
  { label: 'haturatu/ViMusic', href: 'https://github.com/haturatu/ViMusic' },
  { label: 'NewPipeExtractor', href: 'https://github.com/TeamNewPipe/NewPipeExtractor' },
  { label: 'LRCLIB & KuGou', href: 'https://lrclib.net' },
]

export function Footer() {
  const accent = useThemeStore((s) => s.accent)
  const activeCover = useThemeStore((s) => s.activeCover)
  const setTrackTheme = useThemeStore((s) => s.setTrackTheme)
  const latestRelease = useReleaseStore((s) => s.latestRelease)

  const accentPrimary = accent?.primary || 'var(--text-primary)'
  const versionLabel = latestRelease?.tag_name || 'v0.6.1'

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative z-10 mt-20 border-t border-white/[0.08] bg-[var(--footer-bg)] backdrop-blur-2xl transition-colors duration-500">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        {/* Upper editorial grid */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left brand column */}
          <div className="lg:col-span-5">
            <Link
              to="/"
              className="group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              <span className="h-10 w-10 overflow-hidden rounded-[13px] shadow-[0_10px_28px_-10px_rgba(0,0,0,0.7)] ring-1 ring-white/15 transition-transform duration-300 group-hover:scale-105">
                <img
                  src={vimusicIcon}
                  alt="ViMusic app icon"
                  className="h-full w-full object-cover"
                  draggable={false}
                />
              </span>
              <div>
                <p className="text-[17px] font-bold tracking-tight text-[var(--text-primary)]">
                  ViMusic
                </p>
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  {versionLabel} · GPL-3.0
                </p>
              </div>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
              YouTube Music, reimagined quietly for Android.
            </p>

            {/* Live Monet theme pills + quiet GitHub button */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div
                role="group"
                aria-label="Switch color theme"
                className="inline-flex items-center gap-1 rounded-full border border-white/[0.10] bg-white/[0.04] p-1"
              >
                {DEMO_TRACKS.map((track) => {
                  const isActive =
                    activeCover === track.coverImage || accent?.name === track.accent?.name
                  const label = track.accent?.name || track.title
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => setTrackTheme?.(track)}
                      aria-pressed={isActive}
                      aria-label={`Switch to ${label} theme`}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
                        isActive
                          ? 'bg-white/[0.12] text-[var(--text-primary)]'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full ring-1 ring-white/25"
                        style={{ backgroundColor: track.accent?.pillBg }}
                        aria-hidden="true"
                      />
                      <span>{label}</span>
                    </button>
                  )
                })}
              </div>

              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.11] bg-white/[0.05] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-all hover:border-white/[0.22] hover:bg-white/[0.10] hover:text-[var(--text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                style={{ '--tw-ring-color': accentPrimary }}
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right structured link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-[11px] font-semibold tracking-[0.16em] text-[var(--text-primary)] uppercase">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-secondary)]">
                {EXPLORE_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="transition-colors hover:text-[var(--text-primary)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold tracking-[0.16em] text-[var(--text-primary)] uppercase">
                Community
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-secondary)]">
                {COMMUNITY_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 transition-colors hover:text-[var(--text-primary)]"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-80" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-[11px] font-semibold tracking-[0.16em] text-[var(--text-primary)] uppercase">
                Credits
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-secondary)]">
                {CREDIT_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-[var(--text-primary)]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom legal & disclaimer bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-white/[0.07] pt-7 sm:flex-row sm:items-center">
          <div className="max-w-3xl space-y-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
            <p>
              ViMusic is an independent open-source project and is not affiliated with, endorsed by,
              sponsored by, or officially connected with YouTube, YouTube Music, or Google LLC.
            </p>
            <p>
              Licensed under GPL-3.0. All trademarks and copyrights belong to their respective
              owners.
            </p>
          </div>

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            title="Back to top"
            className="apple-expand-btn flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/45"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
