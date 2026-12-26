import { create } from 'zustand'
import { DEMO_TRACKS } from '../data/demoTracks'

function syncSurfaceAttribute(surface) {
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.surface = surface
  }
}

function syncThemeAttribute(accent) {
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.theme = (accent?.name || 'crimson').toLowerCase()
  }
}

syncSurfaceAttribute('dark')
syncThemeAttribute(DEMO_TRACKS[0].accent)

export const useThemeStore = create((set) => ({
  surface: 'dark',
  glassMode: 'glass',
  accent: DEMO_TRACKS[0].accent,
  activeCover: DEMO_TRACKS[0].coverImage,

  setSurface: (surface) => {
    const next = surface === 'amoled' ? 'amoled' : 'dark'
    syncSurfaceAttribute(next)
    set({ surface: next })
  },

  toggleSurface: () =>
    set((state) => {
      const next = state.surface === 'dark' ? 'amoled' : 'dark'
      syncSurfaceAttribute(next)
      return { surface: next }
    }),

  setGlassMode: (glassMode) => {
    const next = glassMode === 'solid' ? 'solid' : 'glass'
    set({ glassMode: next })
  },

  toggleGlassMode: () =>
    set((state) => ({
      glassMode: state.glassMode === 'glass' ? 'solid' : 'glass',
    })),

  setAccent: (accent) => {
    if (!accent || typeof accent !== 'object') return
    syncThemeAttribute(accent)
    set({ accent })
  },

  setActiveCover: (activeCover) => {
    if (!activeCover || typeof activeCover !== 'string') return
    set({ activeCover })
  },

  setTrackTheme: (track) => {
    if (!track || typeof track !== 'object') return
    set((state) => {
      const nextAccent =
        track.accent && typeof track.accent === 'object' ? track.accent : state.accent
      syncThemeAttribute(nextAccent)
      return {
        accent: nextAccent,
        activeCover:
          track.coverImage && typeof track.coverImage === 'string'
            ? track.coverImage
            : state.activeCover,
      }
    })
  },
}))
