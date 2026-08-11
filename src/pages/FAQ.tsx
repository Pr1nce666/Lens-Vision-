import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import ScrollReveal from '../components/ScrollReveal'
import { usePageTitle } from '../hooks/usePageTitle'

const FAQS = [
  {
    q: 'What magnification strengths are available?',
    a: '13 strengths, from +1.00 to +4.00 in precise 0.25 increments — the same range as standard over-the-counter reading glasses, built directly into the protector.',
  },
  {
    q: 'How do I know which strength to choose?',
    a: 'If you already wear reading glasses, match the number printed on them. If you\'re not sure, start around +1.50 to +2.00 — a moderate boost that works well for most first-time users — and adjust on your next order.',
  },
  {
    q: 'Which devices are supported?',
    a: 'iPhone, Apple Watch, Samsung Galaxy phones, and Samsung Galaxy Watch — current generation plus the prior two years, across every case and screen size. Check the Shop page for the full, searchable list.',
  },
  {
    q: 'How is this different from a regular screen protector?',
    a: 'It\'s a five-layer optical stack, not a single sheet of plastic: a hard-coat surface, a precision-molded PMMA micro-lens array, chemically strengthened aluminosilicate glass, a shatter-guard film, and a bubble-free silicone adhesive. The micro-lens array is what creates the magnification effect.',
  },
  {
    q: 'Will it affect touch sensitivity or screen clarity outside the lens area?',
    a: 'No. Touch response and screen clarity stay accurate across the full display — the magnification effect is contained to the lens zone, so the rest of your screen looks and behaves exactly as it does without a protector.',
  },
  {
    q: 'Is this a prescription or medical device?',
    a: 'No. Lens Vision Pro is an optical accessory, not a medical device, and it isn\'t a substitute for a professional eye exam or prescription eyewear. If you have ongoing vision concerns, please consult an eye care professional.',
  },
  {
    q: 'When will Lens Vision Pro ship?',
    a: 'We\'re pre-launch, with a provisional patent filed with the USPTO on 07/15/2026. Join the waitlist on the homepage and we\'ll email you the moment checkout opens.',
  },
  {
    q: 'What\'s your return policy?',
    a: 'See our Shipping & Returns page for full details.',
  },
]

export default function FAQ() {
  usePageTitle('FAQ', 'Answers to common questions about magnification strengths, device compatibility, and installation.')
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div>
      <PageHero
        eyebrow="Support"
        title="Frequently asked questions"
        subtitle="Everything you need to know before you buy — strengths, compatibility, and how it works."
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="container-px mx-auto max-w-3xl">
          <ScrollReveal className="divide-y divide-navy-900/8 rounded-2xl border border-navy-900/8 shadow-card">
            {FAQS.map((item, i) => {
              const isOpen = open === i
              return (
                <div key={item.q}>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-sm font-bold text-navy-900 sm:text-base">{item.q}</span>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className={`h-5 w-5 flex-shrink-0 text-navy-900/40 transition-transform ${isOpen ? 'rotate-45' : ''}`}
                    >
                      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.21, 0.47, 0.32, 0.98] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-sm leading-relaxed text-navy-900/60">
                          {item.a}{' '}
                          {item.q.startsWith("What's your return") && (
                            <Link to="/shipping-returns" className="font-medium text-blue-600 hover:underline">
                              Shipping &amp; Returns
                            </Link>
                          )}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="mt-10 text-center">
            <p className="text-sm text-navy-900/50">
              Still have questions?{' '}
              <Link to="/contact" className="font-medium text-blue-600 hover:underline">
                Contact us
              </Link>
            </p>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
