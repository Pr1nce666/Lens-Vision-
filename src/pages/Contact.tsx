import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import ScrollReveal from '../components/ScrollReveal'
import { usePageTitle } from '../hooks/usePageTitle'

interface FormState {
  name: string
  email: string
  subject: string
  message: string
}

const INITIAL_STATE: FormState = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  usePageTitle('Contact', 'Get in touch with the Lens Vision Pro team.')
  const [form, setForm] = useState<FormState>(INITIAL_STATE)
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!form.name || !form.email || !form.message || !/^\S+@\S+\.\S+$/.test(form.email)) {
      setStatus('error')
      return
    }
    setStatus('submitting')
    // Placeholder submission — wire up to a backend endpoint or form service (Formspree, etc.)
    window.setTimeout(() => {
      setStatus('success')
      setForm(INITIAL_STATE)
    }, 700)
  }

  return (
    <div>
      <section className="relative overflow-hidden bg-hero-gradient pb-16 pt-28 sm:pt-36">
        <div className="pointer-events-none absolute -right-32 top-16 h-80 w-80 rounded-full bg-blue-500/20 blur-[110px]" />
        <div className="container-px relative mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-blue-400">Get In Touch</span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mx-auto mt-4 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl"
          >
            We'd love to hear from you
          </motion.h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/70">
            Questions about compatibility, press, wholesale, or anything else — send us a
            message and we'll get back to you shortly.
          </p>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="container-px mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.2fr]">
          <ScrollReveal>
            <div className="space-y-8">
              <div>
                <h2 className="font-display text-xl font-bold text-navy-900">Contact Information</h2>
                <p className="mt-2 text-sm text-navy-900/55">
                  Reach out directly, or use the form and we'll route your message to the
                  right person.
                </p>
              </div>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                      <path d="M4 6h16v12H4z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                      <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-navy-900">Email</p>
                    <a href="mailto:hello@lensvisionpro.com" className="text-sm text-navy-900/60 hover:text-blue-600">
                      hello@lensvisionpro.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                      <rect x="4" y="3" width="16" height="18" rx="2" stroke="currentColor" strokeWidth="1.6" />
                      <path d="M9 7h6M9 11h6M9 15h3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-navy-900">Company</p>
                    <p className="text-sm text-navy-900/60">Lens Vision LLC</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                      <path
                        d="M10 1.5 3 4.5v5c0 4.4 3 7.9 7 9 4-1.1 7-4.6 7-9v-5L10 1.5Z"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-navy-900">Patent Status</p>
                    <p className="text-sm text-navy-900/60">Provisional patent filed with USPTO — 07/15/2026</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            {status === 'success' ? (
              <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-navy-900/8 bg-blue-50/50 p-12 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-500 text-white">
                  <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7">
                    <path d="m6 12 4 4 8-9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-navy-900">Message sent</h3>
                <p className="mt-2 max-w-sm text-sm text-navy-900/55">
                  Thanks for reaching out — our team will get back to you within 1-2 business days.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-6 rounded-lg border border-navy-900/15 px-5 py-2.5 text-sm font-medium text-navy-900 transition hover:bg-navy-900/5"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-navy-900/8 bg-white p-7 shadow-card sm:p-8">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50">
                      Name
                    </label>
                    <input
                      id="name"
                      value={form.name}
                      onChange={(e) => update('name', e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full rounded-xl border border-navy-900/12 px-4 py-3 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => update('email', e.target.value)}
                      placeholder="jane@example.com"
                      className="w-full rounded-xl border border-navy-900/12 px-4 py-3 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="subject" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50">
                    Subject
                  </label>
                  <input
                    id="subject"
                    value={form.subject}
                    onChange={(e) => update('subject', e.target.value)}
                    placeholder="Wholesale inquiry, press, support…"
                    className="w-full rounded-xl border border-navy-900/12 px-4 py-3 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div className="mt-5">
                  <label htmlFor="message" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-900/50">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => update('message', e.target.value)}
                    placeholder="Tell us what's on your mind…"
                    className="w-full resize-none rounded-xl border border-navy-900/12 px-4 py-3 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                {status === 'error' && (
                  <p className="mt-4 text-sm font-medium text-red-600">
                    Please fill in your name, a valid email, and a message before sending.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="mt-6 w-full rounded-lg bg-navy-900 px-7 py-3.5 text-sm font-semibold text-white shadow-soft transition hover:scale-[1.03] hover:bg-navy-800 active:scale-[0.98] disabled:opacity-70 disabled:hover:scale-100 sm:w-auto"
                >
                  {status === 'submitting' ? 'Sending…' : 'Send Message'}
                </button>
              </form>
            )}
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
