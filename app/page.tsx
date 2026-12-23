import { HomeHero } from "@/components/home/hero";
import { PainPoints } from "@/components/home/pain-points";
import { ServicesOverview } from "@/components/home/services-overview";
import { Proof } from "@/components/home/proof";
import { Process } from "@/components/home/process";
import { Testimonials } from "@/components/home/testimonials";
import { CtaBanner } from "@/components/cta-banner";
import { AcademiesMarquee } from "@/components/academies-marquee";
import { EvidenceCarouselSection } from "@/components/evidence-carousel-section";
import { ProofComparisonView } from "@/components/ProofComparisonView";
import { ScreenshotProofGallery } from "@/components/ScreenshotProofGallery";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <AcademiesMarquee />
      <PainPoints />
      <ServicesOverview />
      <ScreenshotProofGallery />
      <Proof />
      <Process />
      <Testimonials />
      <CtaBanner />
    </>
  );
}
