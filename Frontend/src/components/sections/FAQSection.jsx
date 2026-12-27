import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ExternalLink, Plus } from 'lucide-react'
import { FAQS } from '../../data/faqs'
import { useReleaseStore } from '../../store/useReleaseStore'
import { useThemeStore } from '../../store/useThemeStore'

const SPRING = { type: 'spring', stiffness: 360, damping: 32 }

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0)
  const repoMeta = useReleaseStore((s) => s.repoMeta)
  const accent = useThemeStore((s) => s.accent)
  const glassMode = useThemeStore((s) => s.glassMode)

  const primary = accent?.primary || 'var(--text-primary)'
  const cardClass = glassMode === 'solid' ? 'apple-glass-card is-solid' : 'apple-glass-card'
  const repoUrl = repoMeta?.html_url || 'https://github.com/Pardeep-Shyoran/ViMusic'
  const issuesUrl = `${repoUrl.replace(/\/$/, '')}/issues`

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative px-4 py-20 sm:px-6 md:py-28 lg:px-8"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left sticky editorial column */}
        <motion.div
          initial={{ opacity: 0.96, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={SPRING}
          className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start"
        >
          <p
            className="text-[11px] font-semibold tracking-[0.2em] uppercase"
            style={{ color: 'var(--text-muted)' }}
          >
            FAQ
          </p>
          <h2
            id="faq-heading"
            className="mt-3 text-balance text-3xl font-bold tracking-[-0.03em] sm:text-4xl lg:text-[42px] lg:leading-[1.08]"
          >
            <span className="block" style={{ color: 'var(--text-primary)' }}>
              Questions,
            </span>
            <span className="block" style={{ color: 'var(--text-secondary)' }}>
              answered clearly.
            </span>
          </h2>
          <p
            className="mt-3.5 max-w-sm text-sm leading-relaxed sm:text-[15px]"
            style={{ color: 'var(--text-secondary)' }}
          >
            Everything to know about APK variants, Android compatibility, updates, and verification.
          </p>

          <div className={`${cardClass} mt-7 max-w-sm rounded-[24px] p-5`}>
            <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
              Still curious?
            </p>
            <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Browse release history or open a discussion on GitHub.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href={issuesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-xs font-semibold transition hover:opacity-85"
                style={{ color: primary }}
              >
                <span>GitHub Issues</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <Link
                to="/changelog"
                className="group inline-flex items-center gap-1.5 text-xs font-semibold transition hover:opacity-85"
                style={{ color: 'var(--text-primary)' }}
              >
                <span>Release Notes</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Right single hairline-divided Apple accordion card */}
        <motion.div
          initial={{ opacity: 0.96, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={SPRING}
          className="lg:col-span-8"
        >
          <div
            className={`${cardClass} divide-y divide-white/[0.08] overflow-hidden rounded-[32px]`}
          >
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx
              const panelId = `faq-panel-${idx}`
              const buttonId = `faq-button-${idx}`

              return (
                <div key={item.id || item.question}>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="group flex w-full items-center justify-between gap-5 px-6 py-5 text-left transition-colors hover:bg-white/[0.03] focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:outline-none focus-visible:ring-inset sm:px-7 sm:py-6"
                  >
                    <span
                      className="text-[15px] leading-snug font-semibold tracking-[-0.015em] transition-colors sm:text-base"
                      style={{ color: isOpen ? primary : 'var(--text-primary)' }}
                    >
                      {item.question}
                    </span>

                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={SPRING}
                      className="apple-expand-btn flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white sm:h-9 sm:w-9"
                      aria-hidden="true"
                    >
                      <Plus className="h-4 w-4" strokeWidth={2.2} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div
                          className="px-6 pr-14 pb-6 text-sm leading-relaxed sm:px-7 sm:pr-16 sm:pb-7 sm:text-[15px]"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default FAQSection
