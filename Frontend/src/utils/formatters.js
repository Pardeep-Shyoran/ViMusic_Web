export function formatBytes(bytes) {
  const value = Number(bytes)
  if (!Number.isFinite(value) || value <= 0) return '0 B'
  const units = ['B', 'KB', 'MB', 'GB']
  const exponent = Math.min(Math.floor(Math.log(value) / Math.log(1024)), units.length - 1)
  const scaled = value / 1024 ** exponent
  return `${scaled.toFixed(exponent === 0 ? 0 : 1)} ${units[exponent]}`
}

export function formatDate(iso) {
  if (!iso) return 'Unknown date'
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return 'Unknown date'
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date)
}

export function formatDuration(seconds) {
  const total = Number(seconds)
  if (!Number.isFinite(total) || total < 0) return '0:00'
  const rounded = Math.floor(total)
  const mins = Math.floor(rounded / 60)
  const secs = rounded % 60
  return `${mins}:${String(secs).padStart(2, '0')}`
}

export function truncateHash(digest) {
  if (!digest || typeof digest !== 'string') return ''
  const raw = digest.startsWith('sha256:') ? digest.slice(7) : digest
  if (raw.length <= 16) return raw
  return `${raw.slice(0, 8)}…${raw.slice(-8)}`
}

export function formatDownloadCount(count) {
  if (count === null || count === undefined || count === '') return '—'
  const value = Number(count)
  if (!Number.isFinite(value) || value < 0) return '—'
  const rounded = Math.floor(value)
  if (rounded === 1) return '1 download'
  return `${rounded.toLocaleString('en-US')} downloads`
}
