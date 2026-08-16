import PageHero from '../components/PageHero'
import ScrollReveal from '../components/ScrollReveal'
import { usePageTitle } from '../hooks/usePageTitle'

const SECTIONS = [
  {
    title: '1. Information we collect',
    body: 'When you join our waitlist, use the contact form, or interact with the cart, we may collect your name, email address, and the message or order details you provide. We do not collect payment information, since checkout is not yet live.',
  },
  {
    title: '2. How we use your information',
    body: 'We use the information you provide to respond to inquiries, notify you about product launch and availability, and improve the Site. We do not sell your personal information to third parties.',
  },
  {
    title: '3. Cart and local storage',
    body: 'Items you add to your cart are stored locally in your browser (via localStorage) so your selections persist between visits. This data stays on your device and is not transmitted to our servers unless you submit a form.',
  },
  {
    title: '4. Cookies and analytics',
    body: 'We may use basic, privacy-respecting analytics to understand how visitors use the Site. You can control cookies through your browser settings at any time.',
  },
  {
    title: '5. Data retention',
    body: 'We retain waitlist and contact form submissions only as long as necessary to respond to you and to notify you about product availability, unless you ask us to delete your information sooner.',
  },
  {
    title: '6. Your rights',
    body: 'You may request access to, correction of, or deletion of your personal information at any time by emailing hello@lensvisionpro.com.',
  },
  {
    title: '7. Changes to this policy',
    body: 'We may update this Privacy Policy as the Site and product evolve. Material changes will be reflected by updating the date below.',
  },
]

export default function Privacy() {
  usePageTitle('Privacy Policy', 'Privacy Policy for lensvisionpro.com.')

  return (
    <div>
      <PageHero eyebrow="Legal" title="Privacy Policy" subtitle="Last updated August 2026." />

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
