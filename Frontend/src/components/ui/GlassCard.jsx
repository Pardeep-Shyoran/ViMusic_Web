import { useThemeStore } from '../../store/useThemeStore'

export function GlassCard({
  as: Component = 'div',
  hover = false,
  className = '',
  children,
  ...props
}) {
  const glassMode = useThemeStore((s) => s.glassMode)

  const surfaceClasses =
    glassMode === 'glass'
      ? 'glass-panel border-[var(--glass-border)]'
      : 'solid-panel bg-[var(--solid-bg)] border-[var(--solid-border)]'

  const hoverClasses = hover
    ? 'transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-white/[0.14] hover:shadow-[0_18px_48px_rgba(0,0,0,0.34),inset_0_1px_0_rgba(255,248,244,0.14)]'
    : 'transition-colors duration-300'

  return (
    <Component
      className={`rounded-[32px] ${surfaceClasses} ${hoverClasses} ${className}`}
      {...props}
    >
      {children}
    </Component>
  )
}

export default GlassCard
