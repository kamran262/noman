import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal-page'

export const metadata: Metadata = { title: 'Privacy Policy' }

const sections = [
  {
    heading: 'Information We Collect',
    body: 'When you contact us we collect the details you share, such as your name, academy name, target market, budget and WhatsApp number. We do not sell this information.',
  },
  {
    heading: 'How We Use Your Information',
    body: 'We use your information only to respond to your inquiry, prepare a growth proposal and deliver the services you request.',
  },
  {
    heading: 'Advertising Data',
    body: 'When managing campaigns on your behalf we access Meta Ads Manager data under your account permissions. This data is used solely for optimisation and reporting.',
  },
  {
    heading: 'Your Rights',
    body: 'You may request access to, correction of, or deletion of your personal data at any time by contacting us on WhatsApp.',
  },
]

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" updated="November 2026" sections={sections} />
}
