import type { Metadata } from "next";
import {
  BarChart3,
  Check,
  Filter,
  LayoutTemplate,
  MessageCircle,
  Megaphone,
  Palette,
} from "lucide-react";
import { PageHero, Section, SectionHeading } from "@/components/site-ui";
import { CtaBanner } from "@/components/cta-banner";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Meta Ads management, lead qualifying, landing pages, WhatsApp routing, creatives and reporting for Quran academies.",
};

const services = [
  {
    icon: Megaphone,
    title: "Meta Ads Management",
    text: "Full-funnel Facebook & Instagram campaigns targeting Muslim parents in the UK, US, Australia and Canada.",
    points: [
      "Audience research & targeting",
      "Campaign structure & budgeting",
      "Weekly optimisation & scaling",
    ],
  },
  {
    icon: Filter,
    title: "Lead Qualifying Systems",
    text: "Instant forms and pre-qualifying questions that filter out low-intent inquiries before they reach you.",
    points: [
      "Custom lead form questions",
      "Country & age filters",
      "Higher-intent trial bookings",
    ],
  },
  {
    icon: LayoutTemplate,
    title: "Landing Page Development",
    text: "Fast, mobile-first landing pages that build trust with parents and convert clicks into trial classes.",
    points: [
      "Conversion-focused copy",
      "Tutor & testimonial sections",
      "Pixel & Conversions API setup",
    ],
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Lead Routing",
    text: "Every lead delivered instantly to your admissions team on WhatsApp Business with full context.",
    points: [
      "Click-to-WhatsApp campaigns",
      "Auto-replies & greeting flows",
      "Team inbox organisation",
    ],
  },
  {
    icon: Palette,
    title: "Brand & Creative Design",
    text: "Scroll-stopping ad creatives, videos and copy written specifically for Muslim families.",
    points: [
      "Static & video ad creatives",
      "Offer & hook testing",
      "Seasonal Ramadan campaigns",
    ],
  },
  {
    icon: BarChart3,
    title: "ROI Reporting",
    text: "Clear weekly reports showing spend, cost per lead and real admissions — straight from Ads Manager.",
    points: [
      "Weekly performance reports",
      "Cost per admission tracking",
      "Monthly strategy calls",
    ],
  },
];

export default function ServicePage() {
  return (
    <>
      <PageHero
        crumb="Services"
        title={
          <>
            Everything Your Academy Needs To{" "}
            <span className="text-gold-gradient">Enrol More Students</span>
          </>
        }
        description="A complete growth ecosystem — from the first ad impression to the confirmed admission."
        bgImageUrl="/images/services-bg-image.png"
      />

      <Section>
        <SectionHeading
          eyebrow="Our Services"
          title="Six Systems. One Goal: More Admissions."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.title}
              className="group flex flex-col gap-5 rounded-2xl border border-border bg-card p-8 transition-colors hover:border-gold/50"
            >
              <span className="flex size-14 items-center justify-center rounded-2xl bg-gold/10 text-gold transition-colors group-hover:bg-gold group-hover:text-primary-foreground">
                <s.icon className="size-7" aria-hidden="true" />
              </span>
              <h2 className="text-xl font-bold">{s.title}</h2>
              <p className="leading-relaxed text-muted-foreground">{s.text}</p>
              <ul className="mt-auto flex flex-col gap-2.5 border-t border-border pt-5">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm">
                    <Check
                      className="size-4 shrink-0 text-success"
                      aria-hidden="true"
                    />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <CtaBanner
        title="Not Sure Which Service You Need?"
        description="Book a free call and we'll map out the exact system your academy needs to grow."
      />
    </>
  );
}
