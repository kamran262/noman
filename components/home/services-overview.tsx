import Link from 'next/link'
import { ArrowUpRight, Filter, LayoutTemplate, MessageCircle, Megaphone } from 'lucide-react'
import { Section, SectionHeading } from '@/components/site-ui'

const services = [
  {
    icon: Megaphone,
    title: 'Meta Ads Management',
    description: 'Facebook & Instagram campaigns targeting Muslim parents in high-value international markets.',
  },
  {
    icon: Filter,
    title: 'Lead Qualifying Systems',
    description: 'Smart forms and questions that separate serious families from casual browsers.',
  },
  {
    icon: LayoutTemplate,
    title: 'High-Converting Landing Pages',
    description: 'Fast, trust-building pages designed to turn clicks into trial class bookings.',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp Lead Routing',
    description: 'Every inquiry delivered instantly to your admissions team with full lead context.',
  },
]

export function ServicesOverview() {
  return (
    <Section>
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          align="left"
          eyebrow="What We Do"
          title="A Complete Student Acquisition Engine"
          description="Four connected systems that work together to fill your classes."
        />
        <Link href="/service" className="flex items-center gap-1 text-sm font-semibold text-gold hover:underline">
          Explore all services
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <article
            key={s.title}
            className="group flex flex-col gap-5 rounded-2xl border border-border bg-card p-7 transition-colors hover:border-gold/50"
          >
            <div className="flex items-center justify-between">
              <span className="flex size-12 items-center justify-center rounded-xl bg-gold/10 text-gold transition-colors group-hover:bg-gold group-hover:text-primary-foreground">
                <s.icon className="size-6" aria-hidden="true" />
              </span>
              <span className="text-sm font-bold text-muted-foreground/50">0{i + 1}</span>
            </div>
            <h3 className="text-lg font-bold">{s.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{s.description}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
