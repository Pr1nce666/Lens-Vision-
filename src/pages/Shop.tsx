import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import ProductCard from '../components/ProductCard'
import ScrollReveal from '../components/ScrollReveal'
import { usePageTitle } from '../hooks/usePageTitle'
import { CATEGORIES, PRODUCTS, totalSkuCount, type DeviceCategory } from '../data/devices'

type FilterCategory = DeviceCategory | 'all'

export default function Shop() {
  usePageTitle('Shop', 'Find your device and magnification strength across iPhone, Apple Watch, Samsung Galaxy, and Galaxy Watch.')
  const [category, setCategory] = useState<FilterCategory>('all')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    let list = PRODUCTS
    if (category !== 'all') list = list.filter((p) => p.category === category)
    if (query.trim()) {
      const q = query.trim().toLowerCase()
      list = list.filter((p) => p.name.toLowerCase().includes(q))
    }
    return list
  }, [category, query])

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-hero-gradient pb-14 pt-28 sm:pt-36">
        <div className="pointer-events-none absolute -right-32 top-16 h-80 w-80 rounded-full bg-blue-500/20 blur-[110px]" />
        <div className="container-px relative mx-auto max-w-7xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white backdrop-blur">
            52+ device models supported
          </span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mx-auto mt-6 max-w-3xl font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl"
          >
            Find your fit
          </motion.h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-white/70">
            Every model, every case size, every magnification strength — precision-engineered
            for a seamless, edge-to-edge fit. {totalSkuCount()} exact-fit combinations in total.
          </p>
        </div>

        {/* seam fade into white section below */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-white" />
      </section>

      {/* Filters + grid */}
      <section className="bg-white pb-24 pt-4 sm:pb-32">
        <div className="container-px mx-auto max-w-7xl">
          <ScrollReveal className="sticky top-16 z-30 -mx-6 border-b border-navy-900/8 bg-white/90 px-6 py-5 backdrop-blur sm:top-20 sm:mx-0 sm:rounded-2xl sm:border sm:px-6 sm:shadow-card">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setCategory('all')}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    category === 'all'
                      ? 'bg-navy-900 text-white shadow-soft'
                      : 'bg-navy-900/5 text-navy-900/70 hover:bg-navy-900/10'
                  }`}
                >
                  All Devices
                </button>
                {CATEGORIES.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setCategory(c.id)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                      category === c.id
                        ? 'bg-navy-900 text-white shadow-soft'
                        : 'bg-navy-900/5 text-navy-900/70 hover:bg-navy-900/10'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>

              <div className="relative w-full lg:w-72">
                <svg viewBox="0 0 24 24" fill="none" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-900/35">
                  <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
                  <path d="m20 20-3-3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search your device…"
                  className="w-full rounded-full border border-navy-900/12 bg-navy-900/[0.02] py-2.5 pl-9 pr-4 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>
          </ScrollReveal>

          <p className="mt-6 text-sm text-navy-900/45">
            {filtered.length} {filtered.length === 1 ? 'result' : 'results'}
          </p>

          {filtered.length > 0 ? (
            <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filtered.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          ) : (
            <div className="mt-16 flex flex-col items-center justify-center text-center">
              <p className="text-sm text-navy-900/45">No devices match your search.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
