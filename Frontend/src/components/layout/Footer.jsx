import { Link } from 'react-router-dom'
import { ExternalLink, Heart } from 'lucide-react'
import vimusicIcon from '../../assets/vimusic-icon.png'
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

const CREDITS = [
  { label: '@Pardeep-Shyoran', href: 'https://github.com/Pardeep-Shyoran', note: 'Maintainer' },
  {
    label: 'vfsfitvnm/ViMusic',
    href: 'https://github.com/vfsfitvnm/ViMusic',
    note: 'Upstream GPL-3.0',
  },
  {
    label: 'haturatu/ViMusic',
    href: 'https://github.com/haturatu/ViMusic',
    note: 'Fork inspiration',
  },
  {
    label: 'NewPipeExtractor',
    href: 'https://github.com/TeamNewPipe/NewPipeExtractor',
    note: 'Stream extraction',
  },
  { label: 'LRCLIB', href: 'https://lrclib.net', note: 'Synced lyrics' },
  { label: 'KuGou', href: 'https://www.kugou.com', note: 'Lyrics source' },
]

export function Footer() {
  const accent = useThemeStore((s) => s.accent)
  const latestRelease = useReleaseStore((s) => s.latestRelease)
  const accentPrimary = accent?.primary || '#e09a97'
  const versionLabel = latestRelease?.tag_name || 'v0.6.1'

  return (
    <footer className="relative z-10 mt-20 border-t border-[#fff4ee]/[0.08] bg-[var(--footer-bg)] transition-colors duration-500">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="h-9 w-9 overflow-hidden rounded-xl ring-1 ring-[#fff4ee]/15">
                <img
                  src={vimusicIcon}
                  alt="ViMusic logo"
                  className="h-full w-full object-cover"
                  draggable={false}
                />
              </span>
              <div>
                <p className="text-base font-bold tracking-tight text-[#f6f1ef]">ViMusic</p>
                <p className="font-mono text-[11px] text-[#8f7f7d]">
                  Open Source · GPL-3.0 · {versionLabel}
                </p>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#c4b5b2]">
              A quiet, tactile Android client for YouTube Music — built around warm dynamic Monet
              color, frosted surfaces, offline caching, and synchronized lyrics.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#fff4ee]/12 bg-[#fff4ee]/[0.06] px-3.5 py-1.5 text-xs font-medium text-[#f6f1ef]/90 transition-colors hover:border-[#fff4ee]/25 hover:bg-[#fff4ee]/[0.12] hover:text-[#f6f1ef]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>Source Code</span>
              </a>
              <Link
                to="/download"
                className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium text-[#f6f1ef] transition-colors hover:brightness-110"
                style={{
                  backgroundColor: `${accent?.pillBg || '#8e4848'}66`,
                  borderColor: `${accentPrimary}44`,
                }}
              >
                Download APK
              </Link>
            </div>
          </div>

          {/* Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#f6f1ef]/80 uppercase">
              Project
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#c4b5b2]">
              <li>
                <Link to="/download" className="transition-colors hover:text-[#f6f1ef]">
                  Download
                </Link>
              </li>
              <li>
                <Link to="/changelog" className="transition-colors hover:text-[#f6f1ef]">
                  Changelog
                </Link>
              </li>
              <li>
                <a
                  href={REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#f6f1ef]"
                >
                  GitHub
                  <ExternalLink className="h-3 w-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={`${REPO_URL}/issues`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#f6f1ef]"
                >
                  Issues
                  <ExternalLink className="h-3 w-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={`${REPO_URL}/releases`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#f6f1ef]"
                >
                  Releases
                  <ExternalLink className="h-3 w-3 opacity-60" />
                </a>
              </li>
            </ul>
          </div>

          {/* Credits */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-wider text-[#f6f1ef]/80 uppercase">
              Credits &amp; Ecosystem
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2 md:grid-cols-1">
              {CREDITS.map((credit) => (
                <li key={credit.label} className="flex items-center justify-between gap-3">
                  <a
                    href={credit.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#c4b5b2] transition-colors hover:text-[#f6f1ef]"
                  >
                    {credit.label}
                  </a>
                  <span className="text-xs text-[#8f7f7d]">{credit.note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar & Disclaimer */}
        <div className="mt-10 space-y-3 border-t border-[#fff4ee]/[0.08] pt-6 text-xs leading-relaxed text-[#8f7f7d]">
          <p className="tonal-surface rounded-2xl px-4 py-3 text-[#c4b5b2]">
            <strong className="font-semibold text-[#f6f1ef]">Disclaimer:</strong> ViMusic is an
            independent, open-source project and is{' '}
            <span className="text-[#f6f1ef]/90">
              not affiliated with, endorsed by, sponsored by, or officially connected with YouTube,
              YouTube Music, or Google LLC
            </span>
            . All trademarks and copyrights belong to their respective owners.
          </p>
          <div className="flex flex-col items-start justify-between gap-2 pt-1 sm:flex-row sm:items-center">
            <p>Licensed under GNU General Public License v3.0 (GPL-3.0).</p>
            <p className="inline-flex items-center gap-1.5 text-[#c4b5b2]">
              Built with <Heart className="h-3 w-3" style={{ color: accentPrimary }} /> for
              listeners everywhere
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
