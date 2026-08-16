import { motion } from 'framer-motion'

interface PageHeroProps {
  eyebrow: string
  title: string
  subtitle?: string
}

export default function PageHero({ eyebrow, title, subtitle }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-hero-gradient pb-16 pt-28 sm:pt-36">
      <div className="pointer-events-none absolute -left-32 top-16 h-80 w-80 rounded-full bg-blue-500/20 blur-[110px]" />
      <div className="container-px relative mx-auto max-w-3xl text-center">
        <span className="text-sm font-semibold uppercase tracking-widest text-blue-400">{eyebrow}</span>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mt-4 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl"
        >
          {title}
        </motion.h1>
        {subtitle && <p className="mx-auto mt-5 max-w-xl text-lg text-white/70">{subtitle}</p>}
      </div>
    </section>
  )
}
