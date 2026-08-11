import { Link } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle'

export default function NotFound() {
  usePageTitle('Page Not Found', 'The page you\'re looking for doesn\'t exist.')

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-hero-gradient">
      <div className="pointer-events-none absolute -left-32 top-1/3 h-80 w-80 rounded-full bg-blue-500/20 blur-[110px]" />
      <div className="container-px relative mx-auto max-w-lg text-center">
        <p className="font-display text-6xl font-extrabold text-white/10">404</p>
        <h1 className="mt-4 font-display text-2xl font-bold text-white">Page not found</h1>
        <p className="mt-3 text-sm text-white/60">
          The page you're looking for doesn't exist or may have moved.
        </p>
        <Link
          to="/"
          className="mt-8 inline-block rounded-lg bg-white px-7 py-3.5 text-sm font-semibold text-navy-900 shadow-soft transition hover:scale-[1.03] active:scale-[0.98]"
        >
          Back to Home
        </Link>
      </div>
    </section>
  )
}
