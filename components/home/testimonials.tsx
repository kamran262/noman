import { ArrowRight, EyeIcon } from "lucide-react";
import { CtaLink, Section, SectionHeading } from "@/components/site-ui";
import { ReviewWall } from "@/components/proof/review-wall";

export function Testimonials() {
  return (
    <Section className="bg-surface">
      <SectionHeading
        eyebrow="Client's Reviews"
        title="Trusted by Quran Academy Owners Worldwide"
        description="Real recommendations from academy owners we've helped grow — straight from our Facebook page."
      />

      <div className="mt-14">
        <ReviewWall />
      </div>

      <div className="mt-8 flex justify-center">
        <a
          href="https://www.facebook.com/nomangulistan0/reviews/?id=100064771309518&sk=reviews"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-primary/30 px-6 py-3 text-sm font-semibold text-heading transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white"
        >
          <EyeIcon className="size-4" aria-hidden="true" />
          See All Reviews on Facebook
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
      </div>
    </Section>
  );
}
