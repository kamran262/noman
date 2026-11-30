import type { Metadata } from "next";
import {
  campaignStats,
  campaigns,
  formatCompactPKR,
  reviews,
} from "@/lib/site-data";
import { PageHero, Section, SectionHeading } from "@/components/site-ui";
import { PortfolioGrid } from "@/components/portfolio-grid";
import { SpendBreakdown } from "@/components/proof/spend-breakdown";
import { RecordHighlights } from "@/components/proof/record-highlights";
import { ReviewWall } from "@/components/proof/review-wall";
import { CtaBanner } from "@/components/cta-banner";

export const metadata: Metadata = {
  title: "Portfolio & Proof",
  description:
    "Verified Meta Ads results for Quran academies in the UK, US, Canada and Australia — 3 Crore+ spent in 4 months, real campaign numbers and client reviews.",
};

const heroStats = [
  {
    label: "Leads & WhatsApp chats",
    value: `${campaignStats.totalResults.toLocaleString()}+`,
  },
  {
    label: "Spent in last 4 months",
    value: `${formatCompactPKR(campaignStats.fourMonthSpend)}+`,
  },
  { label: "Verified campaigns", value: campaigns.length.toString() },
  { label: "Client recommendations", value: reviews.length.toString() },
];

export default function ProjectPage() {
  return (
    <>
      <PageHero
        crumb="Portfolio & Proof"
        title={
          <>
            The Results We Achieve{" "}
            <span className="text-gold-gradient">For Quran Academies.</span>
          </>
        }
        description="Real clients. Real spend. Real growth. Every number below is taken from Meta Ads Manager for academies we've run campaigns for."
        bgImageUrl="/images/portfolio-bg-image.png"
      >
        <dl className="mt-4 grid w-full max-w-4xl grid-cols-2 gap-3 md:grid-cols-4">
          {heroStats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col-reverse rounded-2xl border border-border bg-card px-5 py-4"
            >
              <dt className="text-xs uppercase tracking-wider text-muted-foreground">
                {s.label}
              </dt>
              <dd className="text-2xl font-extrabold text-gold-gradient md:text-3xl">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <Section className="bg-surface">
        <SpendBreakdown />
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Record Breakers"
          title={
            <>
              Our <span className="text-gold-gradient">Best Performing</span>{" "}
              Campaigns
            </>
          }
        />
        <div className="mt-12">
          <RecordHighlights />
        </div>
      </Section>

      <Section id="campaigns" className="pt-0 md:pt-0">
        <SectionHeading
          eyebrow="Campaign Library"
          title={
            <>
              Real Results.{" "}
              <span className="text-gold-gradient">Real Impact.</span>
            </>
          }
          description="Filter by country or objective to see how campaigns perform for academies like yours."
        />
        <div className="mt-12">
          <PortfolioGrid />
        </div>
      </Section>

      <Section id="reviews" className="bg-surface">
        <SectionHeading
          eyebrow="Client's Review"
          title={
            <>
              What Academy Owners{" "}
              <span className="text-gold-gradient">Say About Us</span>
            </>
          }
          description="Public recommendations left on our Facebook page by Quran academy owners."
        />
        <div className="mt-12">
          <ReviewWall />
        </div>
      </Section>

      <CtaBanner title="Want Results Like These For Your Academy?" />
    </>
  );
}
