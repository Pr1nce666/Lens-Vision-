import { motion } from 'framer-motion'
import DeviceSelector from '../components/DeviceSelector'
import ScrollReveal from '../components/ScrollReveal'
import { CATEGORIES, STRENGTHS, ALL_DEVICES, totalSkuCount } from '../data/devices'

export default function Devices() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-hero-gradient pb-16 pt-28 sm:pt-36">
        <div className="pointer-events-none absolute -right-32 top-16 h-80 w-80 rounded-full bg-blue-500/20 blur-[110px]" />
        <div className="container-px relative mx-auto max-w-7xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white backdrop-blur">
            {totalSkuCount()} precision-fit SKUs
          </span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mx-auto mt-6 max-w-3xl font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl"
          >
            Find your exact fit
          </motion.h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-white/70">
            Every model, every case size, every magnification strength — engineered to fit
            precisely, with zero compromise on screen clarity or touch response.
          </p>

          <div className="mx-auto mt-10 grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-4">
            {CATEGORIES.map((c) => (
              <div key={c.id} className="rounded-xl border border-white/10 bg-white/5 px-3 py-4 text-center backdrop-blur">
                <p className="font-display text-lg font-bold text-white">
                  {ALL_DEVICES.filter((d) => d.category === c.id).length}
                </p>
                <p className="mt-0.5 text-[11px] font-medium uppercase tracking-wide text-white/50">{c.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Selector */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-px mx-auto max-w-5xl">
          <ScrollReveal>
            <DeviceSelector />
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="mt-12 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-navy-900/8 bg-blue-50/40 p-5 text-center">
              <p className="font-display text-2xl font-extrabold text-navy-900">{ALL_DEVICES.reduce((s, d) => s + d.sizes.length, 0)}</p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-navy-900/50">Device + size combinations</p>
            </div>
            <div className="rounded-2xl border border-navy-900/8 bg-blue-50/40 p-5 text-center">
              <p className="font-display text-2xl font-extrabold text-navy-900">{STRENGTHS.length}</p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-navy-900/50">Magnification strengths each</p>
            </div>
            <div className="rounded-2xl border border-navy-900/8 bg-blue-50/40 p-5 text-center">
              <p className="font-display text-2xl font-extrabold text-navy-900">{totalSkuCount()}</p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-navy-900/50">Total unique SKUs</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Category detail cards */}
      <section className="bg-navy-950 py-24">
        <div className="container-px mx-auto max-w-6xl">
          <ScrollReveal className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-blue-400">Full Coverage</span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Current generation, plus two years back
            </h2>
          </ScrollReveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {CATEGORIES.map((c, i) => {
              const devices = ALL_DEVICES.filter((d) => d.category === c.id)
              return (
                <ScrollReveal key={c.id} delay={i * 0.08}>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
                    <h3 className="font-display text-lg font-bold text-white">{c.label}</h3>
                    <p className="mt-1.5 text-sm text-white/50">{c.blurb}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {devices.slice(0, 6).map((d) => (
                        <span
                          key={d.id}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/70"
                        >
                          {d.name}
                        </span>
                      ))}
                      {devices.length > 6 && (
                        <span className="rounded-full border border-blue-400/30 bg-blue-400/10 px-3 py-1.5 text-xs font-medium text-blue-300">
                          +{devices.length - 6} more
                        </span>
                      )}
                    </div>
                  </div>
                </ScrollReveal>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
