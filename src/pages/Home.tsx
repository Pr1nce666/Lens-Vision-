import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import PatentBadge from '../components/PatentBadge'
import WaitlistForm from '../components/WaitlistForm'
import ScrollReveal from '../components/ScrollReveal'
import { totalSkuCount } from '../data/devices'

const ProductViewer3D = lazy(() => import('../components/ProductViewer3D'))

function ViewerFallback({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center rounded-3xl bg-white/5 ${className}`}>
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/20 border-t-blue-400" />
    </div>
  )
}

const BENEFITS = [
  {
    title: 'No more reading glasses',
    desc: 'A built-in optical magnification layer lets you read texts, menus, and messages at a glance — glasses stay in the drawer.',
    icon: (
      <path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6Z M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
    ),
  },
  {
    title: 'Invisible when not in use',
    desc: 'Optical-grade clarity across the full screen — the magnification zone blends into the display until you need it.',
    icon: <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z" />,
  },
  {
    title: 'Military-grade protection',
    desc: 'Chemically strengthened aluminosilicate glass and a shatter-guard film protect your screen from drops and scratches.',
    icon: <path d="M12 2 4 5v6c0 5.2 3.4 9.4 8 11 4.6-1.6 8-5.8 8-11V5l-8-3Z" />,
  },
  {
    title: 'Precision engineered fit',
    desc: '676 exact-fit SKUs across iPhone, Apple Watch, Galaxy phones, and Galaxy Watch — with 13 magnification strengths each.',
    icon: <path d="M4 4h16v16H4z M9 9h6v6H9z" />,
  },
]

const STEPS = [
  { n: '01', title: 'Pick your device', desc: 'iPhone, Apple Watch, Galaxy phone, or Galaxy Watch — every current model, every size.' },
  { n: '02', title: 'Choose your strength', desc: '13 magnification levels from +1.00 to +4.00, in precise 0.25 increments.' },
  { n: '03', title: 'Apply in seconds', desc: 'Bubble-free silicone adhesive means a clean, edge-to-edge install — no bubbles, no residue.' },
]

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-hero-gradient pb-20 pt-28 sm:pt-36">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-500/20 blur-[120px]" />
          <div className="absolute -right-32 top-64 h-80 w-80 rounded-full bg-blue-400/10 blur-[100px]" />
        </div>

        <div className="container-px relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <PatentBadge variant="dark" />
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Read every screen.
              <br />
              <span className="shimmer-text">Skip the readers.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/70">
              Lens Vision Pro is a screen protector with an integrated optical magnification
              layer — invisible clarity that eliminates the need for reading glasses, built
              precisely for your phone or watch.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/product"
                className="rounded-full bg-gradient-to-r from-blue-500 to-blue-700 px-7 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:brightness-110 active:scale-[0.98]"
              >
                Explore the Product
              </Link>
              <Link
                to="/devices"
                className="rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Find Your Device
              </Link>
            </div>

            <div id="waitlist" className="mt-10 max-w-md scroll-mt-28">
              <p className="mb-3 text-sm font-medium text-white/60">Be first in line when we launch.</p>
              <WaitlistForm variant="dark" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="relative"
          >
            <div className="absolute inset-0 -z-10 rounded-full bg-blue-500/20 blur-[80px]" />
            <Suspense fallback={<ViewerFallback className="h-[420px] w-full sm:h-[520px] lg:h-[560px]" />}>
              <ProductViewer3D className="h-[420px] w-full sm:h-[520px] lg:h-[560px]" />
            </Suspense>
          </motion.div>
        </div>

        <div className="container-px relative mx-auto mt-4 max-w-7xl">
          <div className="flex flex-wrap items-center gap-x-10 gap-y-3 border-t border-white/10 pt-8 text-xs font-medium uppercase tracking-widest text-white/40">
            <span>{totalSkuCount()} precision SKUs</span>
            <span>13 magnification strengths</span>
            <span>5-layer optical stack</span>
            <span>USPTO patent pending</span>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-white py-24 sm:py-32">
        <div className="container-px mx-auto max-w-7xl">
          <ScrollReveal className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-blue-500">Why Lens Vision Pro</span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              Optical clarity, engineered into the glass
            </h2>
          </ScrollReveal>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((b, i) => (
              <ScrollReveal key={b.title} delay={i * 0.08}>
                <div className="group h-full rounded-2xl border border-navy-900/8 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-soft">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-navy-800 text-white shadow-soft">
                    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                      <g stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
                        {b.icon}
                      </g>
                    </svg>
                  </div>
                  <h3 className="mt-5 font-display text-base font-bold text-navy-900">{b.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-900/55">{b.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-navy-950 py-24 sm:py-32">
        <div className="container-px mx-auto max-w-7xl">
          <ScrollReveal className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-blue-400">How it works</span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              From box to clear reading in under a minute
            </h2>
          </ScrollReveal>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <ScrollReveal key={s.n} delay={i * 0.1}>
                <div className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-8">
                  <span className="font-display text-5xl font-extrabold text-white/10">{s.n}</span>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/50">{s.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section className="relative overflow-hidden bg-blue-gradient py-20">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-[100px]" />
        <div className="container-px relative mx-auto flex max-w-7xl flex-col items-center gap-6 text-center">
          <h2 className="max-w-xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Your screen, magnified. Your glasses, retired.
          </h2>
          <p className="max-w-lg text-white/70">
            Join the waitlist and be the first to know when Lens Vision Pro is available for your device.
          </p>
          <Link
            to="/devices"
            className="rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-navy-900 shadow-soft transition hover:brightness-95 active:scale-[0.98]"
          >
            See Compatible Devices
          </Link>
        </div>
      </section>
    </div>
  )
}
