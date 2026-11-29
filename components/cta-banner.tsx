import { ArrowRight } from 'lucide-react'
import { contact } from '@/lib/site-data'
import { CtaLink, WhatsAppIcon } from '@/components/site-ui'

export function CtaBanner({
  title = 'Ready to Scale Your Quran Academy to 100+ Active Students?',
  description = 'Get a custom growth plan for your academy — target markets, budget, offer and funnel — in a free 15-minute call.',
}: {
  title?: string
  description?: string
}) {
  return (
    <section className="px-4 py-20">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-gold/30 bg-card px-6 py-16 text-center md:px-16 md:py-20">
        <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="absolute -top-32 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-gold/20 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-6">
          <h2 className="text-balance text-3xl font-extrabold tracking-tight md:text-5xl">{title}</h2>
          <p className="text-pretty text-lg text-muted-foreground">{description}</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <CtaLink href="/contact">
              Book Your 15-Minute Free Consultation Call
              <ArrowRight className="size-4" aria-hidden="true" />
            </CtaLink>
            <CtaLink href={contact.whatsappUrl} variant="ghost" external>
              <WhatsAppIcon className="size-4 text-success" />
              Message on WhatsApp
            </CtaLink>
          </div>
        </div>
      </div>
    </section>
  )
}
