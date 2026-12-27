import { AnimatePresence, motion } from 'framer-motion'
import { Outlet } from 'react-router-dom'
import { useThemeStore } from '../../store/useThemeStore'
import { Navbar } from './Navbar'
import { Footer } from './Footer'

export function SiteLayout({ children }) {
  const surface = useThemeStore((s) => s.surface)
  const accent = useThemeStore((s) => s.accent)
  const activeCover = useThemeStore((s) => s.activeCover)

  const isAmoled = surface === 'amoled'
  const baseBg = isAmoled ? '#000000' : accent?.surface || '#160f0f'
  const pillBg = accent?.pillBg || '#8e4848'
  const glowColor = accent?.glow || 'rgba(142, 72, 72, 0.45)'

  return (
    <div
      className="relative flex min-h-screen flex-col overflow-x-clip text-[#f6f1ef] transition-colors duration-700 ease-out"
      style={{ backgroundColor: baseBg }}
    >
      {/* Accessible Skip-to-Content Link for Keyboard & Agent Navigation */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:border focus:border-white/25 focus:bg-[var(--surface-elevated)] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[var(--text-primary)] focus:shadow-lg focus:outline-none"
      >
        Skip to main content
      </a>

      {/* Fixed blurred cover-art refraction backdrop */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transform-gpu overflow-hidden"
        aria-hidden="true"
      >
        <AnimatePresence mode="sync">
          {activeCover && (
            <motion.img
              key={activeCover}
              src={activeCover}
              alt=""
              initial={{ opacity: 0 }}
              animate={{ opacity: isAmoled ? 0.3 : 0.56 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              decoding="async"
              className="absolute inset-0 h-full w-full scale-125 object-cover will-change-[opacity]"
              style={{
                filter: 'blur(96px) saturate(155%)',
                transform: 'translateZ(0) scale(1.25)',
              }}
              draggable={false}
            />
          )}
        </AnimatePresence>

        {/* Warm Monet radial mesh wash */}
        <div
          className="absolute -top-48 left-1/2 h-[680px] w-[1120px] -translate-x-1/2 rounded-full blur-[140px] transition-all duration-1000 ease-out"
          style={{
            background: `radial-gradient(ellipse at center, ${glowColor} 0%, transparent 70%)`,
            opacity: isAmoled ? 0.34 : 0.72,
          }}
        />
        <div
          className="absolute top-[42%] -right-44 h-[560px] w-[560px] rounded-full blur-[150px] transition-all duration-1000 ease-out"
          style={{
            background: `radial-gradient(circle, ${pillBg}55 0%, transparent 72%)`,
            opacity: isAmoled ? 0.22 : 0.48,
          }}
        />
        <div
          className="absolute bottom-[-140px] -left-32 h-[500px] w-[500px] rounded-full blur-[145px] transition-all duration-1000 ease-out"
          style={{
            background: `radial-gradient(circle, ${glowColor} 0%, transparent 74%)`,
            opacity: isAmoled ? 0.24 : 0.52,
          }}
        />

        {/* Deep espresso / AMOLED atmospheric vignette for crisp text readability */}
        <div
          className="absolute inset-0 transition-colors duration-700"
          style={{
            background: isAmoled
              ? 'linear-gradient(180deg, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.78) 50%, rgba(0,0,0,0.94) 100%)'
              : `linear-gradient(180deg, ${baseBg}99 0%, ${baseBg}ba 48%, ${baseBg}e6 100%)`,
          }}
        />

        {/* Subtle organic film grain */}
        <div className="grain-overlay absolute inset-0" />
      </div>

      <Navbar />

      <main id="main-content" tabIndex={-1} className="relative z-10 flex-1 focus:outline-none">
        {children ?? <Outlet />}
      </main>

      <Footer />
    </div>
  )
}

export default SiteLayout
