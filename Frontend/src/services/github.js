import { RELEASES_FALLBACK, REPO_META_FALLBACK } from '../data/releasesFallback'

const REPO_API_BASE = 'https://api.github.com/repos/Pardeep-Shyoran/ViMusic'
const RELEASES_CACHE_KEY = 'vimusic_github_releases_v1'
const REPO_META_CACHE_KEY = 'vimusic_github_repo_meta_v1'
const CACHE_TTL_MS = 15 * 60 * 1000
const REQUEST_TIMEOUT_MS = 6000

export function classifyAsset(name = '') {
  const lower = String(name).toLowerCase()
  if (!lower.endsWith('.apk')) return 'other'
  if (lower.includes('http3')) return 'http3'
  if (lower.includes('standard')) return 'standard'
  return 'legacy'
}

function normalizeRelease(raw) {
  const assets = Array.isArray(raw.assets)
    ? raw.assets.map((asset) => ({
        name: asset.name ?? '',
        size: Number(asset.size) || 0,
        download_count: Number(asset.download_count) || 0,
        browser_download_url: asset.browser_download_url ?? '',
        digest: asset.digest ?? null,
        kind: classifyAsset(asset.name),
      }))
    : []

  return {
    id: raw.id,
    tag_name: raw.tag_name ?? '',
    name: raw.name || raw.tag_name || 'Untitled Release',
    published_at: raw.published_at ?? raw.created_at ?? '',
    html_url: raw.html_url ?? `${REPO_META_FALLBACK.html_url}/releases`,
    body: typeof raw.body === 'string' ? raw.body : '',
    prerelease: Boolean(raw.prerelease),
    assets,
  }
}

function normalizeRepoMeta(raw) {
  return {
    name: raw.name ?? REPO_META_FALLBACK.name,
    full_name: raw.full_name ?? REPO_META_FALLBACK.full_name,
    description: raw.description ?? REPO_META_FALLBACK.description,
    html_url: raw.html_url ?? REPO_META_FALLBACK.html_url,
    stargazers_count: Number(raw.stargazers_count) || 0,
    forks_count: Number(raw.forks_count) || 0,
    watchers_count: Number(raw.watchers_count) || 0,
    open_issues_count: Number(raw.open_issues_count) || 0,
    language: raw.language ?? REPO_META_FALLBACK.language,
    default_branch: raw.default_branch ?? REPO_META_FALLBACK.default_branch,
    license: raw.license ?? REPO_META_FALLBACK.license,
    pushed_at: raw.pushed_at ?? REPO_META_FALLBACK.pushed_at,
    updated_at: raw.updated_at ?? REPO_META_FALLBACK.updated_at,
    owner: raw.owner
      ? {
          login: raw.owner.login,
          html_url: raw.owner.html_url,
          avatar_url: raw.owner.avatar_url,
        }
      : REPO_META_FALLBACK.owner,
    parent: raw.parent
      ? {
          full_name: raw.parent.full_name,
          html_url: raw.parent.html_url,
          stargazers_count: Number(raw.parent.stargazers_count) || 0,
          forks_count: Number(raw.parent.forks_count) || 0,
          archived: Boolean(raw.parent.archived),
        }
      : REPO_META_FALLBACK.parent,
  }
}

function readCache(key) {
  if (typeof window === 'undefined' || !window.sessionStorage) return null
  try {
    const raw = window.sessionStorage.getItem(key)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed.timestamp !== 'number' || !('data' in parsed)) {
      return null
    }
    if (Date.now() - parsed.timestamp > CACHE_TTL_MS) {
      return null
    }
    return parsed
  } catch {
    return null
  }
}

function writeCache(key, data) {
  if (typeof window === 'undefined' || !window.sessionStorage) return
  try {
    window.sessionStorage.setItem(
      key,
      JSON.stringify({
        timestamp: Date.now(),
        data,
      })
    )
  } catch {
    // Ignore storage quota or privacy mode errors
  }
}

async function fetchJsonWithTimeout(url) {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        Accept: 'application/vnd.github+json',
      },
    })
    if (!response.ok) {
      throw new Error(`GitHub API responded with status ${response.status}`)
    }
    return await response.json()
  } finally {
    clearTimeout(timeoutId)
  }
}

export async function fetchReleases({ force = false } = {}) {
  if (!force) {
    const cached = readCache(RELEASES_CACHE_KEY)
    if (cached && Array.isArray(cached.data) && cached.data.length > 0) {
      return {
        data: cached.data,
        source: 'live',
        timestamp: cached.timestamp,
      }
    }
  }

  try {
    const payload = await fetchJsonWithTimeout(`${REPO_API_BASE}/releases?per_page=30`)
    if (!Array.isArray(payload) || payload.length === 0) {
      throw new Error('GitHub releases response was empty')
    }
    const normalized = payload.filter((item) => !item.draft).map(normalizeRelease)
    if (normalized.length === 0) {
      throw new Error('No published releases found')
    }
    const timestamp = Date.now()
    writeCache(RELEASES_CACHE_KEY, normalized)
    return {
      data: normalized,
      source: 'live',
      timestamp,
    }
  } catch {
    return {
      data: RELEASES_FALLBACK,
      source: 'fallback',
      timestamp: Date.now(),
    }
  }
}

export async function fetchRepoMeta({ force = false } = {}) {
  if (!force) {
    const cached = readCache(REPO_META_CACHE_KEY)
    if (cached && cached.data && typeof cached.data === 'object') {
      return {
        data: cached.data,
        source: 'live',
        timestamp: cached.timestamp,
      }
    }
  }

  try {
    const payload = await fetchJsonWithTimeout(REPO_API_BASE)
    if (!payload || typeof payload !== 'object') {
      throw new Error('GitHub repo response was invalid')
    }
    const normalized = normalizeRepoMeta(payload)
    const timestamp = Date.now()
    writeCache(REPO_META_CACHE_KEY, normalized)
    return {
      data: normalized,
      source: 'live',
      timestamp,
    }
  } catch {
    return {
      data: REPO_META_FALLBACK,
      source: 'fallback',
      timestamp: Date.now(),
    }
  }
}
