"use client";

import { useState } from "react";
import type { Metadata } from "next";
import { ChevronDown, Clock, HelpCircle, MapPin, Phone } from "lucide-react";
import { contact } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { PageHero, Section, WhatsAppIcon } from "@/components/site-ui";
import { ContactForm } from "@/components/contact-form";

const details = [
  {
    icon: Phone,
    label: "Phone",
    value: contact.phoneDisplay,
    href: "tel:+923400513529",
  },
  { icon: MapPin, label: "Office", value: contact.address },
  { icon: Clock, label: "Working Hours", value: contact.hours },
];

const faqs = [
  {
    question: "How does the free 15-minute strategy call work?",
    answer:
      "We review your academy's current student capacity, target countries (such as the UK, US, Canada, or Australia), and lead-handling workflow, then map out a clear Meta Ads and WhatsApp funnel plan with no obligation.",
  },
  {
    question: "How quickly will I get a reply after submitting the form?",
    answer:
      "We follow up directly on WhatsApp—usually within an hour during working hours (Monday to Saturday, 09:00 – 17:00 PKT). For urgent questions, you can tap the WhatsApp button on the left right away.",
  },
  {
    question: "Do you set up WhatsApp lead routing and trial class booking?",
    answer:
      "Yes. Campaigns are structured to route interested parents straight into WhatsApp conversations with clear qualification and trial-booking steps so your team or teachers can convert them smoothly.",
  },
  {
    question: "Which countries and Quran programs do your campaigns target?",
    answer:
      "Most campaigns target overseas Muslim families in English-speaking regions—including the UK, USA, Canada, Australia, and Europe—for 1-on-1 Tajweed, Noorani Qaida, Hifz, Quran reading, and Arabic courses.",
  },
  {
    question: "What should I have ready before we start running ads?",
    answer:
      "Having an active WhatsApp business number for admissions, clear trial-class availability, and a realistic monthly ad budget is ideal. If your landing page or offer messaging needs tightening, we can advise on that during onboarding.",
  },
  {
    question: "Can new or small Quran academies work with you?",
    answer:
      "Yes. Whether you are onboarding your first batch of international students or scaling an established multi-teacher academy, we tailor the campaign structure and daily lead volume to match your teaching capacity.",
  },
];

function ContactFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section className="border-t border-border/80 bg-surface/40">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold">
            <HelpCircle className="size-3.5" aria-hidden="true" />
            <span>Common Questions</span>
          </div>

          <h2 className="text-balance text-3xl font-extrabold tracking-tight md:text-4xl">
            Frequently Asked{" "}
            <span className="text-gold-gradient">Questions</span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
            Quick answers about strategy calls, WhatsApp lead routing, and
            growing an online Quran academy with Meta Ads.
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-3">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `contact-faq-panel-${idx}`;

            return (
              <div
                key={item.question}
                className={cn(
                  "overflow-hidden rounded-2xl border bg-card transition-colors duration-300",
                  isOpen
                    ? "border-gold/50 shadow-[0_10px_35px_-18px_rgba(250,204,21,0.35)]"
                    : "border-border hover:border-gold/35",
                )}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left md:px-6 md:py-5"
                >
                  <span
                    className={cn(
                      "text-base font-semibold leading-snug transition-colors md:text-lg",
                      isOpen ? "text-gold" : "text-foreground",
                    )}
                  >
                    {item.question}
                  </span>

                  <span
                    className={cn(
                      "flex size-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                      isOpen
                        ? "rotate-180 border-gold bg-gold text-black"
                        : "border-border bg-background/60 text-gold",
                    )}
                  >
                    <ChevronDown className="size-4" aria-hidden="true" />
                  </span>
                </button>

                <div
                  id={panelId}
                  className={cn(
                    "grid transition-all duration-300 ease-in-out",
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="border-t border-border/60 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-muted-foreground md:px-6 md:text-base">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumb="Contact Us"
        title={
          <>
            Let&apos;s Grow Your{" "}
            <span className="text-gold-gradient">Quran Academy</span>
          </>
        }
        description="Tell us about your academy and we'll send a custom growth plan to your WhatsApp."
        bgImageUrl="/images/contact-bg-image.png"
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="flex flex-col gap-5 lg:col-span-2">
            <h2 className="text-2xl font-bold">Get In Touch</h2>
            <p className="text-muted-foreground">
              The fastest way to reach us is WhatsApp — we usually reply within
              an hour during working hours.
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
                <span className="text-sm text-muted-foreground">
                  {contact.phoneLocal}
                </span>
              </span>
            </a>
            <ul className="flex flex-col gap-3">
              {details.map((d) => (
                <li
                  key={d.label}
                  className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5"
                >
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gold/10 text-gold">
                    <d.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-xs uppercase tracking-wider text-muted-foreground">
                      {d.label}
                    </span>
                    {d.href ? (
                      <a
                        href={d.href}
                        className="font-semibold hover:text-gold"
                      >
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
            <p className="mt-2 text-muted-foreground">
              Fill the form and we&apos;ll continue the conversation on
              WhatsApp.
            </p>
            <ContactForm />
          </div>
        </div>
      </Section>

      <ContactFaqSection />
    </>
  );
}
