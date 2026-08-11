import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import ScrollReveal from '../components/ScrollReveal'
import { usePageTitle } from '../hooks/usePageTitle'

const SECTIONS = [
  {
    title: 'Shipping',
    body: [
      'Lens Vision Pro has not shipped yet — we\'re pre-launch, with a provisional patent filed with the USPTO on 07/15/2026. Once checkout opens, orders will ship from within the United States, with tracking provided by email as soon as your order leaves our facility.',
      'Join the waitlist on the homepage to be notified the moment shipping begins, along with expected timelines and rates for your region.',
    ],
  },
  {
    title: 'Returns',
    body: [
      'We plan to offer a 30-day return window from the date of delivery for unused, unopened protectors in their original packaging. If a protector arrives damaged or defective, we\'ll replace it at no cost.',
      'Because each protector is cut to an exact device and strength combination, we are unable to accept returns on opened or installed units unless the item is defective.',
    ],
  },
  {
    title: 'Exchanges',
    body: [
      'If you ordered the wrong device, size, or magnification strength, contact us before installing the protector and we\'ll help you exchange it for the correct configuration.',
    ],
  },
  {
    title: 'Warranty',
    body: [
      'Every Lens Vision Pro protector will be covered by a limited warranty against manufacturing defects for 12 months from the date of purchase. This warranty does not cover damage from misuse, improper installation, or normal wear.',
    ],
  },
]

export default function ShippingReturns() {
  usePageTitle('Shipping & Returns', 'Shipping timelines, our return window, exchanges, and warranty coverage for Lens Vision Pro.')

  return (
    <div>
      <PageHero
        eyebrow="Support"
        title="Shipping & returns"
        subtitle="What to expect once Lens Vision Pro ships, and how returns and exchanges work."
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="container-px mx-auto max-w-3xl space-y-12">
          {SECTIONS.map((section, i) => (
            <ScrollReveal key={section.title} delay={i * 0.05}>
              <h2 className="font-display text-xl font-bold text-navy-900">{section.title}</h2>
              <div className="mt-3 space-y-3">
                {section.body.map((p) => (
                  <p key={p} className="text-sm leading-relaxed text-navy-900/60">
                    {p}
                  </p>
                ))}
              </div>
            </ScrollReveal>
          ))}

          <ScrollReveal delay={0.2} className="rounded-2xl border border-navy-900/8 bg-blue-50/40 p-6 text-center">
            <p className="text-sm text-navy-900/70">
              Questions about an order or a specific device fit?{' '}
              <Link to="/contact" className="font-medium text-blue-600 hover:underline">
                Get in touch
              </Link>{' '}
              and we'll help.
            </p>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
