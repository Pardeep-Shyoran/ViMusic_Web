export const FAQS = [
  {
    id: 'apk-difference',
    question: 'Should I download the Standard or HTTP/3 APK?',
    answer:
      'For almost everyone, choose app-standard-release.apk (~4.4 MB). It uses standard HTTP/1.1 & HTTP/2 via OkHttp with Brotli compression, delivering smaller size and rock-solid compatibility. The larger app-http3-release.apk (~17.7 MB) bundles the experimental kathttp3 native library for testing HTTP/3/QUIC transport.',
  },
  {
    id: 'android-support',
    question: 'Which Android versions are supported, and how does blur work?',
    answer:
      'ViMusic runs on Android 7.0 (Nougat) and higher, up through Android 16. Real-time Liquid Glass backdrop blur uses Android 12+ RenderEffect APIs. On Android 7–11—or whenever cross-window blur is disabled by the system—ViMusic automatically switches to readable high-opacity tinted surfaces so legibility stays crisp.',
  },
  {
    id: 'safety-sha256',
    question: 'Is ViMusic safe, and how can I verify my APK download?',
    answer:
      'ViMusic is 100% open source under the GPL-3.0 license, with release APKs built automatically via GitHub Actions from public source code. Every asset on the Download page includes its exact SHA-256 checksum directly from GitHub—copy it and run `sha256sum <file.apk>` locally to verify file integrity before installing.',
  },
  {
    id: 'in-app-updates',
    question: 'How do updates work after I sideload ViMusic?',
    answer:
      'Open Settings → About → Check for updates inside the app. ViMusic queries the latest GitHub Release, displays formatted Markdown release notes right in the app, and links directly to the newest APK download. Remember to keep your database backup handy when switching between builds signed with different keys.',
  },
  {
    id: 'upstream-relationship',
    question: 'How is this fork related to vfsfitvnm/ViMusic?',
    answer:
      'The original vfsfitvnm/ViMusic repository was archived in 2024. This actively maintained fork by @Pardeep-Shyoran builds upon that GPL-3.0 foundation—and draws inspiration from haturatu/ViMusic—with NewPipeExtractor playback, Liquid Glass & Modern Player UI, offline downloads, LRCLIB synced lyrics, an in-app equalizer, Picture-in-Picture, lockscreen controls, and updated Android/Media3 dependencies.',
  },
  {
    id: 'legal-disclaimer',
    question: 'Is ViMusic affiliated with YouTube or Google, or intended for commercial use?',
    answer:
      'No. ViMusic is an independent, community-maintained open-source project and is not affiliated with, funded, authorized, endorsed by, or officially connected with YouTube, Google LLC, or any of their subsidiaries or affiliates. It is intended strictly for experimental and educational (study) purposes only — commercial use is strictly prohibited.',
  },
]
