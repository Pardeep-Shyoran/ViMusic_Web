import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { FAQS } from '../../data/faqs'
import { useThemeStore } from '../../store/useThemeStore'

const SPRING = { type: 'spring', stiffness: 360, damping: 32 }

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0)
  const accent = useThemeStore((s) => s.accent)
  const primary = accent?.primary || '#e09a97'

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative px-4 py-20 sm:px-6 md:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0.96, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={SPRING}
          className="text-center"
        >
          <p className="text-[11px] font-semibold tracking-[0.2em] text-[#c4b5b2]/80 uppercase">
            FAQ
          </p>
          <h2
            id="faq-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-[#f6f1ef] sm:text-4xl"
          >
            Frequently asked questions
          </h2>
          <p className="mt-3 text-base text-[#c4b5b2]">
            Quick answers on APK variants, Android compatibility, updates, and verification.
          </p>
        </motion.div>

        <div className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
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
                  className="flex w-full items-center justify-between gap-4 py-5 text-left transition hover:text-white"
                >
                  <span
                    className="text-sm font-semibold transition-colors sm:text-base"
                    style={{ color: isOpen ? primary : '#f6f1ef' }}
                  >
                    {item.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={SPRING}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#c4b5b2]"
                  >
                    <ChevronDown className="h-4 w-4" />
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
                      <div className="pb-5 text-sm leading-relaxed text-[#c4b5b2]">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FAQSection
