import { HomeHero } from '@/components/home/hero'
import { PainPoints } from '@/components/home/pain-points'
import { ServicesOverview } from '@/components/home/services-overview'
import { Proof } from '@/components/home/proof'
import { Process } from '@/components/home/process'
import { Testimonials } from '@/components/home/testimonials'
import { CtaBanner } from '@/components/cta-banner'

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <PainPoints />
      <ServicesOverview />
      <Proof />
      <Process />
      <Testimonials />
      <CtaBanner />
    </>
  )
}
