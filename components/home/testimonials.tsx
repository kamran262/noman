import { ArrowRight } from 'lucide-react'
import { CtaLink, Section, SectionHeading } from '@/components/site-ui'
import { ReviewWall } from '@/components/proof/review-wall'

export function Testimonials() {
  return (
    <Section className="bg-surface">
      <SectionHeading
        eyebrow="Client's Review"
        title="Trusted by Quran Academy Owners Worldwide"
        description="Real recommendations from academy owners we've helped grow — straight from our Facebook page."
      />

      <div className="mt-14">
        <ReviewWall />
      </div>

      <div className="mt-8 flex justify-center">
        <CtaLink href="/project#reviews" variant="ghost">
          View All Proof
          <ArrowRight className="size-4" aria-hidden="true" />
        </CtaLink>
      </div>
    </Section>
  )
}
