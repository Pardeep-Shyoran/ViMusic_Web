import { Layers, Moon, Sparkles, Square } from 'lucide-react'
import { useThemeStore } from '../../store/useThemeStore'

export function ThemeControls({ className = '', compact = false }) {
  const surface = useThemeStore((s) => s.surface)
  const glassMode = useThemeStore((s) => s.glassMode)
  const toggleSurface = useThemeStore((s) => s.toggleSurface)
  const toggleGlassMode = useThemeStore((s) => s.toggleGlassMode)
  const accent = useThemeStore((s) => s.accent)

  const isAmoled = surface === 'amoled'
  const isGlass = glassMode === 'glass'
  const padClass = compact ? 'px-2.5 py-1.5 text-[11px]' : 'px-3 py-1.5 text-xs'

  return (
    <div className={`inline-flex flex-wrap items-center gap-2 ${className}`}>
      <button
        type="button"
        onClick={toggleSurface}
        aria-pressed={isAmoled}
        aria-label={`Switch surface mode (currently ${isAmoled ? 'AMOLED' : 'Dark'})`}
        className={`glass-pill inline-flex cursor-pointer items-center gap-1.5 rounded-full border font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${padClass} ${
          isAmoled
            ? 'border-white/25 bg-white/[0.14] text-white'
            : 'border-white/10 bg-white/[0.06] text-white/75 hover:border-white/20 hover:bg-white/[0.10] hover:text-white'
        }`}
      >
        {isAmoled ? (
          <Sparkles className="h-3.5 w-3.5" style={{ color: accent?.primary || '#e09a97' }} />
        ) : (
          <Moon className="h-3.5 w-3.5 text-white/75" />
        )}
        <span>{isAmoled ? 'AMOLED' : 'Dark'}</span>
      </button>

      <button
        type="button"
        onClick={toggleGlassMode}
        aria-pressed={isGlass}
        aria-label={`Switch panel style (currently ${isGlass ? 'Glass' : 'Solid'})`}
        className={`glass-pill inline-flex cursor-pointer items-center gap-1.5 rounded-full border font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${padClass} ${
          isGlass
            ? 'border-white/25 bg-white/[0.14] text-white'
            : 'border-white/10 bg-white/[0.06] text-white/75 hover:border-white/20 hover:bg-white/[0.10] hover:text-white'
        }`}
      >
        {isGlass ? (
          <Layers className="h-3.5 w-3.5" style={{ color: accent?.primary || '#e09a97' }} />
        ) : (
          <Square className="h-3.5 w-3.5 text-white/75" />
        )}
        <span>{isGlass ? 'Glass' : 'Solid'}</span>
      </button>
    </div>
  )
}

export default ThemeControls
