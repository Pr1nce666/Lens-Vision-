import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const NAV_LINKS = [
  { to: '/product', label: 'Product' },
  { to: '/devices', label: 'Shop' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

function CartButton({ onClick, dark = false }: { onClick: () => void; dark?: boolean }) {
  const { itemCount } = useCart()
  return (
    <button
      onClick={onClick}
      aria-label="Open cart"
      className={`relative flex h-10 w-10 items-center justify-center rounded-lg transition ${
        dark ? 'text-navy-900 hover:bg-navy-900/5' : 'text-white hover:bg-white/10'
      }`}
    >
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
        <path d="M4 6h16l-1.5 10.5a2 2 0 0 1-2 1.5H7.5a2 2 0 0 1-2-1.5L4 6Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M8 6V5a4 4 0 0 1 8 0v1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      {itemCount > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-blue-500 px-1 text-[10px] font-bold text-white">
          {itemCount}
        </span>
      )}
    </button>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { openCart } = useCart()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-navy-900/85 shadow-soft backdrop-blur-lg' : 'bg-transparent'
      }`}
    >
      <nav className="container-px mx-auto flex h-16 max-w-7xl items-center justify-between sm:h-20">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-400 to-navy-900 shadow-soft">
            <span className="h-3.5 w-3.5 rounded-full border-2 border-white" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-white">
            Lens Vision <span className="text-blue-400">Pro</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive ? 'text-blue-400' : 'text-white/80 hover:text-white'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <CartButton onClick={openCart} />
          <Link
            to="/devices"
            className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 shadow-soft transition hover:scale-[1.03] hover:brightness-95 active:scale-[0.98]"
          >
            Shop Now
          </Link>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <CartButton onClick={openCart} />
          <button
            className="flex h-10 w-10 items-center justify-center rounded-lg text-white"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-navy-900/95 backdrop-blur-lg md:hidden">
          <div className="container-px mx-auto flex max-w-7xl flex-col gap-1 py-4">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-3 text-sm font-medium ${
                    isActive ? 'bg-white/10 text-blue-400' : 'text-white/80'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/devices"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-lg bg-white px-5 py-3 text-center text-sm font-semibold text-navy-900"
            >
              Shop Now
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
