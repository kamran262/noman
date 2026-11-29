'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { contact, navLinks } from '@/lib/site-data'
import { WhatsAppIcon } from '@/components/site-ui'

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="Noman Gulistan home">
      <span className="bg-gold-gradient flex size-10 items-center justify-center rounded-lg text-lg font-extrabold text-primary-foreground">
        NG
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-base font-bold tracking-tight">Noman Gulistan</span>
        <span className="text-[11px] font-medium uppercase tracking-wider text-gold">Quran Academy Growth Specialist</span>
      </span>
    </Link>
  )
}

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => {
              const active = pathname === link.href
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'rounded-full px-4 py-2 text-sm font-medium transition-colors',
                      active ? 'text-gold' : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full border border-gold/50 px-4 py-2.5 text-sm font-semibold text-gold shadow-[0_0_20px_-6px_rgba(255,215,0,0.7)] transition-colors hover:bg-gold/10"
          >
            <WhatsAppIcon className="size-4" />
            {contact.phoneLocal}
          </a>
          <Link
            href="/contact"
            className="bg-gold-gradient rounded-full px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
          >
            Get Free Strategy Call
          </Link>
        </div>

        <button
          type="button"
          className="flex size-10 items-center justify-center rounded-lg border border-border lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-border bg-background px-4 pb-6 lg:hidden">
          <ul className="flex flex-col py-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={pathname === link.href ? 'page' : undefined}
                  className={cn(
                    'block border-b border-border py-3 font-medium',
                    pathname === link.href ? 'text-gold' : 'text-foreground',
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-3">
            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full border border-gold/50 py-3 text-sm font-semibold text-gold"
            >
              <WhatsAppIcon className="size-4" />
              WhatsApp {contact.phoneLocal}
            </a>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="bg-gold-gradient rounded-full py-3 text-center text-sm font-semibold text-primary-foreground"
            >
              Get Free Strategy Call
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}
