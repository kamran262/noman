import { ArrowRight } from 'lucide-react'
import { campaigns, campaignStats, formatCompactPKR } from '@/lib/site-data'
import { CampaignCard, campaignKey } from '@/components/campaign-card'
import { CtaLink, Section, SectionHeading } from '@/components/site-ui'
import { RecordHighlights } from '@/components/proof/record-highlights'

const featured = [...campaigns].sort((a, b) => b.results - a.results).slice(0, 4)

export function Proof() {
  return (
    <Section className="bg-surface">
      <SectionHeading
        eyebrow="Verified Results"
        title={
          <>
            REAL RESULTS. <span className="text-gold-gradient">REAL IMPACT</span> FOR QURAN ACADEMIES.
          </>
        }
        description={`${formatCompactPKR(campaignStats.fourMonthSpend)}+ spent on Meta Ads in the last 4 months alone — ${campaignStats.totalResults.toLocaleString()}+ leads and WhatsApp conversations for academies in the UK, US, Canada and Australia.`}
      />

      <div className="mt-14">
        <RecordHighlights />
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((c) => (
          <CampaignCard key={campaignKey(c)} campaign={c} compact />
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <CtaLink href="/project" variant="ghost">
          See All {campaigns.length} Campaigns
          <ArrowRight className="size-4" aria-hidden="true" />
        </CtaLink>
      </div>
    </Section>
  )
}
