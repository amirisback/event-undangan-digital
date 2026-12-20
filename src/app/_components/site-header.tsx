"use client";

import Link from "next/link";
import { useState } from "react";
import { buildPersonalizedPath } from "@/lib/guest";
import { CloseIcon, MenuIcon, TicketIcon } from "./icons";

interface SiteHeaderLabels {
  appName: string;
  speakers: string;
  rundown: string;
  tickets: string;
  venue: string;
  faq: string;
  rsvp: string;
  menu: string;
  close: string;
}

interface SiteHeaderProps {
  labels: SiteHeaderLabels;
  guestName?: string | null;
}

export function SiteHeader({ labels, guestName = null }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const rsvpHref = buildPersonalizedPath("/rsvp", guestName);
  const homeHref = buildPersonalizedPath("/", guestName);

  const navItems = [
    { href: `${homeHref}#pembicara`, label: labels.speakers },
    { href: `${homeHref}#rundown`, label: labels.rundown },
    { href: `${homeHref}#tiket`, label: labels.tickets },
    { href: `${homeHref}#lokasi`, label: labels.venue },
    { href: `${homeHref}#faq`, label: labels.faq },
  ];

  return (
    <header className="no-print sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href={homeHref}
          className="group flex items-center gap-2.5 text-sm font-bold tracking-tight text-foreground"
        >
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-xs font-extrabold tracking-tighter text-primary-foreground shadow-xs transition-transform group-hover:scale-105">
            TK
          </span>
          <span className="hidden sm:inline">{labels.appName}</span>
          <span className="sm:hidden">TKK 2027</span>
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-6 md:flex"
        >
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={rsvpHref}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-coral px-4 text-sm font-semibold text-coral-foreground shadow-xs transition-transform hover:opacity-95 active:scale-[0.98]"
          >
            <TicketIcon className="size-4" />
            <span>{labels.rsvp}</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? labels.close : labels.menu}
            className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-card text-foreground md:hidden"
          >
            {mobileOpen ? (
              <CloseIcon className="size-5" />
            ) : (
              <MenuIcon className="size-5" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Navigasi seluler"
          className="border-t border-border bg-card px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
