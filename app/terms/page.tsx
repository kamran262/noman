import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal-page'

export const metadata: Metadata = { title: 'Terms of Service' }

const sections = [
  {
    heading: 'Services',
    body: 'We provide Meta Ads management, landing pages, lead routing and related marketing services for Quran academies as agreed in each proposal.',
  },
  {
    heading: 'Ad Spend',
    body: 'Advertising budgets are paid directly to Meta by the client and are separate from our management fees.',
  },
  {
    heading: 'Results',
    body: 'Past campaign results are shown for illustration and do not guarantee future performance. Results depend on budget, offer, market and follow-up.',
  },
  {
    heading: 'Cancellation',
    body: 'Either party may end the engagement with 15 days written notice. Fees for work already completed remain payable.',
  },
]

export default function TermsPage() {
  return <LegalPage title="Terms of Service" updated="November 2026" sections={sections} />
}
