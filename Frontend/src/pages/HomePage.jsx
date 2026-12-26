import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { HeroSection } from '../components/sections/HeroSection'
import { FeatureBentoSection } from '../components/sections/FeatureBentoSection'
import { ShowcaseSection } from '../components/sections/ShowcaseSection'
import { DownloadCTASection } from '../components/sections/DownloadCTASection'
import { FAQSection } from '../components/sections/FAQSection'

export function HomePage() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return undefined
    const targetId = hash.replace(/^#/, '')
    const timer = window.setTimeout(() => {
      const el = document.getElementById(targetId)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }, 80)

    return () => window.clearTimeout(timer)
  }, [hash])

  return (
    <>
      <HeroSection />
      <FeatureBentoSection />
      <ShowcaseSection />
      <DownloadCTASection />
      <FAQSection />
    </>
  )
}

export default HomePage
