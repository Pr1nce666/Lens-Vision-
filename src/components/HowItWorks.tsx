import { motion } from 'framer-motion'
import ScrollReveal from './ScrollReveal'

const STEPS = [
  {
    title: 'Ultra-thin lens layer',
    desc: 'A precision-molded micro-lens array bends light just enough to magnify text — invisible until you need it.',
    icon: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M9 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0Z" />
      </>
    ),
  },
  {
    title: 'Shatter-resistant glass',
    desc: 'Chemically strengthened glass, the same category used in flagship phone displays, absorbs drops and scratches.',
    icon: (
      <>
        <path d="M12 2 4 5v6c0 5.2 3.4 9.4 8 11 4.6-1.6 8-5.8 8-11V5l-8-3Z" />
        <path d="M9 12l2 2 4-4" />
      </>
    ),
  },
  {
    title: 'Seamless fit',
    desc: 'Cut to the exact silhouette of your device, with a bubble-free silicone adhesive for an edge-to-edge install.',
    icon: (
      <>
        <rect x="6" y="3" width="12" height="18" rx="2.5" />
        <path d="M9 18h6" />
      </>
    ),
  },
  {
    title: 'Apply in seconds',
    desc: 'Align, press, done — no water spray, no squeegee, no trapped air. Peel and go.',
    icon: (
      <>
        <path d="M4 12h11" />
        <path d="m11 7 5 5-5 5" />
        <path d="M19 5v14" />
      </>
    ),
  },
]

export default function HowItWorks() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="container-px mx-auto max-w-7xl">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-blue-500">How It Works</span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Four layers of engineering, one simple install
          </h2>
        </ScrollReveal>

        {/* Horizontal scroll on mobile, grid on larger screens */}
        <div className="no-scrollbar mt-16 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:pb-0 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.12, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="flex w-[78vw] flex-shrink-0 snap-start flex-col rounded-2xl border border-navy-900/8 bg-white p-6 shadow-card sm:w-auto"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-navy-800 text-white shadow-soft">
                <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                  <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    {step.icon}
                  </g>
                </svg>
              </div>
              <span className="mt-5 text-xs font-bold uppercase tracking-widest text-blue-500">
                Step {i + 1}
              </span>
              <h3 className="mt-1.5 font-display text-base font-bold text-navy-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-900/55">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
