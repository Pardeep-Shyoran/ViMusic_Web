import { useThemeStore } from '../../store/useThemeStore'

export function GlassCard({
  as: Component = 'div',
  hover = false,
  className = '',
  children,
  ...props
}) {
  const glassMode = useThemeStore((s) => s.glassMode)
  const surface = useThemeStore((s) => s.surface)

  const isGlass = glassMode === 'glass'
  const isAmoled = surface === 'amoled'

  const surfaceClasses = isGlass
    ? [
        'glass-panel',
        isAmoled ? 'bg-white/[0.045] border-white/[0.11]' : 'bg-white/[0.06] border-white/[0.10]',
        'backdrop-blur-2xl border shadow-[0_8px_32px_rgba(0,0,0,0.32),inset_0_1px_0_rgba(255,255,255,0.12)]',
      ].join(' ')
    : [
        'solid-panel',
        isAmoled ? 'bg-[#09090d] border-white/[0.12]' : 'bg-[#12121a] border-white/[0.09]',
        'border shadow-[0_8px_28px_rgba(0,0,0,0.36)]',
      ].join(' ')

  const hoverClasses = hover
    ? 'transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-white/[0.20] hover:shadow-[0_14px_40px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.18)]'
    : 'transition-colors duration-300'

  return (
    <Component className={`rounded-3xl ${surfaceClasses} ${hoverClasses} ${className}`} {...props}>
      {children}
    </Component>
  )
}

export default GlassCard
