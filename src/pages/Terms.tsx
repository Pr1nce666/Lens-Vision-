import PageHero from '../components/PageHero'
import ScrollReveal from '../components/ScrollReveal'
import { usePageTitle } from '../hooks/usePageTitle'

const SECTIONS = [
  {
    title: '1. Acceptance of terms',
    body: 'By accessing or using lensvisionpro.com (the "Site"), operated by Lens Vision LLC ("Lens Vision," "we," "us"), you agree to be bound by these Terms of Service. If you do not agree, please do not use the Site.',
  },
  {
    title: '2. Products and pricing',
    body: 'Lens Vision Pro is currently in a pre-launch, patent-pending stage. Product availability, specifications, and pricing shown on the Site are subject to change without notice until an order is placed through a live checkout.',
  },
  {
    title: '3. Intellectual property',
    body: 'All content on the Site — including text, graphics, logos, and the underlying optical magnification technology (provisional patent filed with the USPTO on 07/15/2026) — is the property of Lens Vision LLC and may not be reproduced without permission.',
  },
  {
    title: '4. Waitlist and cart',
    body: 'Joining the waitlist or adding items to your cart does not constitute a purchase or a binding order. No payment is collected until a live checkout is available and you complete a transaction.',
  },
  {
    title: '5. Limitation of liability',
    body: 'The Site and its content are provided "as is" without warranties of any kind. To the fullest extent permitted by law, Lens Vision LLC is not liable for any indirect, incidental, or consequential damages arising from use of the Site.',
  },
  {
    title: '6. Changes to these terms',
    body: 'We may update these Terms of Service from time to time. Continued use of the Site after changes are posted constitutes acceptance of the revised terms.',
  },
  {
    title: '7. Contact',
    body: 'Questions about these terms can be sent to hello@lensvisionpro.com.',
  },
]

export default function Terms() {
  usePageTitle('Terms of Service', 'Terms of Service for lensvisionpro.com.')

  return (
    <div>
      <PageHero eyebrow="Legal" title="Terms of Service" subtitle="Last updated August 2026." />

      <section className="bg-white py-20 sm:py-24">
        <div className="container-px mx-auto max-w-3xl space-y-10">
          {SECTIONS.map((section, i) => (
            <ScrollReveal key={section.title} delay={Math.min(i * 0.04, 0.3)}>
              <h2 className="font-display text-lg font-bold text-navy-900">{section.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-navy-900/60">{section.body}</p>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  )
}
