import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronDown, Download, ExternalLink, RefreshCw, Search, X } from 'lucide-react'
import { useReleaseStore } from '../store/useReleaseStore'
import { useThemeStore } from '../store/useThemeStore'
import { formatBytes, formatDate } from '../utils/formatters'
import { renderReleaseMarkdown } from '../utils/renderReleaseMarkdown'

const SPRING = { type: 'spring', stiffness: 360, damping: 32 }

function dedupeChangelogBody(markdown) {
  if (!markdown || typeof markdown !== 'string') return ''
  const seenFullChangelog = new Set()
  const lines = markdown.split(/\r?\n/)
  const output = []

  for (const line of lines) {
    const trimmed = line.trim()
    if (/^\*{0,2}Full Changelog(?::\*{0,2}|\*{0,2}:)/i.test(trimmed)) {
      const key = trimmed.replace(/\s+/g, ' ').toLowerCase()
      if (seenFullChangelog.has(key)) continue
      seenFullChangelog.add(key)
    }
    output.push(line)
  }

  return output.join('\n')
}

function getAssetShortLabel(asset) {
  if (asset.kind === 'standard' || /standard/i.test(asset.name)) return 'Standard'
  if (asset.kind === 'http3' || /http3/i.test(asset.name)) return 'HTTP/3'
  return asset.name
}

export function ChangelogPage() {
  const releases = useReleaseStore((s) => s.releases)
  const source = useReleaseStore((s) => s.source)
  const loading = useReleaseStore((s) => s.loading)
  const loadReleases = useReleaseStore((s) => s.loadReleases)
  const accent = useThemeStore((s) => s.accent)
  const glassMode = useThemeStore((s) => s.glassMode)

  const [query, setQuery] = useState('')
  const [selectedTag, setSelectedTag] = useState('all')
  const [expandedTags, setExpandedTags] = useState(() => new Set())

  const primary = accent?.primary || 'var(--text-primary)'
  const pillBg = accent?.pillBg || 'rgba(255, 255, 255, 0.16)'
  const glow = accent?.glow || 'rgba(255, 255, 255, 0.12)'
  const cardClass = glassMode === 'solid' ? 'apple-glass-card is-solid' : 'apple-glass-card'

  const tags = useMemo(() => releases.map((r) => r.tag_name), [releases])
  const trimmedQuery = query.trim().toLowerCase()
  const isFiltering = selectedTag !== 'all' || trimmedQuery.length > 0

  const filteredReleases = useMemo(() => {
    return releases.filter((release) => {
      if (selectedTag !== 'all' && release.tag_name !== selectedTag) return false
      if (!trimmedQuery) return true
      const haystack = [release.tag_name, release.name, release.body]
        .filter(Boolean)
        .join('\n')
        .toLowerCase()
      return haystack.includes(trimmedQuery)
    })
  }, [releases, trimmedQuery, selectedTag])

  const latestRelease =
    !isFiltering && filteredReleases[0]?.tag_name === releases[0]?.tag_name
      ? filteredReleases[0]
      : null
  const olderReleases = latestRelease ? filteredReleases.slice(1) : filteredReleases

  const toggleExpanded = (tag) => {
    setExpandedTags((prev) => {
      const next = new Set(prev)
      if (next.has(tag)) {
        next.delete(tag)
      } else {
        next.add(tag)
      }
      return next
    })
  }

  return (
    <div className="px-4 pt-28 pb-28 sm:px-6 md:pt-32 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Editorial Apple Header */}
        <motion.header
          initial={{ opacity: 0.96, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={SPRING}
          className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <p
                className="text-[11px] font-semibold tracking-[0.2em] uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                Release Notes
              </p>

              <span
                className="inline-flex items-center gap-1.5 text-[11px] font-medium"
                style={{ color: 'var(--text-secondary)' }}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    source === 'live' ? 'bg-emerald-400' : 'bg-amber-400'
                  }`}
                />
                {source === 'live' ? 'Live from GitHub' : 'Cached release data'}
              </span>

              <button
                type="button"
                onClick={() => loadReleases(true)}
                disabled={loading}
                aria-label="Refresh releases from GitHub"
                className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] px-2.5 py-1 text-[11px] font-medium transition hover:bg-white/[0.12] disabled:opacity-50"
                style={{ color: 'var(--text-primary)' }}
              >
                <RefreshCw className={`h-3 w-3 ${loading ? 'animate-spin' : ''}`} />
                <span>{loading ? 'Refreshing' : 'Refresh'}</span>
              </button>
            </div>

            <h1 className="mt-4 text-balance text-4xl font-bold tracking-[-0.035em] sm:text-5xl lg:text-[56px] lg:leading-[1.05]">
              <span className="block" style={{ color: 'var(--text-primary)' }}>
                What’s New.
              </span>
              <span className="block" style={{ color: 'var(--text-secondary)' }}>
                Every release, refined.
              </span>
            </h1>

            <p
              className="mt-4 max-w-xl text-base leading-relaxed sm:text-[17px]"
              style={{ color: 'var(--text-secondary)' }}
            >
              Follow every UI redesign, audio upgrade, stability fix, and APK build shipped for
              ViMusic.
            </p>
          </div>

          <Link
            to="/download"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold transition hover:opacity-85"
            style={{ color: primary }}
          >
            <span>Download latest APK</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </motion.header>

        {/* Sleek Filter Toolbar */}
        <motion.div
          initial={{ opacity: 0.96, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...SPRING, delay: 0.05 }}
          className={`${cardClass} mt-10 flex flex-col gap-3 rounded-[28px] p-3 sm:p-4`}
        >
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2"
              style={{ color: 'var(--text-muted)' }}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by feature, fix, or version..."
              aria-label="Filter changelog releases"
              className="tonal-surface w-full rounded-2xl py-2.5 pr-10 pl-11 text-sm transition outline-none placeholder:text-[var(--text-muted)] focus:bg-white/[0.08]"
              style={{ color: 'var(--text-primary)' }}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full transition hover:bg-white/10"
                style={{ color: 'var(--text-muted)' }}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Filter by version tag"
            className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <button
              type="button"
              onClick={() => setSelectedTag('all')}
              className="relative shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors"
              style={{
                color: selectedTag === 'all' ? '#ffffff' : 'var(--text-secondary)',
              }}
            >
              {selectedTag === 'all' && (
                <motion.span
                  layoutId="changelog-tag-pill"
                  transition={SPRING}
                  className="absolute inset-0 z-0 rounded-full"
                  style={{ backgroundColor: pillBg }}
                />
              )}
              <span className="relative z-10">All ({releases.length})</span>
            </button>

            {tags.map((tag) => {
              const active = selectedTag === tag
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(active ? 'all' : tag)}
                  className="relative shrink-0 rounded-full px-3.5 py-1.5 font-mono text-xs font-medium transition-colors"
                  style={{
                    color: active ? '#ffffff' : 'var(--text-secondary)',
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="changelog-tag-pill"
                      transition={SPRING}
                      className="absolute inset-0 z-0 rounded-full"
                      style={{ backgroundColor: pillBg }}
                    />
                  )}
                  <span className="relative z-10">{tag}</span>
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Spotlight Latest Release */}
        {latestRelease && (
          <motion.article
            initial={{ opacity: 0.96, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING, delay: 0.08 }}
            className={`${cardClass} relative mt-8 overflow-hidden rounded-[36px] p-6 sm:p-8 lg:p-10`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 left-1/3 h-56 w-[480px] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
              style={{
                background: `radial-gradient(ellipse, ${primary}, ${pillBg}, transparent 70%)`,
              }}
            />

            <div className="relative z-10 flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-start">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className="rounded-full px-3 py-1 font-mono text-xs font-bold text-white"
                    style={{
                      backgroundColor: pillBg,
                      boxShadow: `0 6px 20px -8px ${glow}`,
                    }}
                  >
                    {latestRelease.tag_name}
                  </span>
                  <span
                    className="text-[11px] font-semibold tracking-wide uppercase"
                    style={{ color: primary }}
                  >
                    Latest Release
                  </span>
                  {latestRelease.prerelease && (
                    <span className="text-[11px] font-medium text-amber-300">Pre-release</span>
                  )}
                  <time
                    dateTime={latestRelease.published_at}
                    className="text-xs"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {formatDate(latestRelease.published_at)}
                  </time>
                </div>

                <h2
                  className="mt-3 text-2xl font-bold tracking-[-0.025em] sm:text-3xl"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {latestRelease.name || `ViMusic ${latestRelease.tag_name}`}
                </h2>
              </div>

              <a
                href={latestRelease.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full bg-white/[0.07] px-3.5 py-2 text-xs font-medium transition hover:bg-white/[0.13]"
                style={{ color: 'var(--text-primary)' }}
              >
                <span>GitHub Release</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div
              className="relative z-10 mt-6 space-y-2.5 text-[15px] leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              {renderReleaseMarkdown(dedupeChangelogBody(latestRelease.body))}
            </div>

            {(latestRelease.assets || []).some((a) => /\.apk$/i.test(a.name)) && (
              <footer className="relative z-10 mt-7 flex flex-wrap items-center gap-2.5 border-t border-white/[0.08] pt-5">
                <span
                  className="mr-1 text-[11px] font-semibold tracking-[0.14em] uppercase"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Downloads
                </span>
                {(latestRelease.assets || [])
                  .filter((a) => /\.apk$/i.test(a.name))
                  .map((asset) => (
                    <a
                      key={asset.name}
                      href={asset.browser_download_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tonal-surface inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium transition hover:bg-white/[0.12]"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      <Download className="h-3.5 w-3.5" style={{ color: primary }} />
                      <span>{getAssetShortLabel(asset)}</span>
                      <span
                        className="font-mono text-[11px]"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {formatBytes(asset.size)}
                      </span>
                    </a>
                  ))}
              </footer>
            )}
          </motion.article>
        )}

        {/* Empty State */}
        {filteredReleases.length === 0 && (
          <motion.div
            initial={{ opacity: 0.96, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={SPRING}
            className={`${cardClass} mt-8 rounded-[32px] p-12 text-center`}
          >
            <p className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
              No releases match your filter.
            </p>
            <p className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
              Try another keyword or switch back to all versions.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setSelectedTag('all')
              }}
              className="mt-6 rounded-full px-5 py-2.5 text-xs font-semibold text-white transition hover:brightness-110"
              style={{ backgroundColor: pillBg }}
            >
              Clear filters
            </button>
          </motion.div>
        )}

        {/* Two-column Apple editorial grid for older / filtered releases */}
        {olderReleases.length > 0 && (
          <div className="mt-12 space-y-6 lg:mt-14 lg:space-y-8">
            {latestRelease && (
              <p
                className="text-[11px] font-semibold tracking-[0.2em] uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                Previous Releases
              </p>
            )}

            {olderReleases.map((release) => {
              const isExpanded = isFiltering || expandedTags.has(release.tag_name)
              const apkAssets = (release.assets || []).filter((a) => /\.apk$/i.test(a.name))
              const panelId = `release-notes-${release.tag_name}`

              return (
                <motion.article
                  key={release.id || release.tag_name}
                  initial={{ opacity: 0.96, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={SPRING}
                  className="grid grid-cols-1 gap-4 md:grid-cols-[190px_1fr] md:gap-10"
                >
                  {/* Sticky left meta column */}
                  <div className="flex flex-wrap items-center gap-3 md:sticky md:top-28 md:flex-col md:items-start md:gap-2 md:self-start md:pt-6">
                    <div className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{
                          backgroundColor:
                            release.tag_name === releases[0]?.tag_name
                              ? primary
                              : 'var(--text-muted)',
                        }}
                      />
                      <span
                        className="rounded-full bg-white/[0.08] px-3 py-1 font-mono text-xs font-semibold"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {release.tag_name}
                      </span>
                    </div>

                    <time
                      dateTime={release.published_at}
                      className="text-xs md:pl-4"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {formatDate(release.published_at)}
                    </time>

                    {release.prerelease && (
                      <span className="text-[11px] font-medium text-amber-300 md:pl-4">
                        Pre-release
                      </span>
                    )}
                  </div>

                  {/* Right Apple glass release card */}
                  <div className={`${cardClass} overflow-hidden rounded-[32px] p-5 sm:p-7`}>
                    <header className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div className="min-w-0">
                        <h2
                          className="text-lg font-bold tracking-[-0.02em] sm:text-xl"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {release.name || `ViMusic ${release.tag_name}`}
                        </h2>
                        {apkAssets.length > 0 && !isExpanded && (
                          <div className="mt-2.5 flex flex-wrap gap-2">
                            {apkAssets.map((asset) => (
                              <a
                                key={asset.name}
                                href={asset.browser_download_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="tonal-surface inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium transition hover:bg-white/[0.12]"
                                style={{ color: 'var(--text-primary)' }}
                              >
                                <Download className="h-3 w-3" style={{ color: primary }} />
                                <span>{getAssetShortLabel(asset)}</span>
                                <span
                                  className="font-mono text-[10px]"
                                  style={{ color: 'var(--text-muted)' }}
                                >
                                  {formatBytes(asset.size)}
                                </span>
                              </a>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="flex shrink-0 items-center gap-2 self-start">
                        {!isFiltering && (
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            aria-controls={panelId}
                            onClick={() => toggleExpanded(release.tag_name)}
                            className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.07] px-3.5 py-1.5 text-xs font-medium transition hover:bg-white/[0.13]"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            <span>{isExpanded ? 'Collapse' : 'Read notes'}</span>
                            <motion.span
                              animate={{ rotate: isExpanded ? 180 : 0 }}
                              transition={SPRING}
                              className="inline-flex"
                            >
                              <ChevronDown className="h-3.5 w-3.5" />
                            </motion.span>
                          </button>
                        )}

                        <a
                          href={release.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${release.tag_name} on GitHub`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.06] transition hover:bg-white/[0.12]"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </header>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          id={panelId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div
                            className="mt-5 space-y-2.5 border-t border-white/[0.08] pt-5 text-sm leading-relaxed"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            {renderReleaseMarkdown(dedupeChangelogBody(release.body))}
                          </div>

                          {apkAssets.length > 0 && (
                            <footer className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-4">
                              <span
                                className="mr-1 text-[11px] font-semibold tracking-[0.14em] uppercase"
                                style={{ color: 'var(--text-muted)' }}
                              >
                                Assets
                              </span>
                              {apkAssets.map((asset) => (
                                <a
                                  key={asset.name}
                                  href={asset.browser_download_url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="tonal-surface inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium transition hover:bg-white/[0.12]"
                                  style={{ color: 'var(--text-primary)' }}
                                >
                                  <Download className="h-3 w-3" style={{ color: primary }} />
                                  <span>{getAssetShortLabel(asset)}</span>
                                  <span
                                    className="font-mono text-[10px]"
                                    style={{ color: 'var(--text-muted)' }}
                                  >
                                    {formatBytes(asset.size)}
                                  </span>
                                </a>
                              ))}
                            </footer>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.article>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default ChangelogPage
