"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { contact, navLinks } from "@/lib/site-data";

const whatsappHref = contact?.whatsappUrl ?? "https://wa.me/923400513529";

function NgMonogramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 46"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="ngGoldGrad"
          x1="8"
          y1="4"
          x2="54"
          y2="42"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="50%" stopColor="#EAB308" />
          <stop offset="100%" stopColor="#CA8A04" />
        </linearGradient>
      </defs>
      {/* Serif N */}
      <path
        d="M5 7H15.2L26.8 29.8V11.2C26.8 8.4 25.4 7.3 22.8 7V6H33.5V7C30.8 7.3 29.5 8.4 29.5 11.2V40H27.6L14.2 13.6V35.2C14.2 38 15.6 39.2 18.4 39.5V40.5H7.2V39.5C9.8 39.2 11.2 38 11.2 35.2V11.2C11.2 8.4 9.6 7.3 5 7Z"
        fill="url(#ngGoldGrad)"
      />
      {/* Interlocking Serif G */}
      <path
        d="M42.5 11.5C35.2 11.5 29.8 17.2 29.8 25.6C29.8 34.4 35.6 40.5 43.8 40.5C47.5 40.5 50.8 39.3 53.2 37.3V28.4C53.2 26.3 54.4 25.3 56.8 25V24H44.6V25C47.2 25.3 48.5 26.3 48.5 28.4V36.8C47.1 37.4 45.6 37.7 44 37.7C38.4 37.7 34.8 32.8 34.8 25.6C34.8 18.6 38.2 14.3 43.2 14.3C46.9 14.3 49.4 16.5 50.6 20.1H51.8L51.3 12.2C48.8 11.7 45.7 11.5 42.5 11.5Z"
        fill="url(#ngGoldGrad)"
      />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.82 11.82 0 0 0 12.07 0C5.5 0 .16 5.34.16 11.91c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.88 11.88 0 0 0 5.77 1.47h.01c6.57 0 11.91-5.34 11.91-11.91 0-3.18-1.24-6.17-3.47-8.43ZM12.08 21.8a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.85 9.85 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.89-9.9 9.89Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.5s1.07 2.9 1.22 3.1c.15.2 2.11 3.22 5.11 4.52.71.31 1.27.49 1.7.63.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M13.5 22v-8.2h2.76l.41-3.2H13.5V8.56c0-.93.26-1.56 1.59-1.56h1.7V4.14c-.29-.04-1.3-.13-2.48-.13-2.45 0-4.13 1.5-4.13 4.25v2.34H7.4v3.2h2.78V22h3.32Z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const socialLinks = [
  {
    name: "WhatsApp",
    href: whatsappHref,
    icon: WhatsAppIcon,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/nomangulistan0",
    icon: FacebookIcon,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/nomangulistan",
    icon: InstagramIcon,
  },
];

export function Logo() {
  return (
    <Link
      href="/"
      className="group flex items-center gap-3.5"
      aria-label="Noman Gulistan home"
    >
      <NgMonogramIcon className="h-10 w-auto shrink-0 transition-transform duration-300 group-hover:scale-105" />
      <span className="h-9 w-px shrink-0 bg-zinc-700/80" aria-hidden="true" />
      <span className="flex flex-col leading-tight">
        <span className="text-lg font-semibold tracking-tight text-white sm:text-xl">
          Noman Gulistan
        </span>
        <span className="text-xs font-medium tracking-wide text-amber-400">
          Quran Academies Marketing Specialist
        </span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                      active
                        ? "text-gold"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          {socialLinks.map(({ name, href, icon: Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Chat with Noman Gulistan on ${name}`}
              className="flex size-10 items-center justify-center rounded-full border border-gold/35 bg-card/80 text-gold shadow-[0_0_18px_-8px_rgba(255,215,0,0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:bg-gold/15 hover:text-amber-300"
            >
              <Icon className="size-4" />
            </a>
          ))}
        </div>

        <button
          type="button"
          className="flex size-10 items-center justify-center rounded-lg border border-border lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-border bg-background px-4 pb-6 lg:hidden"
        >
          <ul className="flex flex-col py-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className={cn(
                    "block border-b border-border py-3 font-medium",
                    pathname === link.href ? "text-gold" : "text-foreground",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center gap-2.5">
            {socialLinks.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Chat with Noman Gulistan on ${name}`}
                className="flex flex-1 items-center justify-center gap-2 rounded-full border border-gold/40 bg-card py-2.5 text-sm font-semibold text-gold transition-colors hover:bg-gold/10"
              >
                <Icon className="size-4" />
                <span>{name}</span>
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
