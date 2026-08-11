import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  CATEGORIES,
  STRENGTHS,
  devicesByCategory,
  type DeviceCategory,
} from '../data/devices'

export default function DeviceSelector() {
  const [category, setCategory] = useState<DeviceCategory>('iphone')
  const [query, setQuery] = useState('')
  const [selectedDeviceId, setSelectedDeviceId] = useState<string | null>(null)
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [strength, setStrength] = useState<string>(STRENGTHS[2])

  const devices = useMemo(() => {
    const list = devicesByCategory(category)
    if (!query.trim()) return list
    return list.filter((d) => d.name.toLowerCase().includes(query.trim().toLowerCase()))
  }, [category, query])

  const selectedDevice = devices.find((d) => d.id === selectedDeviceId) ?? null

  function handleCategoryChange(next: DeviceCategory) {
    setCategory(next)
    setSelectedDeviceId(null)
    setSelectedSize(null)
    setQuery('')
  }

  function handleDeviceSelect(id: string) {
    setSelectedDeviceId(id)
    const dev = devices.find((d) => d.id === id)
    setSelectedSize(dev?.sizes[0] ?? null)
  }

  return (
    <div className="rounded-3xl border border-navy-900/8 bg-white shadow-card">
      {/* Step 1: category tabs */}
      <div className="flex flex-wrap gap-2 border-b border-navy-900/8 p-4 sm:p-6">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => handleCategoryChange(c.id)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              category === c.id
                ? 'bg-gradient-to-r from-blue-500 to-navy-800 text-white shadow-soft'
                : 'bg-navy-900/5 text-navy-900/70 hover:bg-navy-900/10'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="grid gap-0 lg:grid-cols-[1.3fr_1fr]">
        {/* Step 2: device grid */}
        <div className="border-b border-navy-900/8 p-4 sm:p-6 lg:border-b-0 lg:border-r">
          <div className="mb-4 flex items-center gap-3">
            <div className="relative flex-1">
              <svg viewBox="0 0 24 24" fill="none" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-900/35">
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
                <path d="m20 20-3-3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search ${CATEGORIES.find((c) => c.id === category)?.label}…`}
                className="w-full rounded-full border border-navy-900/12 bg-navy-900/[0.02] py-2.5 pl-9 pr-4 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
              />
            </div>
            <span className="whitespace-nowrap text-xs font-medium text-navy-900/50">{devices.length} models</span>
          </div>

          <div className="grid max-h-[420px] grid-cols-1 gap-2 overflow-y-auto pr-1 sm:grid-cols-2">
            {devices.map((d) => (
              <button
                key={d.id}
                onClick={() => handleDeviceSelect(d.id)}
                className={`flex flex-col items-start rounded-xl border px-4 py-3 text-left text-sm transition ${
                  selectedDeviceId === d.id
                    ? 'border-blue-400 bg-blue-50 text-navy-900 shadow-soft'
                    : 'border-navy-900/8 bg-white text-navy-900/80 hover:border-blue-200 hover:bg-blue-50/40'
                }`}
              >
                <span className="font-semibold">{d.name}</span>
                <span className="mt-0.5 text-xs text-navy-900/45">
                  {d.sizes.join(' · ')} &middot; {d.year}
                </span>
              </button>
            ))}
            {devices.length === 0 && (
              <p className="col-span-2 py-8 text-center text-sm text-navy-900/40">No devices match your search.</p>
            )}
          </div>
        </div>

        {/* Step 3: size + strength */}
        <div className="p-4 sm:p-6">
          <AnimatePresence mode="wait">
            {selectedDevice ? (
              <motion.div
                key={selectedDevice.id}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.25 }}
              >
                <h3 className="font-display text-lg font-bold text-navy-900">{selectedDevice.name}</h3>
                <p className="mt-1 text-sm text-navy-900/50">Select case/screen size and magnification strength.</p>

                {selectedDevice.sizes.length > 1 && (
                  <div className="mt-5">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-navy-900/50">Size</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedDevice.sizes.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`rounded-lg border px-3.5 py-2 text-sm font-medium transition ${
                            selectedSize === size
                              ? 'border-navy-900 bg-navy-900 text-white'
                              : 'border-navy-900/15 text-navy-900/70 hover:border-navy-900/40'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-5">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-navy-900/50">
                    Magnification Strength
                  </p>
                  <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-5">
                    {STRENGTHS.map((s) => (
                      <button
                        key={s}
                        onClick={() => setStrength(s)}
                        className={`rounded-lg border py-2 text-xs font-semibold transition ${
                          strength === s
                            ? 'border-blue-500 bg-blue-500 text-white shadow-soft'
                            : 'border-navy-900/12 text-navy-900/70 hover:border-blue-300'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-6 rounded-2xl bg-navy-900/[0.03] p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-navy-900/40">Your configuration</p>
                  <p className="mt-1.5 text-sm text-navy-900/80">
                    {selectedDevice.name}
                    {selectedSize ? ` · ${selectedSize}` : ''} · {strength} magnification
                  </p>
                  <button className="mt-4 w-full rounded-full bg-gradient-to-r from-blue-500 to-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:brightness-110">
                    Notify Me When Available
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="flex h-full min-h-[280px] flex-col items-center justify-center text-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50">
                  <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7 text-blue-500">
                    <rect x="6" y="3" width="12" height="18" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
                    <circle cx="12" cy="17" r="0.9" fill="currentColor" />
                  </svg>
                </div>
                <p className="max-w-[220px] text-sm text-navy-900/50">
                  Choose a device from the list to configure your size and strength.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
