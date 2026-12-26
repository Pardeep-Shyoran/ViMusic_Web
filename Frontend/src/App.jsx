import { Suspense, lazy, useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useReleaseStore } from './store/useReleaseStore'
import { SiteLayout } from './components/layout/SiteLayout'
import { HomePage } from './pages/HomePage'

const DownloadPage = lazy(() => import('./pages/DownloadPage'))
const ChangelogPage = lazy(() => import('./pages/ChangelogPage'))

function RouteFallback() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="flex min-h-[60vh] items-center justify-center bg-[var(--surface-bg)] px-4 pt-28"
    >
      <div className="flex flex-col items-center gap-3">
        <span className="h-6 w-6 animate-spin rounded-full border-2 border-white/15 border-t-white/80" />
        <span className="text-xs font-medium tracking-wide text-[#c4b5b2]/80">Loading…</span>
      </div>
    </div>
  )
}

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) return
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, hash])

  return null
}

function ReleaseBootstrap() {
  const loadReleases = useReleaseStore((s) => s.loadReleases)

  useEffect(() => {
    loadReleases()
  }, [loadReleases])

  return null
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ReleaseBootstrap />
        <ScrollToTop />
        <SiteLayout>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/download" element={<DownloadPage />} />
              <Route path="/changelog" element={<ChangelogPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </SiteLayout>
      </BrowserRouter>
    </MotionConfig>
  )
}
