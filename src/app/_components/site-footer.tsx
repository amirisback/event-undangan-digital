import Link from "next/link";
import { EVENT_DATA } from "@/lib/event-data";
import { CalendarIcon, MailIcon, MapPinIcon, PhoneIcon } from "./icons";

interface SiteFooterLabels {
  copyright: string;
  madeWith: string;
  organizerLabel: string;
  organizerName: string;
  quickLinksTitle: string;
  contactTitle: string;
  speakers: string;
  rundown: string;
  tickets: string;
  venue: string;
  rsvp: string;
}

interface SiteFooterProps {
  labels: SiteFooterLabels;
}

export function SiteFooter({ labels }: SiteFooterProps) {
  const year = new Date().getFullYear();
  const copyrightText = labels.copyright.replace("{year}", String(year));

  return (
    <footer className="no-print mt-auto border-t border-border bg-card/70">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-xs font-extrabold tracking-tighter text-primary-foreground">
                TK
              </span>
              <div>
                <p className="text-sm font-bold text-foreground">
                  {EVENT_DATA.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {labels.organizerLabel}: {labels.organizerName}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {EVENT_DATA.tagline}
            </p>
            <div className="mt-4 space-y-1.5 text-xs text-muted-foreground">
              <p className="flex items-center gap-2">
                <CalendarIcon className="size-4 text-primary" />
                <span>
                  {EVENT_DATA.dateDisplay} · {EVENT_DATA.timeDisplay}
                </span>
              </p>
              <p className="flex items-center gap-2">
                <MapPinIcon className="size-4 text-coral" />
                <span>{EVENT_DATA.venue.name}</span>
              </p>
            </div>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-bold tracking-wider text-foreground uppercase">
              {labels.quickLinksTitle}
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/#pembicara" className="hover:text-primary">
                  {labels.speakers}
                </Link>
              </li>
              <li>
                <Link href="/#rundown" className="hover:text-primary">
                  {labels.rundown}
                </Link>
              </li>
              <li>
                <Link href="/#tiket" className="hover:text-primary">
                  {labels.tickets}
                </Link>
              </li>
              <li>
                <Link href="/#lokasi" className="hover:text-primary">
                  {labels.venue}
                </Link>
              </li>
              <li>
                <Link href="/rsvp" className="hover:text-primary">
                  {labels.rsvp}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-bold tracking-wider text-foreground uppercase">
              {labels.contactTitle}
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <MailIcon className="size-4 text-primary" />
                <a
                  href={`mailto:${EVENT_DATA.contactEmail}`}
                  className="hover:text-primary"
                >
                  {EVENT_DATA.contactEmail}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <PhoneIcon className="size-4 text-coral" />
                <span>{EVENT_DATA.contactPhone}</span>
              </li>
            </ul>
            <div className="mt-5">
              <Link
                href="/tiket/TKK-2027-DEMO"
                className="inline-flex items-center rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                Lihat Contoh E-Ticket
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>{copyrightText}</p>
          <p>{labels.madeWith}</p>
        </div>
      </div>
    </footer>
  );
}
