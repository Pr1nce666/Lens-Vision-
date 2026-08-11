import { Link } from 'react-router-dom'
import PatentBadge from './PatentBadge'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-navy-950 text-white/70">
      <div className="container-px mx-auto max-w-7xl py-14">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-400 to-navy-900">
                <span className="h-3.5 w-3.5 rounded-full border-2 border-white" />
              </span>
              <span className="font-display text-lg font-bold text-white">
                Lens Vision <span className="text-blue-400">Pro</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed">
              A screen protector with a built-in optical magnification layer. See clearly. Skip the readers.
            </p>
            <PatentBadge variant="dark" className="mt-5" />
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Explore</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/product" className="hover:text-white">Product</Link></li>
              <li><Link to="/devices" className="hover:text-white">Devices</Link></li>
              <li><Link to="/about" className="hover:text-white">About</Link></li>
              <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Company</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>Lens Vision LLC</li>
              <li>
                <a href="mailto:hello@lensvisionpro.com" className="hover:text-white">
                  hello@lensvisionpro.com
                </a>
              </li>
              <li>lensvisionpro.com</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Legal</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>Provisional patent filed 07/15/2026</li>
              <li>USPTO — Patent Pending</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/50 sm:flex-row">
          <p>&copy; {year} Lens Vision LLC. All rights reserved.</p>
          <p>Designed for those who refuse to slow down.</p>
        </div>
      </div>
    </footer>
  )
}
