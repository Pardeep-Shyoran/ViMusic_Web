export const REPO_META_FALLBACK = {
  name: 'ViMusic',
  full_name: 'Pardeep-Shyoran/ViMusic',
  description: 'An Android application for streaming music from YouTube Music',
  html_url: 'https://github.com/Pardeep-Shyoran/ViMusic',
  stargazers_count: 1,
  forks_count: 0,
  watchers_count: 1,
  open_issues_count: 0,
  language: 'Kotlin',
  default_branch: 'master',
  license: {
    key: 'gpl-3.0',
    name: 'GNU General Public License v3.0',
    spdx_id: 'GPL-3.0',
  },
  pushed_at: '2026-12-25T15:30:16Z',
  updated_at: '2026-12-17T10:06:47Z',
  owner: {
    login: 'Pardeep-Shyoran',
    html_url: 'https://github.com/Pardeep-Shyoran',
    avatar_url: 'https://avatars.githubusercontent.com/u/143327162?v=4',
  },
  parent: {
    full_name: 'vfsfitvnm/ViMusic',
    html_url: 'https://github.com/vfsfitvnm/ViMusic',
    stargazers_count: 9462,
    forks_count: 1368,
    archived: true,
  },
}

export const RELEASES_FALLBACK = [
  {
    id: 497456734,
    tag_name: 'v0.6.1',
    name: 'v0.6.1',
    published_at: '2026-12-25T15:31:39Z',
    html_url: 'https://github.com/Pardeep-Shyoran/ViMusic/releases/tag/v0.6.1',
    prerelease: false,
    body: `## What's New in v0.6.1

### UI & Animations
- **Live Glass Backdrop Blur**: Added real \`RenderEffect\` backdrop blur on Android 12+ behind major floating overlays (mini-player pill, Queue sheet & pills, menus, lyrics panels, lockscreen bar/sheet, and dialogs) with readable high-opacity fallbacks on Android 7–11 and when system cross-window blur is disabled.
- **Fluid Pill Animations**: Replaced vertical-only pop-in sheet transitions with continuous pill-to-sheet morphing (\`BottomSheet\`, \`Player\`, \`Queue\`) using shared \`PillMotion\` springs, plus spring corner morphing on the Play/Pause button and elastic sliding pill selectors on **Trending Charts** and **Listening Stats**.
- **Elastic Side Navigation Rail**: Replaced per-tab fading pills with a single shared stretching pill across both Glass and Solid modes on all \`Scaffold\` screens, with vertical drag/scrub switching and haptic feedback (scroll-safe in landscape).
- **Pull-Down-to-Close Menus**: Added pull-down dismissal to \`BottomSheetMenu\` / \`Menu\` (including **Song Info** and **Download** inside the player) with a pill drag handle, proportional scrim fade, upward rubber-band resistance, and smooth nested-scroll handoff.

### Playback, Lockscreen & Queue Persistence
- **Lockscreen Special Player Fix**: Restored reliable launching on Android 10–16 via a dual path (optional \`SYSTEM_ALERT_WINDOW\` prompt in \`Settings → Appearance\` + silent \`USE_FULL_SCREEN_INTENT\` notification fallback), \`ACTION_SCREEN_ON\` retry when a screen-off launch is missed, and proper notification cleanup on resume.
- **Reliable Last-Song & Queue Persistence**: Enabled persistent queue by default with ordered (\`ORDER BY id\`) atomic \`@Transaction\` writes, a 500-item centered snapshot cap, paused-state restore at the exact playback position, and sync-safe saves on task removal and teardown without wiping the database on restore.

### Stability, Security & Hygiene
- Fixed an idle redraw loop and Light-theme fallback flash in \`GlassBackdrop\`, plus resolved all Compose/Android Lint errors.
- Hardened \`InvincibleService\` foreground service starts against Android 12–16 rejections (\`runCatching\`).
- Fixed a cold-start widget playback race and reduced teardown lock contention (\`tryLock()\` with \`400ms\` timeout).
- Prevented database restore from being overwritten by an in-memory queue (now stops \`PlayerService\` first) and bounded preferences JSON (\`1 MiB\`) and database restore (\`256 MiB\`) imports.
- Added a \`64 KB\` serialized \`MediaItem\` guard to prevent SQLite \`CursorWindow\` overflows.
- Switched equalizer preference writes to \`apply()\` to avoid main-thread disk I/O stalls.
- Upgraded \`http://\` URLs to \`https://\` in \`Innertube.resolveHttpUrl\` and redacted media IDs/stack traces in release download logs.
- Reverted the \`downloadOnMobileDataKey\` default back to \`false\` to prevent unexpected cellular data usage.

### Downloads
- **\`app-standard-release.apk\`** (~4.4 MB) — recommended default build (HTTP/1.1 & HTTP/2 via OkHttp+Brotli)
- **\`app-http3-release.apk\`** — optional build with experimental HTTP/3 (\`kathttp3\`) transport support

**Full Changelog**: https://github.com/Pardeep-Shyoran/ViMusic/compare/v0.6.0...v0.6.1`,
    assets: [
      {
        name: 'app-http3-release.apk',
        size: 18514038,
        download_count: 1,
        browser_download_url:
          'https://github.com/Pardeep-Shyoran/ViMusic/releases/download/v0.6.1/app-http3-release.apk',
        digest: 'sha256:557762046327b72b6a8ed517752306cfb4f81a58fc5b862ff8d534a27cd3143f',
        kind: 'http3',
      },
      {
        name: 'app-standard-release.apk',
        size: 4668013,
        download_count: 3,
        browser_download_url:
          'https://github.com/Pardeep-Shyoran/ViMusic/releases/download/v0.6.1/app-standard-release.apk',
        digest: 'sha256:16513ca46680877a9370698b377b8b6cd9f690904e7eaf854f7f02d2b93d2218',
        kind: 'standard',
      },
    ],
  },
  {
    id: 494264515,
    tag_name: 'v0.6.0',
    name: 'ViMusic v0.6.0',
    published_at: '2026-12-23T08:43:42Z',
    html_url: 'https://github.com/Pardeep-Shyoran/ViMusic/releases/tag/v0.6.0',
    prerelease: false,
    body: `## ViMusic v0.6.0

### Highlights
- **Liquid Glass UI & Redesign**: Added Liquid Glass styling across the app (with a Solid fallback toggle), Material Symbols Rounded icons, and pull-to-refresh.
- **Offline Downloads**: Download tracks for offline playback with selectable audio quality, foreground sync (\`OfflineDownloadService\`), and Android Auto offline browsing.
- **In-App Equalizer**: New \`EqualizerDialog\` with presets, per-band controls, and bass boost—plus live drag updates, improved audio session handling, external EQ conflict detection, and System EQ fallback guards.
- **Discovery & Stats**: Added **Trending Charts**, a **Listening Stats** screen, and a **Now Playing home screen widget** with playback controls and artwork sync.
- **LRCLIB Synchronized Lyrics**: Added **LRCLIB** alongside KuGou with per-track lyrics timing offset support (Room schema **v25**: \`Lyrics.offsetMs\`).

### Player & Audio
- Added redesigned **Sleep Timer** dialog alongside the **Equalizer**, speed/pitch, and volume boost controls.
- Attached the in-app equalizer reliably on playback startup and prevented external/OEM EQ session conflicts while the in-app EQ is enabled.
- Added diagnostic notices in the equalizer dialog when audio output loses control, lacks adjustable bass boost, or playback has not started yet.
- Guarded **Settings → System Equalizer** against launching with an unset audio session ID.

### Library, Backup & Quality of Life
- Added **M3U playlist export**.
- Improved **Preferences JSON** backup & restore with strict type validation.
- Added Markdown rendering for in-app release notes in \`Settings → About\` (including balanced-parenthesis URL parsing and HTTPS-only link safety).

### Build & Maintenance
- Bumped app version to \`0.6.0\` (\`versionCode = 24\`, \`applicationId = com.pardeepshyoran.vimusic\`).
- Added Room schema export for **v25** (\`Lyrics.offsetMs\`).
- Updated unit tests and lint annotations (\`AudioQualitySelectionTest\` with \`ItagItem\`, \`ReleaseNotesMarkdownTest\`, and \`Player.kt\` \`@UnstableApi\` opt-in).

### Downloads
- **\`app-standard-release.apk\`** — Recommended default build (HTTP/1.1 & HTTP/2 via OkHttp + Brotli).
- **\`app-http3-release.apk\`** — Optional build with experimental HTTP/3 (\`kathttp3\`) transport support.

**Full Changelog**: https://github.com/Pardeep-Shyoran/ViMusic/compare/v0.5.9...v0.6.0`,
    assets: [
      {
        name: 'app-http3-release.apk',
        size: 18481130,
        download_count: 4,
        browser_download_url:
          'https://github.com/Pardeep-Shyoran/ViMusic/releases/download/v0.6.0/app-http3-release.apk',
        digest: 'sha256:bdfdec7152413f775552e56aa80b8a4f579cea04f7df30529c1905dd997d38e9',
        kind: 'http3',
      },
      {
        name: 'app-standard-release.apk',
        size: 4635101,
        download_count: 6,
        browser_download_url:
          'https://github.com/Pardeep-Shyoran/ViMusic/releases/download/v0.6.0/app-standard-release.apk',
        digest: 'sha256:5ab9540ee892b8c8ee1f3ad419072c92884044327fcb1bd065121b52a3c159f3',
        kind: 'standard',
      },
    ],
  },
  {
    id: 491106585,
    tag_name: 'v0.5.9',
    name: 'ViMusic v0.5.9',
    published_at: '2026-12-21T11:29:44Z',
    html_url: 'https://github.com/Pardeep-Shyoran/ViMusic/releases/tag/v0.5.9',
    prerelease: false,
    body: `## ViMusic v0.5.9

### Which APK should I download?
- **\`app-standard-release.apk\`** — Smaller universal APK (~4.4 MB) using standard OkHttp transport.
- **\`app-http3-release.apk\`** — Larger universal APK (~18.2 MB) with experimental HTTP/3 (\`libkathttp3\`) transport enabled (\`0.5.9-http3\`).

### What's New & Changed
- **Build & Dependency Upgrade**: Upgraded to AGP \`9.5.3\`, Kotlin \`2.5.0\`, \`compileSdk = 37.1\`, \`targetSdk = 36\`, Jetpack Compose BOM \`2026.12.00\`, Media3 \`1.11.1\`, Room \`2.8.5\`, OkHttp \`5.5.1\`, and Coil \`3.7.0\`. Added dual product flavors: \`standard\` (default) and \`http3\`.
- **Playback, Extractor & Lyrics**: Migrated playback to \`NewPipeExtractor\` + PoToken, OkHttp+Brotli, and optional HTTP/3 transport. Fixed playback retries, BotGuard WebView races, HTTP/3 redirects/cancellation, and DNS fallback. Updated Innertube client & KuGou lyrics modules with Rhino timeout, DTO defaults, and \`SearchPage\`/deduplication fixes.
- **Security, Stability & Android Auto**: Migrated Android Auto to Media3 and tightened certificate filtering. Hardened WebView, backup/network security config (\`cleartextTrafficPermitted="false"\`), redirect allowlisting, and safe database restore. Upgraded Room to \`2.8.5\` with KSP and \`v24\` schema repair/non-destructive format upserts.
- **Packaging & Cleanup**: Restored \`applicationId\` to \`it.vfsfitvnm.vimusic\`. Removed duplicate tracked files in \`innertube/bin/\` and \`kugou/bin/\`, updated \`.gitignore\`, \`README.md\`, and Fastlane changelogs (\`22.txt\`, \`23.txt\`).

**Full Changelog**: https://github.com/Pardeep-Shyoran/ViMusic/compare/v0.5.8...v0.5.9`,
    assets: [
      {
        name: 'app-http3-release.apk',
        size: 18227105,
        download_count: 6,
        browser_download_url:
          'https://github.com/Pardeep-Shyoran/ViMusic/releases/download/v0.5.9/app-http3-release.apk',
        digest: 'sha256:c5955d4e97734e2e9ae752daf850c6f9e11500ca6c850d2e9843886e84dbcdce',
        kind: 'http3',
      },
      {
        name: 'app-standard-release.apk',
        size: 4381084,
        download_count: 5,
        browser_download_url:
          'https://github.com/Pardeep-Shyoran/ViMusic/releases/download/v0.5.9/app-standard-release.apk',
        digest: 'sha256:485d8212c2f1ad41cd78940003272f3c443ba379ac5559a82e43a6a036bccf8b',
        kind: 'standard',
      },
    ],
  },
  {
    id: 486153211,
    tag_name: 'v0.5.8',
    name: 'ViMusic v0.5.8',
    published_at: '2026-12-17T10:00:28Z',
    html_url: 'https://github.com/Pardeep-Shyoran/ViMusic/releases/tag/v0.5.8',
    prerelease: false,
    body: `## ViMusic v0.5.8

### Highlights
- **Full-Screen Lockscreen Player Enabled by Default**: New installs now enable the full-screen lockscreen player out of the box (still toggleable in **Settings → Appearance**).
- **Redesigned Lockscreen UI**: Removed the top \`"NOW PLAYING"\` / close bar and bottom hint for a cleaner layout, enlarged the artwork thumbnail, adopted the 2-row **Modern** player controls, added a compact single-line bottom controls row (**Queue**, **Like**, **Loop**, **Shuffle**, **Lyrics**), and added an in-place **Queue** overlay sheet.
- **Swipe-Up System Unlock**: **Swipe up** on the lockscreen player to open your device's unlock screen (pattern, PIN, password, or biometric via \`KeyguardManager\` on Android 8.0+), and **swipe down** to dismiss back to the system lockscreen.
- **In-App Update Checker**: Added **UPDATES → Check for updates** in **Settings → About** to check the latest GitHub Release, view release notes in-app, and jump straight to the APK download or release page.
- **Version Bump**: Updated app version to \`v0.5.8\` (\`versionCode = 22\`).

### Verification
- Verified Kotlin debug compilation (\`./gradlew :app:compileDebugKotlin\` — \`BUILD SUCCESSFUL\`).

**Full Changelog**: https://github.com/Pardeep-Shyoran/ViMusic/compare/v0.5.7...v0.5.8`,
    assets: [
      {
        name: 'ViMusic-v0.5.8.apk',
        size: 3818257,
        download_count: 9,
        browser_download_url:
          'https://github.com/Pardeep-Shyoran/ViMusic/releases/download/v0.5.8/ViMusic-v0.5.8.apk',
        digest: 'sha256:9751a06d18a17c5788b0100fff6f48c5daa7202ead69141c5df530b266afe63c',
        kind: 'legacy',
      },
    ],
  },
  {
    id: 485865241,
    tag_name: 'v0.5.7',
    name: 'ViMusic v0.5.7',
    published_at: '2026-12-17T05:09:32Z',
    html_url: 'https://github.com/Pardeep-Shyoran/ViMusic/releases/tag/v0.5.7',
    prerelease: false,
    body: `## What's New

### Notification & Lockscreen Media Controls
- **Animated Notification & Lockscreen Seekbar (Android 13+)**: Fixed \`MediaSession\` \`PlaybackState\` and \`MediaMetadata\` synchronization so the system squiggly seekbar animates smoothly while playing and flattens cleanly when paused.
- **MediaStyle Custom Actions & High-Res Artwork**: Added **Like/Favorite** and **Track Loop** custom actions with higher-resolution (\`512px–1024px\`) album artwork.
- **Opt-In Full-Screen Lockscreen Player**: Added an optional full-screen player over the lockscreen featuring a blurred artwork backdrop, centered cover with tap-for-lyrics, animated wavy seekbar, and swipe-to-dismiss.

### Full-Screen Lyrics Dialog
- **Interactive \`LyricsDialog\`**: Expandable from the inline thumbnail lyrics overlay or player menu, with synchronized **tap-to-seek**, active-line auto-centering, keep-screen-on, persisted font size (\`12sp–28sp\`), copy/share, and edit/refetch/online search support.

### Speed, Pitch & Volume Boost
- **In-Player \`PlaybackSettingsDialog\`**: Added persisted controls for **Playback Speed** (\`0.25x–2.50x\`), **Pitch** (\`0.50x–2.00x\` with link-to-speed toggle), and **Volume Boost** (\`0%–200%\` via \`LoudnessEnhancer\`).

### Queue Radio Suggestions & Auto-Radio
- **Radio Suggestions in Queue**: Expandable, refreshable related-tracks section below the active queue without affecting drag-to-reorder indexing.
- **Auto-Radio Toggle**: Automatically continues playback with related tracks when approaching the end of the queue.

### Picture-in-Picture (PiP)
- **Compact PiP Mini-Player**: Added PiP support (Android 8.0+) with 1:1 album artwork, track title/artist, progress bar, optional synced lyrics line, and system \`RemoteAction\` controls.
- **Manual & Auto-PiP**: Trigger manually from the player menu or enable **Auto-PiP on leave** in **Settings → Player & Audio**.

### Modern Player, Core Modules & Maintenance
- Introduced the modern \`Player\`, \`Controls\`, \`Thumbnail\`, \`Queue\`, and \`SeekBar\` alongside dedicated \`:innertube\`, \`:kugou\`, and \`:ktor-client-brotli\` modules with \`NewPipeExtractor\` bridge integration.
- Added unit test suites covering \`SynchronizedLyrics\`, \`PlaybackAudioMath\`, \`RadioUtils\`, and \`MediaSessionStateHelper\`.

**Full Changelog**: https://github.com/Pardeep-Shyoran/ViMusic/compare/v0.5.6...v0.5.7`,
    assets: [
      {
        name: 'ViMusic-v0.5.7.apk',
        size: 3807838,
        download_count: 3,
        browser_download_url:
          'https://github.com/Pardeep-Shyoran/ViMusic/releases/download/v0.5.7/ViMusic-v0.5.7.apk',
        digest: 'sha256:aa81582d09c5f5c3a2a511ac00e5d4eec9c8f28a56a0325c9bdeba762e0b07a3',
        kind: 'legacy',
      },
    ],
  },
  {
    id: 484865843,
    tag_name: 'v0.5.6',
    name: 'ViMusic v0.5.6',
    published_at: '2026-12-16T13:43:31Z',
    html_url: 'https://github.com/Pardeep-Shyoran/ViMusic/releases/tag/v0.5.6',
    prerelease: false,
    body: `## What's New

### Modern Player UI Redesign
- **Modern Player Layout (\`Modern (new)\`)**: New default player controls featuring an accent-colored Play/Pause button with animated corner radius (\`16.dp\` playing / \`32.dp\` paused), pill-shaped skip buttons with press-offset animations, and horizontally fading track/artist metadata (\`FadingRow\`) with clickable artist links. Users can still switch back to **Classic** anytime.
- **Wavy & Static SeekBar**: Animated sine-wave progress bar (\`Wavy\` by default, with configurable quality from \`Poor\` to \`Subpixel\`, plus \`Static\` option), animated pill scrubber, collapsible duration row while scrubbing, and tap-to-toggle elapsed vs. \`-remaining\` time.
- **Mini-Player Enhancements**: Rounded top sheet corners (\`12.dp\`), full-height progress background fill, smooth crossfade metadata transitions, optional **Previous** button while collapsed, and optional horizontal **swipe-to-close** playback dismissal.
- **Artwork (\`Thumbnail\`) Interactions**: Swipe left/right on artwork to skip tracks, double-tap to like with a spring-animated heart overlay, \`8.dp\` card drop shadow, and animated \`8.dp\` blur behind Lyrics / Stats / Error overlays on Android 12+ (with dark scrim fallback on older Android versions).
- **Queue Improvements**: Track-loop toggle in the collapsed queue bar, animated \`Queue loop\` toggle pill, optional swipe-to-remove for non-playing queue items, and a clickable song-count chip to save the current queue into a playlist.
- **PureBlack Theme Polish**: Preserves \`#000000\` player backgrounds while using elevated dark surfaces (\`#1A1A1A\` / \`#242424\`) for mini-player progress, pill buttons, and the queue bar.
- **Live Appearance Settings**: All layout, seekbar, and gesture toggles apply immediately without restarting the app.

### Other Updates
- **About Screen**: Added maintainer details (\`@Pardeep-Shyoran\`), repository links, and credits for upstream \`vfsfitvnm/ViMusic\` and \`haturatu/ViMusic\`.
- **Docs & Issue Templates**: Updated \`README.md\` and GitHub bug/feature issue templates.

**Full Changelog**: https://github.com/Pardeep-Shyoran/ViMusic/compare/v0.5.5...v0.5.6`,
    assets: [
      {
        name: 'ViMusic-v0.5.6.apk',
        size: 3747697,
        download_count: 4,
        browser_download_url:
          'https://github.com/Pardeep-Shyoran/ViMusic/releases/download/v0.5.6/ViMusic-v0.5.6.apk',
        digest: 'sha256:ba0b2723b2032f1016f4088fb48dbcca851835929b9c465595d8cc3fc9633699',
        kind: 'legacy',
      },
    ],
  },
  {
    id: 484533360,
    tag_name: 'v0.5.5',
    name: 'ViMusic v0.5.5',
    published_at: '2026-12-16T09:21:20Z',
    html_url: 'https://github.com/Pardeep-Shyoran/ViMusic/releases/tag/v0.5.5',
    prerelease: false,
    body: `- Fixed Quick Picks loading and related recommendations
- Improved thumbnail clarity across songs, videos, artists, and playlists
- Fixed playlist and album loading and continuation pagination
- Fixed 58-59s playback cutoff with improved stream resolution and fallback handling

**Full Changelog**: https://github.com/Pardeep-Shyoran/ViMusic/commits/v0.5.5`,
    assets: [
      {
        name: 'ViMusic-v0.5.5.apk',
        size: 3711287,
        download_count: 1,
        browser_download_url:
          'https://github.com/Pardeep-Shyoran/ViMusic/releases/download/v0.5.5/ViMusic-v0.5.5.apk',
        digest: 'sha256:ee86e8a9baa8c7589b0f523ce1db43c98a84d5b2614efedadab5067cf55de945',
        kind: 'legacy',
      },
    ],
  },
]
