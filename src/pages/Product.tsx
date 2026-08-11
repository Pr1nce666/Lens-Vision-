import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import PatentBadge from '../components/PatentBadge'
import ScrollReveal from '../components/ScrollReveal'
import { usePageTitle } from '../hooks/usePageTitle'
import { STRENGTHS } from '../data/devices'

const LayerStack3D = lazy(() => import('../components/LayerStack3D'))

function ViewerFallback({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center rounded-3xl bg-white/5 ${className}`}>
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/20 border-t-blue-400" />
    </div>
  )
}

const LAYERS = [
  {
    n: '01',
    name: 'Hard-Coat Surface',
    desc: 'A scratch-resistant, oleophobic top coating that repels fingerprints and keeps the surface smooth to the touch.',
    color: 'from-sky-300 to-blue-400',
  },
  {
    n: '02',
    name: 'PMMA Micro-Lens Array',
    desc: 'A precision-molded array of optical-grade acrylic micro-lenses that bends light to magnify text and images — the heart of the technology.',
    color: 'from-blue-200 to-sky-300',
  },
  {
    n: '03',
    name: 'Aluminosilicate Glass',
    desc: 'Chemically strengthened glass — the same category used in premium smartphone displays — for exceptional impact and scratch resistance.',
    color: 'from-slate-200 to-blue-100',
  },
  {
    n: '04',
    name: 'Shatter-Guard Film',
    desc: 'A flexible polymer interlayer that absorbs shock and keeps glass fragments contained if the surface is ever compromised.',
    color: 'from-blue-300 to-blue-500',
  },
  {
    n: '05',
    name: 'Silicone Adhesive',
    desc: 'A self-healing, bubble-free adhesive layer for a precise, edge-to-edge, air-gap-free install — and clean removal, every time.',
    color: 'from-navy-700 to-blue-600',
  },
]

export default function Product() {
  usePageTitle('Product', 'A five-layer optical stack with 13 magnification strengths, from +1.00 to +4.00.')

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-hero-gradient pb-16 pt-28 sm:pt-36">
        <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-blue-500/20 blur-[110px]" />
        <div className="container-px relative mx-auto max-w-7xl text-center">
          <PatentBadge variant="dark" className="mx-auto" />
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mx-auto mt-6 max-w-3xl font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl"
          >
            Five layers. One optically perfect protector.
          </motion.h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-white/70">
            Every Lens Vision Pro protector is engineered as a precision optical stack —
            not a single sheet of plastic. Each layer plays a distinct role in clarity,
            durability, and comfort.
          </p>
        </div>

        <div className="container-px relative mx-auto mt-14 max-w-5xl">
          <Suspense fallback={<ViewerFallback className="h-[420px] w-full sm:h-[480px]" />}>
            <LayerStack3D className="h-[420px] w-full sm:h-[480px]" />
          </Suspense>
        </div>
      </section>

      {/* Layer breakdown */}
      <section className="bg-white py-24 sm:py-32">
        <div className="container-px mx-auto max-w-4xl">
          <ScrollReveal className="text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-blue-500">The Optical Stack</span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              What's actually inside
            </h2>
          </ScrollReveal>

          <div className="mt-16 space-y-4">
            {LAYERS.map((layer, i) => (
              <ScrollReveal key={layer.n} delay={i * 0.06}>
                <div className="flex items-start gap-5 rounded-2xl border border-navy-900/8 bg-white p-6 shadow-card transition hover:shadow-soft sm:items-center sm:gap-6 sm:p-7">
                  <div
                    className={`flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${layer.color} font-display text-lg font-extrabold text-navy-900 shadow-soft`}
                  >
                    {layer.n}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-navy-900">{layer.name}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-navy-900/55">{layer.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Strengths */}
      <section className="bg-navy-950 py-24 sm:py-32">
        <div className="container-px mx-auto max-w-6xl">
          <ScrollReveal className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-blue-400">Dialed In</span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              13 magnification strengths
            </h2>
            <p className="mt-4 text-white/60">
              From a subtle +1.00 boost to a strong +4.00, in precise 0.25 increments — the
              same range as standard reading glasses, built directly into your screen.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="mt-14">
            <div className="grid grid-cols-4 gap-3 sm:grid-cols-7 lg:grid-cols-[repeat(13,minmax(0,1fr))]">
              {STRENGTHS.map((s, i) => (
                <div
                  key={s}
                  className="flex flex-col items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] py-5 transition hover:border-blue-400/50 hover:bg-white/[0.08]"
                  style={{ opacity: 0.6 + (i / STRENGTHS.length) * 0.4 }}
                >
                  <span className="font-display text-sm font-bold text-white">{s}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2} className="mt-10 text-center">
            <Link
              to="/devices"
              className="inline-block rounded-lg bg-white px-8 py-3.5 text-sm font-semibold text-navy-900 shadow-soft transition hover:scale-[1.03] active:scale-[0.98]"
            >
              Find Your Fit &amp; Shop Now
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Specs */}
      <section className="bg-white py-24 sm:py-32">
        <div className="container-px mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:gap-16">
          <ScrollReveal>
            <span className="text-sm font-semibold uppercase tracking-widest text-blue-500">Engineered to Last</span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              Premium materials, obsessively tested
            </h2>
            <p className="mt-5 text-navy-900/60">
              Lens Vision Pro pairs a patent-pending optical layer with the same
              chemically strengthened glass used in flagship smartphone displays —
              so you get magnification without compromising protection, touch
              sensitivity, or display clarity.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <dl className="grid grid-cols-2 gap-6">
              {[
                ['9H', 'Surface hardness'],
                ['99%', 'HD touch accuracy'],
                ['0.4mm', 'Total stack thickness'],
                ['13', 'Magnification strengths'],
                ['676', 'Total device SKUs'],
                ['5', 'Precision-engineered layers'],
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl border border-navy-900/8 bg-blue-50/40 p-5">
                  <dt className="font-display text-2xl font-extrabold text-navy-900">{value}</dt>
                  <dd className="mt-1 text-xs font-medium uppercase tracking-wide text-navy-900/50">{label}</dd>
                </div>
              ))}
            </dl>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
