import { ClipboardCheck, GraduationCap, Rocket, Workflow } from 'lucide-react'
import { Section, SectionHeading } from '@/components/site-ui'

const steps = [
  {
    icon: ClipboardCheck,
    title: 'Academy Audit & Offer Structuring',
    description: 'We review your pricing, trial offer, tutors and target market to build an offer parents say yes to.',
  },
  {
    icon: Rocket,
    title: 'High-Intent Meta Ad Campaign Setup',
    description: 'Campaigns, audiences and creatives built around diaspora parents actively seeking Quran classes.',
  },
  {
    icon: Workflow,
    title: 'Automated WhatsApp Lead Routing',
    description: 'Qualified inquiries flow straight into WhatsApp Business so your team responds in minutes.',
  },
  {
    icon: GraduationCap,
    title: 'Admission Conversion & Scale',
    description: 'We optimise cost per lead weekly and scale winning campaigns as your enrolments grow.',
  },
]

export function Process() {
  return (
    <Section>
      <SectionHeading
        eyebrow="How It Works"
        title="Our 4-Step Growth Methodology"
        description="A proven process refined across 1,000+ Quran academies."
      />

      <ol className="relative mt-16 grid gap-6 bg-[linear-gradient(90deg,transparent,rgba(255,215,0,0.4),transparent)] bg-[length:100%_1px] bg-[position:0_3.5rem] bg-no-repeat md:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <li key={step.title} className="relative flex flex-col gap-4 rounded-2xl border border-border bg-card p-7">
            <span className="bg-gold-gradient flex size-16 items-center justify-center rounded-2xl text-primary-foreground">
              <step.icon className="size-7" aria-hidden="true" />
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-gold">Step {i + 1}</span>
            <h3 className="text-lg font-bold">{step.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
