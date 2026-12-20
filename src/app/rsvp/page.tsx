import type { Metadata } from "next";
import Link from "next/link";
import { TICKETS_DATA } from "@/lib/event-data";
import { buildPersonalizedPath, sanitizeGuestName } from "@/lib/guest";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generatePageSeo } from "@/lib/seo";
import { ArrowLeftIcon } from "../_components/icons";
import { RsvpTicketForm } from "../_components/rsvp-ticket-form";
import { SiteFooter } from "../_components/site-footer";
import { SiteHeader } from "../_components/site-header";

interface RsvpPageProps {
  searchParams: Promise<{
    to?: string | string[];
    tier?: string | string[];
  }>;
}

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getCurrentDictionary();
  return generatePageSeo({
    title: dict.rsvp.metaTitle,
    description: dict.rsvp.metaDescription,
    locale,
    pathname: "/rsvp",
  });
}

export default async function RsvpPage({ searchParams }: RsvpPageProps) {
  const { dict } = await getCurrentDictionary();
  const params = await searchParams;
  const guestName = sanitizeGuestName(params.to);
  const tierParam = Array.isArray(params.tier) ? params.tier[0] : params.tier;
  const initialTierId =
    typeof tierParam === "string" &&
    TICKETS_DATA.some((tier) => tier.id === tierParam)
      ? tierParam
      : null;

  return (
    <div className="flex min-h-full flex-col bg-background text-foreground">
      <SiteHeader
        guestName={guestName}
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
        <Link
          href={buildPersonalizedPath("/", guestName)}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeftIcon className="size-4" />
          <span>{dict.rsvp.backToInvitation}</span>
        </Link>

        <div className="mt-5 mb-10 max-w-2xl">
          <h1
            id="rsvp-form-heading"
            className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
          >
            {dict.rsvp.pageTitle}
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {dict.rsvp.pageSubtitle}
          </p>
        </div>

        <RsvpTicketForm
          tiers={TICKETS_DATA}
          initialGuestName={guestName}
          initialTierId={initialTierId}
          labels={{
            attendanceLegend: dict.rsvp.attendanceLegend,
            attendingOption: dict.rsvp.attendingOption,
            attendingHint: dict.rsvp.attendingHint,
            notAttendingOption: dict.rsvp.notAttendingOption,
            notAttendingHint: dict.rsvp.notAttendingHint,
            guestDetailsLegend: dict.rsvp.guestDetailsLegend,
            nameLabel: dict.rsvp.nameLabel,
            nameHint: dict.rsvp.nameHint,
            emailLabel: dict.rsvp.emailLabel,
            emailHint: dict.rsvp.emailHint,
            phoneLabel: dict.rsvp.phoneLabel,
            phoneHint: dict.rsvp.phoneHint,
            ticketLegend: dict.rsvp.ticketLegend,
            quantityLabel: dict.rsvp.quantityLabel,
            quantityHint: dict.rsvp.quantityHint,
            wishLabel: dict.rsvp.wishLabel,
            wishHint: dict.rsvp.wishHint,
            paymentLegend: dict.rsvp.paymentLegend,
            paymentNotice: dict.rsvp.paymentNotice,
            summaryTitle: dict.rsvp.summaryTitle,
            subtotalLabel: dict.rsvp.subtotalLabel,
            submitFree: dict.rsvp.submitFree,
            submitPaid: dict.rsvp.submitPaid,
            submitDecline: dict.rsvp.submitDecline,
            processing: dict.rsvp.processing,
            declineSuccessTitle: dict.rsvp.declineSuccessTitle,
            declineSuccessDesc: dict.rsvp.declineSuccessDesc,
            backToInvitation: dict.rsvp.backToInvitation,
            remainingLabel: dict.event.remainingLabel,
            soldOut: dict.event.soldOut,
            freeLabel: dict.event.freeLabel,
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
