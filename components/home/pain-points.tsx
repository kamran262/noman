import { CheckCircle2, XCircle } from 'lucide-react'
import { Section, SectionHeading } from '@/components/site-ui'

const pitfalls = [
  'Boosted posts with no targeting strategy',
  'Cheap leads from the wrong countries',
  'Inquiries lost in an unorganised WhatsApp inbox',
  'Generic agency templates not built for Islamic education',
  'No visibility into real cost per admission',
]

const ecosystem = [
  'Parent-focused Meta campaigns for US, UK, AUS & Canada',
  'Qualifying forms that filter for serious families',
  'Automated WhatsApp routing straight to your admissions team',
  'Creatives and offers written for Muslim parents',
  'Transparent Ads Manager reporting every week',
]

export function PainPoints() {
  return (
    <Section className="bg-surface">
      <SectionHeading
        eyebrow="The Problem"
        title={
          <>
            Quran Academies Need A <span className="text-gold-gradient">Marketing System</span>, Not Just Ads
          </>
        }
        description="Running ads is easy. Turning ad spend into enrolled, paying students month after month requires a complete growth system."
      />

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-card p-8">
          <h3 className="text-xl font-bold">Standard Lead Generation</h3>
          <p className="mt-1 text-sm text-muted-foreground">Where most academies waste their budget</p>
          <ul className="mt-8 flex flex-col gap-4">
            {pitfalls.map((item) => (
              <li key={item} className="flex gap-3 text-muted-foreground">
                <XCircle className="mt-0.5 size-5 shrink-0 text-destructive" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative rounded-2xl border border-gold/40 bg-card p-8 shadow-[0_0_60px_-25px_rgba(255,215,0,0.5)]">
          <h3 className="text-xl font-bold text-gold">Our Growth Ecosystem</h3>
          <p className="mt-1 text-sm text-muted-foreground">Built exclusively for Quran academies</p>
          <ul className="mt-8 flex flex-col gap-4">
            {ecosystem.map((item) => (
              <li key={item} className="flex gap-3">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
