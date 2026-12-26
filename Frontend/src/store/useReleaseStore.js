import { create } from 'zustand'
import { RELEASES_FALLBACK, REPO_META_FALLBACK } from '../data/releasesFallback'
import { fetchReleases, fetchRepoMeta } from '../services/github'

function computeTotalDownloads(releases) {
  if (!Array.isArray(releases)) return 0
  return releases.reduce((releaseSum, release) => {
    const assets = Array.isArray(release.assets) ? release.assets : []
    const assetSum = assets.reduce((sum, asset) => sum + (Number(asset.download_count) || 0), 0)
    return releaseSum + assetSum
  }, 0)
}

export const useReleaseStore = create((set, get) => ({
  releases: RELEASES_FALLBACK,
  latestRelease: RELEASES_FALLBACK[0] ?? null,
  repoMeta: REPO_META_FALLBACK,
  totalDownloads: computeTotalDownloads(RELEASES_FALLBACK),
  loading: false,
  source: 'fallback',
  lastUpdated: null,

  loadReleases: async (force = false) => {
    if (get().loading) return
    set({ loading: true })

    try {
      const [releasesResult, metaResult] = await Promise.all([
        fetchReleases({ force }),
        fetchRepoMeta({ force }),
      ])

      const releases =
        Array.isArray(releasesResult.data) && releasesResult.data.length > 0
          ? releasesResult.data
          : RELEASES_FALLBACK

      set({
        releases,
        latestRelease: releases[0] ?? null,
        repoMeta: metaResult.data ?? REPO_META_FALLBACK,
        totalDownloads: computeTotalDownloads(releases),
        source:
          releasesResult.source === 'live' && metaResult.source === 'live' ? 'live' : 'fallback',
        lastUpdated: Math.max(releasesResult.timestamp || 0, metaResult.timestamp || 0) || null,
        loading: false,
      })
    } catch {
      set({
        loading: false,
        source: 'fallback',
      })
    }
  },
}))
