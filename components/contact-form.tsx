'use client'

import { ArrowRight } from 'lucide-react'
import { contact } from '@/lib/site-data'

const fieldClass =
  'w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30'

export function ContactForm() {
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const message = [
      'Assalamu Alaikum! I would like a free strategy call.',
      `Name: ${data.get('name')}`,
      `Academy: ${data.get('academy')}`,
      `Target Market: ${data.get('market')}`,
      `Monthly Budget: ${data.get('budget')}`,
      data.get('message') ? `Details: ${data.get('message')}` : '',
    ]
      .filter(Boolean)
      .join('\n')
    window.open(`${contact.whatsappUrl}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="text-sm font-medium">
          Your Name
        </label>
        <input id="name" name="name" required autoComplete="name" placeholder="Ahmed Khan" className={fieldClass} />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="academy" className="text-sm font-medium">
          Academy Name
        </label>
        <input id="academy" name="academy" required placeholder="Noor Quran Academy" className={fieldClass} />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="market" className="text-sm font-medium">
          Target Market
        </label>
        <select id="market" name="market" required defaultValue="" className={fieldClass}>
          <option value="" disabled>
            Select a market
          </option>
          <option>United Kingdom</option>
          <option>United States</option>
          <option>Australia / New Zealand</option>
          <option>Canada</option>
          <option>Multiple Markets</option>
        </select>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="budget" className="text-sm font-medium">
          Monthly Ad Budget
        </label>
        <select id="budget" name="budget" required defaultValue="" className={fieldClass}>
          <option value="" disabled>
            Select a budget
          </option>
          <option>Under PKR 100K</option>
          <option>PKR 100K – 300K</option>
          <option>PKR 300K – 700K</option>
          <option>PKR 700K+</option>
        </select>
      </div>
      <div className="flex flex-col gap-2 sm:col-span-2">
        <label htmlFor="message" className="text-sm font-medium">
          Tell us about your academy <span className="text-muted-foreground">(optional)</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Current students, goals, challenges..."
          className={fieldClass}
        />
      </div>
      <button
        type="submit"
        className="bg-gold-gradient flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-primary-foreground transition hover:brightness-110 sm:col-span-2"
      >
        Send via WhatsApp
        <ArrowRight className="size-4" aria-hidden="true" />
      </button>
    </form>
  )
}
