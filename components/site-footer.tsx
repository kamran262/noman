import Link from "next/link";
import { Clock, MapPin, Phone } from "lucide-react";
import { contact, navLinks } from "@/lib/site-data";
import { Logo } from "@/components/site-header";
import { WhatsAppIcon } from "@/components/site-ui";

const footerServices = [
  "Meta Ads Management",
  "WhatsApp Lead Routing",
  "Landing Page Development",
  "Lead Qualifying Systems",
  "Brand & Creative Design",
  "ROI Reporting",
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface px-4">
      <div className="mx-auto grid max-w-7xl gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-5">
          <Logo />
          <p className="text-sm leading-relaxed text-muted-foreground">
            Helping Quran academies across the US, UK, Australia and Canada get
            a predictable flow of new international students with data-driven
            Meta Ads and WhatsApp funnels.
          </p>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-gold">
            Quick Links
          </h3>
          <ul className="flex flex-col gap-3 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-gold">
            Core Services
          </h3>
          <ul className="flex flex-col gap-3 text-sm">
            {footerServices.map((s) => (
              <li key={s}>
                <Link
                  href="/service"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-gold">
            Get In Touch
          </h3>
          <ul className="flex flex-col gap-4 text-sm text-muted-foreground">
            <li className="flex gap-3">
              <MapPin
                className="size-5 shrink-0 text-gold"
                aria-hidden="true"
              />
              {contact.address}
            </li>
            <li className="flex gap-3">
              <Phone className="size-5 shrink-0 text-gold" aria-hidden="true" />
              <a href="tel:+923400513529" className="hover:text-foreground">
                {contact.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="size-5 shrink-0 text-gold" aria-hidden="true" />
              {contact.hours}
            </li>
            <li>
              <a
                href={contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-success px-4 py-2 font-semibold text-black transition hover:brightness-110"
              >
                <WhatsAppIcon className="size-4" />
                Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col gap-4 border-t border-border py-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
        <p>
          &copy; {new Date().getFullYear()} Noman Gulistan. All rights reserved.
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <Link href="/privacy" className="hover:text-foreground">
              Privacy Policy
            </Link>
          </li>
          <li>
            <Link href="/terms" className="hover:text-foreground">
              Terms of Service
            </Link>
          </li>
        </ul>
      </div>
      <p className="mx-auto max-w-7xl pb-8 text-[11px] leading-relaxed text-muted-foreground/70">
        Meta Ads Disclaimer: This site is not a part of the Facebook or
        Instagram website or Meta Platforms, Inc. Additionally, this site is not
        endorsed by Meta in any way. Facebook and Instagram are trademarks of
        Meta Platforms, Inc. Results shown are from past campaigns and are not a
        guarantee of future performance.
      </p>
    </footer>
  );
}
