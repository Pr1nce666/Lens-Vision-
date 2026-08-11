import ScrollReveal from './ScrollReveal'

const TRUST_ITEMS = [
  {
    title: 'Patent Pending Technology',
    desc: 'Provisional patent filed with the USPTO on 07/15/2026, protecting the core optical magnification layer.',
    icon: (
      <path d="M10 1.5 3 4.5v5c0 4.4 3 7.9 7 9 4-1.1 7-4.6 7-9v-5L10 1.5Z M7 10l2 2 4-4.2" />
    ),
  },
  {
    title: 'Precision Optics',
    desc: 'A precision-molded PMMA micro-lens array engineered for 13 distinct magnification strengths, in exact 0.25 increments.',
    icon: <path d="M12 3v3M12 18v3M3 12h3M18 12h3M12 12m-6 0a6 6 0 1 0 12 0 6 6 0 1 0-12 0" />,
  },
  {
    title: 'US-Based Manufacturing Partners',
    desc: 'Produced with US-based manufacturing partners under rigorous quality control, from raw glass to final cut.',
    icon: <path d="M3 21h18 M5 21V9l7-5 7 5v12 M9 21v-6h6v6" />,
  },
]

export default function TrustSection() {
  return (
    <section className="bg-navy-950 py-24">
      <div className="container-px mx-auto max-w-6xl">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-blue-400">Why Trust Lens Vision Pro</span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Built on real engineering, not gimmicks
          </h2>
        </ScrollReveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {TRUST_ITEMS.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 0.1}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-7 text-center transition hover:bg-white/[0.06]">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                  <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                    <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      {item.icon}
                    </g>
                  </svg>
                </div>
                <h3 className="mt-5 font-display text-base font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{item.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
