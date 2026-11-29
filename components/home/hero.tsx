import Image from 'next/image'
import { ArrowRight, TrendingUp } from 'lucide-react'
import { heroMetrics } from '@/lib/site-data'
import { CtaLink, Eyebrow } from '@/components/site-ui'

export function HomeHero() {
  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-32 md:pt-40">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" aria-hidden="true" />
      <div className="absolute -top-20 right-0 h-96 w-96 rounded-full bg-gold/10 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <div className="flex flex-col items-start gap-7">
          <Eyebrow>Quran Academy Growth Specialist</Eyebrow>
          <h1 className="text-balance text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl xl:text-7xl">
            GROWING QURAN ACADEMIES TO <span className="text-gold-gradient">UNLOCK THEIR FULL POTENTIAL.</span>
          </h1>
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Turn your academy into a consistent source of new international students with data-driven Meta Ads strategies.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <CtaLink href="/contact">
              Get a Free Strategy Call
              <ArrowRight className="size-4" aria-hidden="true" />
            </CtaLink>
            <CtaLink href="/project" variant="ghost">
              View Live Case Studies
            </CtaLink>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-gold/25">
            <Image
              src="/images/hero-dashboard.png"
              alt="Laptop showing a Meta Ads analytics dashboard beside an open Quran"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" aria-hidden="true" />
          </div>
          <div className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl border border-border bg-card/95 p-4 backdrop-blur md:-left-6">
            <span className="flex size-11 items-center justify-center rounded-xl bg-success/15 text-success">
              <TrendingUp className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs text-muted-foreground">Al Mustafa (UK) · Active</p>
              <p className="font-bold">674 Leads @ PKR 896 CPL</p>
            </div>
          </div>
        </div>
      </div>

      <dl className="relative mx-auto mt-20 grid max-w-7xl grid-cols-1 overflow-hidden rounded-2xl border border-border bg-card sm:grid-cols-3">
        {heroMetrics.map((m) => (
          <div key={m.label} className="flex flex-col-reverse items-center gap-1 border-border px-6 py-8 text-center sm:border-l sm:first:border-l-0 [&:not(:first-child)]:border-t sm:[&:not(:first-child)]:border-t-0">
            <dt className="text-sm font-medium uppercase tracking-wider text-muted-foreground">{m.label}</dt>
            <dd className="text-4xl font-extrabold tracking-tight text-gold-gradient md:text-5xl">{m.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
