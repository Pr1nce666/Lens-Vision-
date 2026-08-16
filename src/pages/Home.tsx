import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import PatentBadge from '../components/PatentBadge'
import WaitlistForm from '../components/WaitlistForm'
import ScrollReveal from '../components/ScrollReveal'
import HowItWorks from '../components/HowItWorks'
import TrustSection from '../components/TrustSection'
import { totalSkuCount } from '../data/devices'

const ProductViewer3D = lazy(() => import('../components/ProductViewer3D'))

function ViewerFallback({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center rounded-3xl bg-white/5 ${className}`}>
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/20 border-t-blue-400" />
    </div>
  )
}

export default function Home() {
  return (
    <div>
      {/* Full-viewport hero */}
      <section className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-hero-gradient pb-20 pt-28 sm:pt-32">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-500/20 blur-[120px]" />
          <div className="absolute -right-32 top-64 h-80 w-80 rounded-full bg-blue-400/10 blur-[100px]" />
        </div>

        <div className="container-px relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <PatentBadge variant="dark" />
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              See Clearly.
              <br />
              <span className="shimmer-text">No Glasses Required.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/70">
              Lens Vision Pro is a screen protector with a built-in optical magnification
              layer — so you can read every text, menu, and message clearly, with nothing
              extra to carry or lose.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/devices"
                className="rounded-lg bg-navy-900 px-8 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:scale-[1.03] hover:bg-navy-800 active:scale-[0.98]"
              >
                Shop Now
              </Link>
              <Link
                to="/product"
                className="rounded-lg border border-white/25 px-8 py-3.5 text-sm font-semibold text-white transition hover:scale-[1.03] hover:bg-white/10 active:scale-[0.98]"
              >
                See How It Works
              </Link>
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

        <div className="container-px relative mx-auto mt-12 w-full max-w-7xl">
          <div className="flex flex-wrap items-center gap-x-10 gap-y-3 border-t border-white/10 pt-8 text-xs font-medium uppercase tracking-widest text-white/40">
            <span>{totalSkuCount()} precision SKUs</span>
            <span>13 magnification strengths</span>
            <span>5-layer optical stack</span>
            <span>USPTO patent pending</span>
          </div>
        </div>

        {/* soft gradient seam into the white section below */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-white" />
      </section>

      <HowItWorks />

      <TrustSection />

      {/* Shop teaser */}
      <section className="relative overflow-hidden bg-blue-gradient py-20">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-[100px]" />
        <div className="container-px relative mx-auto flex max-w-7xl flex-col items-center gap-6 text-center">
          <h2 className="max-w-xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Your screen, magnified. Your glasses, retired.
          </h2>
          <p className="max-w-lg text-white/70">
            Browse every supported device and pick your exact magnification strength.
          </p>
          <Link
            to="/devices"
            className="rounded-lg bg-white px-8 py-3.5 text-sm font-semibold text-navy-900 shadow-soft transition hover:scale-[1.03] active:scale-[0.98]"
          >
            Find Your Fit
          </Link>
        </div>
      </section>

      {/* Waitlist capture */}
      <section id="waitlist" className="scroll-mt-24 bg-white py-20 sm:py-24">
        <div className="container-px mx-auto max-w-2xl text-center">
          <ScrollReveal>
            <span className="text-sm font-semibold uppercase tracking-widest text-blue-500">Not ready to buy yet?</span>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
              Get notified the moment checkout goes live
            </h2>
            <WaitlistForm variant="light" className="mx-auto mt-6 max-w-md" />
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
