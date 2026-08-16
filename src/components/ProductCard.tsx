import { useState } from 'react'
import { motion } from 'framer-motion'
import { useCart } from '../context/CartContext'
import { STRENGTHS, type Product } from '../data/devices'

function DeviceGlyph({ category }: { category: Product['category'] }) {
  const isWatch = category === 'apple-watch' || category === 'galaxy-watch'

  if (isWatch) {
    return (
      <svg viewBox="0 0 80 100" className="h-full w-full" aria-hidden="true">
        <rect x="30" y="4" width="20" height="14" rx="4" fill="#94A3B8" opacity="0.5" />
        <rect x="30" y="82" width="20" height="14" rx="4" fill="#94A3B8" opacity="0.5" />
        <rect x="14" y="18" width="52" height="64" rx="16" fill="url(#watchBody)" />
        <rect x="20" y="24" width="40" height="52" rx="10" fill="#0A1F44" opacity="0.85" />
        <circle cx="40" cy="50" r="11" fill="url(#lensGrad)" opacity="0.9" />
        <rect x="63" y="42" width="5" height="10" rx="2" fill="#94A3B8" opacity="0.6" />
        <defs>
          <linearGradient id="watchBody" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#0A1F44" />
          </linearGradient>
          <radialGradient id="lensGrad">
            <stop offset="0%" stopColor="#EFF6FF" />
            <stop offset="100%" stopColor="#60A5FA" />
          </radialGradient>
        </defs>
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 80 100" className="h-full w-full" aria-hidden="true">
      <rect x="10" y="4" width="60" height="92" rx="14" fill="url(#phoneBody)" />
      <rect x="14" y="10" width="52" height="80" rx="9" fill="#0A1F44" opacity="0.85" />
      <rect x="30" y="7" width="20" height="4" rx="2" fill="#0A1F44" opacity="0.4" />
      <circle cx="40" cy="70" r="13" fill="url(#lensGrad2)" opacity="0.92" />
      <defs>
        <linearGradient id="phoneBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#0A1F44" />
        </linearGradient>
        <radialGradient id="lensGrad2">
          <stop offset="0%" stopColor="#EFF6FF" />
          <stop offset="100%" stopColor="#60A5FA" />
        </radialGradient>
      </defs>
    </svg>
  )
}

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { addItem, openCart } = useCart()
  const [strength, setStrength] = useState(STRENGTHS[2])
  const [added, setAdded] = useState(false)

  function cartItem() {
    return {
      key: `${product.id}--${strength}`,
      productId: product.id,
      name: product.name,
      size: product.size,
      strength,
      price: product.price,
    }
  }

  function handleAddToCart() {
    addItem(cartItem())
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1600)
  }

  function handleBuyNow() {
    addItem(cartItem())
    openCart()
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.04, 0.4), ease: [0.21, 0.47, 0.32, 0.98] }}
      whileHover={{ y: -6 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-navy-900/8 bg-white shadow-card transition-shadow duration-300 hover:shadow-soft"
    >
      <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-blue-50 to-white p-6">
        <div className="h-full max-h-32 w-20">
          <DeviceGlyph category={product.category} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-sm font-bold leading-snug text-navy-900">{product.name}</h3>
        <p className="mt-0.5 text-xs text-navy-900/45">{product.size}</p>
        <p className="mt-2 font-display text-lg font-extrabold text-navy-900">${product.price.toFixed(2)}</p>

        <label className="mt-4 block text-[11px] font-semibold uppercase tracking-wide text-navy-900/45">
          Magnification
        </label>
        <select
          value={strength}
          onChange={(e) => setStrength(e.target.value)}
          className="mt-1.5 w-full rounded-lg border border-navy-900/12 bg-white px-3 py-2 text-sm font-medium text-navy-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
        >
          {STRENGTHS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <div className="mt-4 flex gap-2">
          <button
            onClick={handleAddToCart}
            className="flex-1 rounded-lg border border-navy-900/20 px-3 py-2.5 text-xs font-semibold text-navy-900 transition hover:scale-[1.03] hover:border-navy-900/40 active:scale-[0.98]"
          >
            {added ? 'Added ✓' : 'Add to Cart'}
          </button>
          <button
            onClick={handleBuyNow}
            className="flex-1 rounded-lg bg-navy-900 px-3 py-2.5 text-xs font-semibold text-white shadow-soft transition hover:scale-[1.03] hover:bg-navy-800 active:scale-[0.98]"
          >
            Buy Now
          </button>
        </div>
      </div>
    </motion.div>
  )
}
