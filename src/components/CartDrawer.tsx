import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useCart } from '../context/CartContext'

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, subtotal } = useCart()
  const [checkingOut, setCheckingOut] = useState(false)
  const [email, setEmail] = useState('')
  const [notified, setNotified] = useState(false)

  function handleNotify(e: FormEvent) {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) return
    setNotified(true)
  }

  function handleClose() {
    closeCart()
    setCheckingOut(false)
    setNotified(false)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-[70] bg-navy-950/60 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 320 }}
            className="fixed inset-y-0 right-0 z-[80] flex w-full max-w-md flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-navy-900/8 px-6 py-5">
              <h2 className="font-display text-lg font-bold text-navy-900">
                Your Cart {items.length > 0 && <span className="text-navy-900/40">({items.length})</span>}
              </h2>
              <button
                onClick={handleClose}
                aria-label="Close cart"
                className="flex h-9 w-9 items-center justify-center rounded-full text-navy-900/50 transition hover:bg-navy-900/5 hover:text-navy-900"
              >
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50">
                    <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7 text-blue-500">
                      <path d="M4 6h16l-1.5 10.5a2 2 0 0 1-2 1.5H7.5a2 2 0 0 1-2-1.5L4 6Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                      <path d="M8 6V5a4 4 0 0 1 8 0v1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </div>
                  <p className="text-sm text-navy-900/50">Your cart is empty.</p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item) => (
                    <li key={item.key} className="flex gap-4 rounded-xl border border-navy-900/8 p-4">
                      <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-50 to-blue-100">
                        <div className="h-8 w-5 rounded-[3px] border-2 border-blue-400" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-navy-900">{item.name}</p>
                        <p className="mt-0.5 text-xs text-navy-900/50">
                          {item.size} &middot; {item.strength} strength
                        </p>
                        <div className="mt-2 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(item.key, item.quantity - 1)}
                              className="flex h-6 w-6 items-center justify-center rounded-full border border-navy-900/15 text-navy-900/60 hover:border-navy-900/40"
                              aria-label="Decrease quantity"
                            >
                              −
                            </button>
                            <span className="w-4 text-center text-xs font-medium">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.key, item.quantity + 1)}
                              className="flex h-6 w-6 items-center justify-center rounded-full border border-navy-900/15 text-navy-900/60 hover:border-navy-900/40"
                              aria-label="Increase quantity"
                            >
                              +
                            </button>
                          </div>
                          <span className="text-sm font-bold text-navy-900">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => removeItem(item.key)}
                        aria-label="Remove item"
                        className="flex h-6 w-6 flex-shrink-0 items-center justify-center text-navy-900/30 hover:text-red-500"
                      >
                        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                          <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-navy-900/8 px-6 py-5">
                {!checkingOut ? (
                  <>
                    <div className="mb-4 flex items-center justify-between text-sm">
                      <span className="text-navy-900/60">Subtotal</span>
                      <span className="font-display text-lg font-bold text-navy-900">${subtotal.toFixed(2)}</span>
                    </div>
                    <button
                      onClick={() => setCheckingOut(true)}
                      className="w-full rounded-lg bg-navy-900 px-6 py-3.5 text-sm font-semibold text-white shadow-soft transition hover:scale-[1.03] hover:bg-navy-800 active:scale-[0.98]"
                    >
                      Checkout
                    </button>
                  </>
                ) : notified ? (
                  <div className="rounded-xl bg-blue-50 p-4 text-center">
                    <p className="text-sm font-medium text-navy-900">You're on the list — we'll email you the moment checkout goes live.</p>
                  </div>
                ) : (
                  <div>
                    <p className="mb-3 text-sm text-navy-900/60">
                      We're not quite live yet — checkout will open once Lens Vision Pro ships. Leave your
                      email and we'll notify you the moment it's ready.
                    </p>
                    <form onSubmit={handleNotify} className="flex gap-2">
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="min-w-0 flex-1 rounded-lg border border-navy-900/15 px-4 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                      />
                      <button
                        type="submit"
                        className="whitespace-nowrap rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:scale-[1.03] hover:bg-navy-800"
                      >
                        Notify Me
                      </button>
                    </form>
                  </div>
                )}
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
