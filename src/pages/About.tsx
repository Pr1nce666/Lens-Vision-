import { motion } from 'framer-motion'
import ScrollReveal from '../components/ScrollReveal'
import PatentBadge from '../components/PatentBadge'
import { usePageTitle } from '../hooks/usePageTitle'

const FOUNDERS = [
  {
    name: 'Khalid Alzyout',
    role: 'Co-Founder',
    initials: 'KA',
  },
  {
    name: 'Anwar Owaynat',
    role: 'Co-Founder',
    initials: 'AO',
  },
  {
    name: 'Ghaleb Alzyout',
    role: 'Co-Founder',
    initials: 'GA',
  },
]

const VALUES = [
  { title: 'Precision first', desc: 'Every SKU, every layer, every strength is engineered to an exact fit — nothing generic.' },
  { title: 'Design that disappears', desc: 'The best assistive technology is the kind you forget you’re using.' },
  { title: 'Built to last', desc: 'Premium materials and rigorous testing so protection never means compromise.' },
]

export default function About() {
  usePageTitle('About', 'The founder story behind Lens Vision LLC and the Lens Vision Pro screen protector.')
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-hero-gradient pb-16 pt-28 sm:pt-36">
        <div className="pointer-events-none absolute -left-32 top-16 h-80 w-80 rounded-full bg-blue-500/20 blur-[110px]" />
        <div className="container-px relative mx-auto max-w-4xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-blue-400">Our Story</span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mx-auto mt-4 max-w-2xl font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl"
          >
            Built by people tired of losing their glasses
          </motion.h1>
        </div>
      </section>

      {/* Story */}
      <section className="bg-white py-24 sm:py-32">
        <div className="container-px mx-auto max-w-3xl">
          <ScrollReveal className="space-y-6 text-lg leading-relaxed text-navy-900/70">
            <p>
              Lens Vision LLC started with a familiar frustration: reading glasses that are
              never where you need them. On a nightstand, in another room, left at the
              office — the moment you actually need to read a text message or a menu, your
              readers are somewhere else.
            </p>
            <p>
              Co-founders <strong className="font-semibold text-navy-900">Khalid Alzyout</strong>,{' '}
              <strong className="font-semibold text-navy-900">Anwar Owaynat</strong>, and{' '}
              <strong className="font-semibold text-navy-900">Ghaleb Alzyout</strong> set out to
              solve it differently: instead of another pair of glasses to carry and misplace,
              why not build the magnification directly into the one thing that's always in
              your hand — your phone screen?
            </p>
            <p>
              That question led to years of material science and optical engineering,
              resulting in a five-layer screen protector with a precision-molded PMMA
              micro-lens array bonded to chemically strengthened glass. The result reads
              like a normal screen protector until the moment you need to read fine print —
              and then it simply works.
            </p>
            <p>
              Today, Lens Vision Pro is engineered for exact-fit compatibility across
              iPhone, Apple Watch, Samsung Galaxy, and Galaxy Watch — with a provisional
              patent filed with the USPTO on July 15, 2026 protecting the core optical
              technology.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1} className="mt-8">
            <PatentBadge variant="light" />
          </ScrollReveal>
        </div>
      </section>

      {/* Founders */}
      <section className="bg-navy-950 py-24 sm:py-32">
        <div className="container-px mx-auto max-w-6xl">
          <ScrollReveal className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-blue-400">The Team</span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Meet the co-founders
            </h2>
          </ScrollReveal>

          <div className="mt-16 grid gap-6 sm:grid-cols-3">
            {FOUNDERS.map((f, i) => (
              <ScrollReveal key={f.name} delay={i * 0.1}>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center transition hover:bg-white/[0.06]">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-navy-800 font-display text-xl font-bold text-white shadow-glow">
                    {f.initials}
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-white">{f.name}</h3>
                  <p className="mt-1 text-sm font-medium text-blue-400">{f.role}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-24 sm:py-32">
        <div className="container-px mx-auto max-w-6xl">
          <ScrollReveal className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-blue-500">What We Believe</span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              Our principles
            </h2>
          </ScrollReveal>

          <div className="mt-16 grid gap-6 sm:grid-cols-3">
            {VALUES.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-navy-900/8 bg-white p-7 shadow-card">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 font-display text-sm font-bold text-blue-600">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <h3 className="mt-5 font-display text-base font-bold text-navy-900">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-900/55">{v.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
