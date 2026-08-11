import { useState, type FormEvent } from 'react'

interface WaitlistFormProps {
  variant?: 'light' | 'dark'
  className?: string
}

export default function WaitlistForm({ variant = 'dark', className = '' }: WaitlistFormProps) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  const isDark = variant === 'dark'

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      setStatus('error')
      return
    }
    setStatus('submitting')
    // Placeholder submission — wire up to your ESP (Mailchimp, Klaviyo, etc.) or a backend endpoint.
    window.setTimeout(() => {
      setStatus('success')
    }, 700)
  }

  if (status === 'success') {
    return (
      <div
        className={`flex items-center gap-3 rounded-2xl border px-5 py-4 ${
          isDark ? 'border-white/20 bg-white/10 text-white' : 'border-navy-900/10 bg-blue-50 text-navy-900'
        } ${className}`}
      >
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 flex-shrink-0 text-blue-400">
          <circle cx="12" cy="12" r="10" fill="currentColor" opacity="0.15" />
          <path d="m8 12 3 3 5-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <p className="text-sm font-medium">You're on the list! We'll email you the moment Lens Vision Pro ships.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className={`flex flex-col gap-3 sm:flex-row ${className}`} noValidate>
      <div className="flex-1">
        <label htmlFor="waitlist-email" className="sr-only">
          Email address
        </label>
        <input
          id="waitlist-email"
          type="email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (status === 'error') setStatus('idle')
          }}
          placeholder="you@example.com"
          className={`w-full rounded-lg px-5 py-3.5 text-sm outline-none transition focus:ring-2 ${
            isDark
              ? 'border border-white/20 bg-white/10 text-white placeholder:text-white/50 focus:ring-blue-400'
              : 'border border-navy-900/15 bg-white text-navy-900 placeholder:text-navy-900/40 focus:ring-blue-500'
          } ${status === 'error' ? 'ring-2 ring-red-400' : ''}`}
        />
        {status === 'error' && (
          <p className={`mt-1.5 pl-2 text-xs font-medium ${isDark ? 'text-red-300' : 'text-red-600'}`}>
            Please enter a valid email address.
          </p>
        )}
      </div>
      <button
        type="submit"
        disabled={status === 'submitting'}
        className="whitespace-nowrap rounded-lg bg-navy-900 px-7 py-3.5 text-sm font-semibold text-white shadow-soft transition hover:scale-[1.03] hover:bg-navy-800 active:scale-[0.98] disabled:opacity-70 disabled:hover:scale-100"
      >
        {status === 'submitting' ? 'Joining…' : 'Join the Waitlist'}
      </button>
    </form>
  )
}
