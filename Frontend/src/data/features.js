export const SPOTLIGHT_FEATURES = [
  {
    id: 'liquid-glass',
    previewKey: 'nav-rail',
    eyebrow: 'Navigation',
    headline: 'One fluid rail. Every corner.',
    title: 'Elastic Side Rail & Liquid Glass',
    summary:
      'One stretching pill rail with real Android 12+ backdrop blur across floating sheets and menus.',
    description:
      'One stretching pill rail with live Android 12+ backdrop blur behind floating sheets and menus.',
    meta: 'v0.6.1',
    details: {
      lead: 'A single shared pill stretches smoothly across every navigation tab with drag-scrubbing and haptics—layered over real RenderEffect backdrop blur on modern Android devices.',
      highlights: [
        'Real RenderEffect backdrop blur behind the mini-player pill, queue sheet, menus, lyrics panels, and dialogs on Android 12+.',
        'Readable high-opacity tinted fallbacks on Android 7–11 or whenever system cross-window blur is disabled.',
        'Instant Glass or Solid surface toggle in Appearance settings with zero app restart needed.',
        'Shared elastic side rail across all Scaffold screens with landscape-safe scrolling and haptic feedback.',
      ],
      specs: [
        { label: 'Blur Engine', value: 'RenderEffect (API 31+)' },
        { label: 'Fallback', value: 'High-opacity (API 24–30)' },
        { label: 'Surface Modes', value: 'Glass · Solid' },
        { label: 'Rail Gestures', value: 'Tap · Drag-scrub' },
      ],
    },
  },
  {
    id: 'modern-player',
    previewKey: 'wavy-seekbar',
    eyebrow: 'Player',
    headline: 'Controls that move with the music.',
    title: 'Wavy Seekbar & Morphing Controls',
    summary:
      'Asymmetric Play/Pause pill with spring corner morph, traveling sine wave, and tactile artwork gestures.',
    description:
      'Wide Play/Pause pill with spring corner morph, thick traveling wave, and swipe-to-skip artwork.',
    meta: 'Modern UI',
    details: {
      lead: 'Rebuilt around spring-driven motion that mirrors playback state—flattening calmly when paused and gliding smoothly as you scrub, tap, or swipe.',
      highlights: [
        'Wide accent Play/Pause button morphs smoothly between 16dp while playing and 32dp when paused.',
        'Configurable Wavy seekbar quality from Poor to Subpixel, plus a clean Static bar option.',
        'Swipe artwork left or right to skip, tap for synced lyrics, or double-tap to like with a spring heart burst.',
        'Pull-down-to-close menus with rubber-band resistance and tap-to-toggle elapsed or remaining time.',
      ],
      specs: [
        { label: 'Seekbar Style', value: 'Wavy / Static' },
        { label: 'Play Morph', value: '16dp ↔ 32dp spring' },
        { label: 'Artwork', value: 'Swipe · Tap · Double-tap' },
        { label: 'Player Layout', value: 'Modern / Classic' },
      ],
    },
  },
  {
    id: 'synced-lyrics',
    previewKey: 'synced-lyrics',
    eyebrow: 'Lyrics',
    headline: 'Lyrics that glow in time.',
    title: 'Synchronized Lyrics',
    summary:
      'Timed lyrics from LRCLIB, KuGou, and YouTube Music with tap-to-seek and per-track timing offsets.',
    description:
      'LRCLIB, KuGou, and YouTube Music lyrics with tap-to-seek and per-track timing offsets.',
    meta: 'LRCLIB + KuGou',
    details: {
      lead: 'Follow every verse inline over blurred artwork or expand into a distraction-free full-screen reader with saved typography and precision timing control.',
      highlights: [
        'Fetches synchronized lyrics from LRCLIB and KuGou alongside YouTube Music fallback.',
        'Tap any timed lyric line to seek immediately, with active-line auto-centering and keep-screen-on.',
        'Per-track timing offset calibration persisted locally inside the Room v25 database schema.',
        'Built-in copy, share, manual editing, and online refetch actions directly from the reader.',
      ],
      specs: [
        { label: 'Providers', value: 'LRCLIB · KuGou · YTM' },
        { label: 'Font Size', value: '12sp–28sp persisted' },
        { label: 'Timing Sync', value: 'Per-track offsetMs' },
        { label: 'Views', value: 'Inline + Full-screen' },
      ],
    },
  },
  {
    id: 'audio-controls',
    previewKey: 'eq-speed',
    eyebrow: 'Audio',
    headline: 'Tuned to your ears.',
    title: 'Equalizer & Speed',
    summary:
      'Built-in 5-band equalizer with presets, independent speed and pitch, and up to 200% volume boost.',
    description:
      'Interactive 5-band EQ presets, independent speed (0.25x–2.50x), pitch shift, and 200% boost.',
    meta: 'Pro Audio',
    details: {
      lead: 'Shape every listening session right inside the player—from subtle warmth and bass boost to fine-grained speed, pitch, and sleep timer controls.',
      highlights: [
        'In-app 5-band equalizer with presets, bass boost, live drag updates, and OEM conflict detection.',
        'Independent playback speed presets and fine steppers, plus optional link-pitch-to-speed.',
        'Volume boost up to 200% via LoudnessEnhancer with a clipping warning above 150%.',
        'Combines safely with loudness normalization and guards System Equalizer launches.',
      ],
      specs: [
        { label: 'Playback Speed', value: '0.25x–2.50x' },
        { label: 'Pitch Shift', value: '0.50x–2.00x' },
        { label: 'Volume Boost', value: '0%–200% (0–2000 mB)' },
        { label: 'Safety', value: 'Norm + clip warn >150%' },
      ],
    },
  },
  {
    id: 'offline-downloads',
    previewKey: 'offline-downloads',
    eyebrow: 'Offline',
    headline: 'Take the whole queue offline.',
    title: 'Offline & Cached',
    summary:
      'Download tracks at your chosen quality with automatic chunk caching and optional HTTP/3 transport.',
    description:
      'Save tracks for offline playback alongside chunk caching, OkHttp/Brotli, and optional HTTP/3.',
    meta: 'OkHttp · HTTP/3',
    details: {
      lead: 'Powered by NewPipeExtractor with PoToken support—stream cleanly on any connection and keep your library playable wherever signal drops.',
      highlights: [
        'Download tracks at selectable audio quality with foreground sync via OfflineDownloadService.',
        'Automatic chunk caching for instant replays and browsable offline collections on Android Auto.',
        'Mobile-data download toggle defaults off to prevent unexpected cellular usage.',
        'Choose between the compact Standard APK (OkHttp + Brotli) or experimental HTTP/3 build.',
      ],
      specs: [
        { label: 'Extractor', value: 'NewPipeExtractor + PoToken' },
        { label: 'Standard APK', value: 'OkHttp + Brotli (~4.5 MB)' },
        { label: 'HTTP/3 APK', value: 'kathttp3 (~17.7 MB)' },
        { label: 'Transport', value: 'HTTPS enforced' },
      ],
    },
  },
]

export const SECONDARY_FEATURES = [
  {
    id: 'lockscreen-player',
    iconName: 'Smartphone',
    title: 'Lockscreen Player',
    description: 'Full-screen controls with swipe-up unlock and in-place queue.',
    meta: 'Android 8+',
  },
  {
    id: 'pip',
    iconName: 'PictureInPicture2',
    title: 'Picture-in-Picture',
    description: 'Compact 1:1 floating mini-player with live lyric line and auto-enter.',
    meta: '1:1 Float',
  },
  {
    id: 'queue-radio',
    iconName: 'ListMusic',
    title: 'Persistent Queue',
    description: 'Exact track, timestamp, and order restored with endless Auto-Radio.',
    meta: 'Auto-Radio',
  },
  {
    id: 'listening-stats',
    iconName: 'BarChart3',
    title: 'Listening Stats',
    description: 'Local play history, top artists, and warm bronze-toned insights.',
    meta: 'Local History',
  },
  {
    id: 'android-auto',
    iconName: 'Car',
    title: 'Android Auto & Widget',
    description: 'Media3 car browsing plus Now Playing home widget with artwork sync.',
    meta: 'Media3',
  },
  {
    id: 'backup-updater',
    iconName: 'ShieldCheck',
    title: 'Backups & Updater',
    description: 'Validated JSON/SQLite restore, M3U export, and in-app release checks.',
    meta: 'M3U · JSON',
  },
]

export const APP_SCREENSHOTS = [
  {
    id: 'shot-1',
    index: 1,
    src: '/screenshots/1.webp',
    title: 'Modern Player',
    caption: 'Warm Monet artwork backdrop, wide Play/Pause pill, and wavy seekbar.',
  },
  {
    id: 'shot-2',
    index: 2,
    src: '/screenshots/2.webp',
    title: 'Quick Picks & Side Rail',
    caption: 'Home feed with the elastic vertical pill navigation rail and related picks.',
  },
  {
    id: 'shot-3',
    index: 3,
    src: '/screenshots/3.webp',
    title: 'Search Albums',
    caption: 'Fast album discovery across YouTube Music with crisp artwork grids.',
  },
  {
    id: 'shot-4',
    index: 4,
    src: '/screenshots/4.webp',
    title: 'Search Songs',
    caption: 'Instant song search with direct queue, radio, and download actions.',
  },
  {
    id: 'shot-5',
    index: 5,
    src: '/screenshots/5.webp',
    title: 'Artist Page',
    caption: 'Artist profiles featuring top tracks, albums, singles, and related acts.',
  },
  {
    id: 'shot-6',
    index: 6,
    src: '/screenshots/6.webp',
    title: 'Album View',
    caption: 'Full album tracklists with shuffle, queue, and offline download controls.',
  },
  {
    id: 'shot-7',
    index: 7,
    src: '/screenshots/7.webp',
    title: 'Listening Stats',
    caption: 'Warm bronze-toned local listening history and top-played insights.',
  },
  {
    id: 'shot-8',
    index: 8,
    src: '/screenshots/8.webp',
    title: 'Trending Charts',
    caption: 'Regional charts and popular releases with elastic timeframe pills.',
  },
  {
    id: 'shot-9',
    index: 9,
    src: '/screenshots/9.webp',
    title: 'Downloads',
    caption: 'Manage saved offline tracks with quality info and quick playback.',
  },
]

export const CLASSIC_SCREENSHOTS = APP_SCREENSHOTS
