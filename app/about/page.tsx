import type { Metadata } from "next";
import Image from "next/image";
import {
  Award,
  Globe2,
  HeartHandshake,
  LineChart,
  Target,
  Users,
} from "lucide-react";
import { heroMetrics } from "@/lib/site-data";
import { PageHero, Section, SectionHeading } from "@/components/site-ui";
import { CtaBanner } from "@/components/cta-banner";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet Noman Gulistan — a Meta Ads specialist with 8+ years helping Quran academies acquire international students.",
};

const values = [
  {
    icon: Target,
    title: "Niche Focus",
    text: "We only work with Quran and Islamic education academies. Every campaign builds on what already works.",
  },
  {
    icon: LineChart,
    title: "Data Over Guesswork",
    text: "Every decision is backed by Ads Manager data — cost per lead, cost per admission and lifetime value.",
  },
  {
    icon: HeartHandshake,
    title: "Honest Partnership",
    text: "Transparent reporting, realistic expectations and no lock-in contracts. We grow when you grow.",
  },
];

const markets = [
  "United Kingdom",
  "United States",
  "Australia",
  "New Zealand",
  "Canada",
  "Europe",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About Us"
        title={
          <>
            The Growth Partner Behind{" "}
            <span className="text-gold-gradient">1,000+ Quran Academies</span>
          </>
        }
        description="We help Quran academies turn Meta Ads into a predictable, scalable source of new international students."
        bgImageUrl="images/about-hero-bg.png"
      />

      <Section>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-gold/25">
            <Image
              src="/images/about-workspace.png"
              alt="Marketing workspace with analytics on screen and Islamic decor"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-6">
            <SectionHeading
              align="left"
              eyebrow="Our Story"
              title="Built By A Specialist, For Quran Academies"
            />
            <p className="leading-relaxed text-muted-foreground">
              Noman Gulistan started running Meta Ads over 8 years ago and
              quickly saw that Quran academies faced a unique challenge:
              reaching Muslim parents abroad who want trusted, qualified
              teachers for their children — without wasting budget on the wrong
              audience.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Since then we have worked with more than 1,000 academies and
              managed over 15 Crore PKR in ad spend, building a system of
              targeting, creatives, qualifying forms and WhatsApp routing that
              consistently turns ads into admissions.
            </p>
            <dl className="mt-2 grid grid-cols-3 gap-4">
              {heroMetrics.map((m) => (
                <div
                  key={m.label}
                  className="flex flex-col-reverse gap-1 rounded-xl border border-border bg-card p-4"
                >
                  <dt className="text-xs text-muted-foreground">{m.label}</dt>
                  <dd className="text-2xl font-extrabold text-gold-gradient">
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <Section className="bg-surface">
        <SectionHeading eyebrow="Our Values" title="What Makes Us Different" />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {values.map((v) => (
            <article
              key={v.title}
              className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-8"
            >
              <span className="flex size-12 items-center justify-center rounded-xl bg-gold/10 text-gold">
                <v.icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="text-xl font-bold">{v.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{v.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <SectionHeading
              align="left"
              eyebrow="Global Reach"
              title="Targeting The Markets That Matter"
              description="We focus your budget on high-value diaspora markets where parents actively invest in online Quran education."
            />
            <ul className="grid grid-cols-2 gap-3">
              {markets.map((m) => (
                <li
                  key={m}
                  className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium"
                >
                  <Globe2 className="size-4 text-gold" aria-hidden="true" />
                  {m}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-6 pt-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <Award className="size-5 text-gold" aria-hidden="true" /> Meta
                Ads Specialist
              </span>
              <span className="flex items-center gap-2">
                <Users className="size-5 text-gold" aria-hidden="true" />{" "}
                Dedicated Account Support
              </span>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-gold/25">
            <Image
              src="/images/targeting.png"
              alt="World map highlighting targeted audiences in the UK, US, Australia and Canada"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      <CtaBanner />
    </>
  );
}
