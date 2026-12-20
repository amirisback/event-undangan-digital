import type { Metadata } from "next";
import Link from "next/link";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generatePageSeo } from "@/lib/seo";
import { EticketCard } from "../../_components/eticket-card";
import { ArrowLeftIcon } from "../../_components/icons";
import { SiteFooter } from "../../_components/site-footer";
import { SiteHeader } from "../../_components/site-header";

interface TicketPageProps {
  params: Promise<{ kode: string }>;
}

export async function generateMetadata({
  params,
}: TicketPageProps): Promise<Metadata> {
  const { locale, dict } = await getCurrentDictionary();
  const { kode } = await params;
  const safeCode = decodeURIComponent(kode).toUpperCase();

  return generatePageSeo({
    title: `${dict.ticket.metaTitle} ${safeCode}`,
    description: dict.ticket.metaDescription,
    locale,
    pathname: `/tiket/${encodeURIComponent(safeCode)}`,
    noIndex: true,
  });
}

export default async function TicketPage({ params }: TicketPageProps) {
  const { dict } = await getCurrentDictionary();
  const { kode } = await params;
  const decodedCode = decodeURIComponent(kode);

  return (
    <div className="flex min-h-full flex-col bg-background text-foreground">
      <SiteHeader
        labels={{
          appName: dict.common.appName,
          speakers: dict.nav.speakers,
          rundown: dict.nav.rundown,
          tickets: dict.nav.tickets,
          venue: dict.nav.contact,
          faq: dict.nav.faq,
          rsvp: dict.nav.rsvp,
          menu: dict.nav.menu,
          close: dict.common.close,
        }}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="no-print mx-auto mb-8 max-w-3xl">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeftIcon className="size-4" />
            <span>{dict.rsvp.backToInvitation}</span>
          </Link>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            {dict.ticket.pageTitle}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {dict.ticket.pageSubtitle}
          </p>
        </div>

        <EticketCard
          code={decodedCode}
          labels={{
            verifiedLabel: dict.ticket.verifiedLabel,
            demoLabel: dict.ticket.demoLabel,
            registrationCode: dict.ticket.registrationCode,
            attendeeName: dict.ticket.attendeeName,
            ticketTier: dict.ticket.ticketTier,
            guestCount: dict.ticket.guestCount,
            paymentStatus: dict.ticket.paymentStatus,
            paidStatus: dict.ticket.paidStatus,
            freeStatus: dict.ticket.freeStatus,
            eventDate: dict.ticket.eventDate,
            eventVenue: dict.ticket.eventVenue,
            printTicket: dict.ticket.printTicket,
            copyCode: dict.ticket.copyCode,
            copied: dict.event.copied,
            directionsCta: dict.ticket.directionsCta,
            newRegistration: dict.ticket.newRegistration,
            sampleBanner: dict.ticket.sampleBanner,
            qrNote: dict.ticket.qrNote,
            addToGoogleCalendar: dict.event.addToGoogleCalendar,
            downloadIcs: dict.event.downloadIcs,
          }}
        />
      </main>

      <SiteFooter
        labels={{
          copyright: dict.footer.copyright,
          madeWith: dict.footer.madeWith,
          organizerLabel: dict.footer.organizerLabel,
          organizerName: dict.footer.organizerName,
          quickLinksTitle: dict.footer.quickLinksTitle,
          contactTitle: dict.footer.contactTitle,
          speakers: dict.nav.speakers,
          rundown: dict.nav.rundown,
          tickets: dict.nav.tickets,
          venue: dict.nav.contact,
          rsvp: dict.nav.rsvp,
        }}
      />
    </div>
  );
}
