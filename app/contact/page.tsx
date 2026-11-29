import type { Metadata } from 'next'
import { Clock, MapPin, Phone } from 'lucide-react'
import { contact } from '@/lib/site-data'
import { PageHero, Section, WhatsAppIcon } from '@/components/site-ui'
import { ContactForm } from '@/components/contact-form'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Book a free 15-minute strategy call to grow your Quran academy with Meta Ads.',
}

const details = [
  { icon: Phone, label: 'Phone', value: contact.phoneDisplay, href: 'tel:+923400513529' },
  { icon: MapPin, label: 'Office', value: contact.address },
  { icon: Clock, label: 'Working Hours', value: contact.hours },
]

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumb="Contact Us"
        title={
          <>
            Let&apos;s Grow Your <span className="text-gold-gradient">Quran Academy</span>
          </>
        }
        description="Tell us about your academy and we'll send a custom growth plan to your WhatsApp."
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="flex flex-col gap-5 lg:col-span-2">
            <h2 className="text-2xl font-bold">Get In Touch</h2>
            <p className="text-muted-foreground">
              The fastest way to reach us is WhatsApp — we usually reply within an hour during working hours.
            </p>
            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-success/40 bg-success/10 p-5 transition hover:bg-success/15"
            >
              <span className="flex size-12 items-center justify-center rounded-xl bg-success text-black">
                <WhatsAppIcon className="size-6" />
              </span>
              <span className="flex flex-col">
                <span className="font-semibold">Chat on WhatsApp</span>
                <span className="text-sm text-muted-foreground">{contact.phoneLocal}</span>
              </span>
            </a>
            <ul className="flex flex-col gap-3">
              {details.map((d) => (
                <li key={d.label} className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gold/10 text-gold">
                    <d.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-xs uppercase tracking-wider text-muted-foreground">{d.label}</span>
                    {d.href ? (
                      <a href={d.href} className="font-semibold hover:text-gold">
                        {d.value}
                      </a>
                    ) : (
                      <span className="font-semibold">{d.value}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-gold/30 bg-card p-6 md:p-10 lg:col-span-3">
            <h2 className="text-2xl font-bold">Book Your Free Strategy Call</h2>
            <p className="mt-2 text-muted-foreground">Fill the form and we&apos;ll continue the conversation on WhatsApp.</p>
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  )
}
