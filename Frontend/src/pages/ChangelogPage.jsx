import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Download, ExternalLink, Search, X } from 'lucide-react'
import { useReleaseStore } from '../store/useReleaseStore'
import { useThemeStore } from '../store/useThemeStore'
import { formatBytes, formatDate } from '../utils/formatters'
import { renderReleaseMarkdown } from '../utils/renderReleaseMarkdown'

const SPRING = { type: 'spring', stiffness: 360, damping: 32 }

export function ChangelogPage() {
  const releases = useReleaseStore((s) => s.releases)
  const source = useReleaseStore((s) => s.source)
  const accent = useThemeStore((s) => s.accent)

  const [query, setQuery] = useState('')
  const [selectedTag, setSelectedTag] = useState('all')

  const primary = accent?.primary || '#e09a97'
  const pillBg = accent?.pillBg || '#8e4848'

  const tags = useMemo(() => releases.map((r) => r.tag_name), [releases])

  const filteredReleases = useMemo(() => {
    const q = query.trim().toLowerCase()
    return releases.filter((release) => {
      if (selectedTag !== 'all' && release.tag_name !== selectedTag) return false
      if (!q) return true
      const haystack = [release.tag_name, release.name, release.body]
        .filter(Boolean)
        .join('\n')
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [releases, query, selectedTag])

  return (
    <div className="px-4 pt-28 pb-24 sm:px-6 md:pt-32 lg:px-8">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={SPRING}
        >
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#c4b5b2]/80 uppercase">
              Release Timeline
            </p>
            {source !== 'live' && (
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#c4b5b2]">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                Cached release data
              </span>
            )}
          </div>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#f6f1ef] sm:text-5xl">
            Changelog
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#c4b5b2] sm:text-lg">
            Every update, redesign, bug fix, and build variant shipped for ViMusic.
          </p>
        </motion.div>

        {/* Search & tag filter */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...SPRING, delay: 0.05 }}
          className="mt-8 space-y-4"
        >
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#8f7f7d]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter releases by feature, fix, or version..."
              aria-label="Filter changelog releases"
              className="tonal-surface w-full rounded-2xl py-3 pr-10 pl-11 text-sm text-[#f6f1ef] placeholder-[#8f7f7d] transition outline-none focus:bg-white/[0.08]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-[#8f7f7d] transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Filter by version tag"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              onClick={() => setSelectedTag('all')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                selectedTag === 'all'
                  ? 'text-white'
                  : 'bg-white/[0.05] text-[#c4b5b2] hover:bg-white/[0.1] hover:text-white'
              }`}
              style={selectedTag === 'all' ? { backgroundColor: pillBg } : undefined}
            >
              All ({releases.length})
            </button>

            {tags.map((tag) => {
              const active = selectedTag === tag
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(active ? 'all' : tag)}
                  className={`rounded-full px-3 py-1.5 font-mono text-xs font-medium transition ${
                    active
                      ? 'text-white'
                      : 'bg-white/[0.05] text-[#c4b5b2] hover:bg-white/[0.1] hover:text-white'
                  }`}
                  style={active ? { backgroundColor: pillBg } : undefined}
                >
                  {tag}
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Vertical hairline timeline */}
        <div className="relative mt-10">
          {filteredReleases.length === 0 ? (
            <div className="tonal-surface rounded-3xl p-10 text-center">
              <p className="text-base font-semibold text-[#f6f1ef]">
                No releases matched your filter
              </p>
              <p className="mt-1.5 text-sm text-[#c4b5b2]">
                Try clearing your search term or selecting a different version tag.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setSelectedTag('all')
                }}
                className="mt-5 rounded-full bg-white/[0.08] px-4 py-2 text-xs font-semibold text-[#f6f1ef] transition hover:bg-white/[0.14]"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="relative space-y-6 before:absolute before:top-4 before:bottom-4 before:left-[11px] before:w-px before:bg-gradient-to-b before:from-white/20 before:via-white/10 before:to-transparent sm:before:left-[15px]">
              {filteredReleases.map((release, idx) => {
                const isLatest = idx === 0 && releases[0]?.tag_name === release.tag_name
                const apkAssets = (release.assets || []).filter((a) => /\.apk$/i.test(a.name))

                return (
                  <motion.article
                    key={release.id || release.tag_name}
                    initial={{ opacity: 0.96, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.08 }}
                    transition={SPRING}
                    className="relative pl-9 sm:pl-12"
                  >
                    {/* Timeline dot */}
                    <span
                      aria-hidden="true"
                      className="absolute top-6 left-[7px] h-2.5 w-2.5 rounded-full sm:left-[11px]"
                      style={{
                        backgroundColor: isLatest ? primary : '#8f7f7d',
                        boxShadow: isLatest ? `0 0 14px ${accent?.glow || primary}` : 'none',
                      }}
                    />

                    <div className="tonal-surface rounded-3xl p-5 sm:p-7">
                      <header className="flex flex-col justify-between gap-3 border-b border-white/[0.08] pb-4 sm:flex-row sm:items-start">
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span
                              className={`rounded-full px-3 py-1 font-mono text-xs font-bold ${
                                isLatest ? 'text-white' : 'bg-white/[0.08] text-[#f6f1ef]'
                              }`}
                              style={isLatest ? { backgroundColor: pillBg } : undefined}
                            >
                              {release.tag_name}
                            </span>
                            {isLatest && (
                              <span
                                className="text-[11px] font-semibold"
                                style={{ color: primary }}
                              >
                                Latest
                              </span>
                            )}
                            {release.prerelease && (
                              <span className="text-[11px] font-medium text-amber-300">
                                Pre-release
                              </span>
                            )}
                            <time
                              dateTime={release.published_at}
                              className="text-xs text-[#8f7f7d]"
                            >
                              {formatDate(release.published_at)}
                            </time>
                          </div>

                          <h2 className="mt-2.5 text-lg font-bold tracking-tight text-[#f6f1ef] sm:text-xl">
                            {release.name || `ViMusic ${release.tag_name}`}
                          </h2>
                        </div>

                        <a
                          href={release.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-1.5 self-start text-xs font-medium text-[#c4b5b2] transition hover:text-[#f6f1ef]"
                        >
                          <span>GitHub Release</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </header>

                      {/* Safe rendered markdown notes */}
                      <div className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#c4b5b2]">
                        {renderReleaseMarkdown(release.body)}
                      </div>

                      {/* APK download chips */}
                      {apkAssets.length > 0 && (
                        <footer className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-4">
                          <span className="mr-1 text-[11px] font-medium tracking-wide text-[#8f7f7d] uppercase">
                            Assets
                          </span>
                          {apkAssets.map((asset) => (
                            <a
                              key={asset.name}
                              href={asset.browser_download_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] px-3 py-1 font-mono text-[11px] text-[#f6f1ef] transition hover:bg-white/[0.12]"
                            >
                              <Download className="h-3 w-3" style={{ color: primary }} />
                              <span>{asset.name}</span>
                              <span className="text-[#8f7f7d]">{formatBytes(asset.size)}</span>
                            </a>
                          ))}
                        </footer>
                      )}
                    </div>
                  </motion.article>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ChangelogPage
