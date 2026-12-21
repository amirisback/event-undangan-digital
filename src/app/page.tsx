import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  EVENT_DATA,
  FAQS_DATA,
  INITIAL_WISHES_DATA,
  RUNDOWN_DATA,
  SPEAKERS_DATA,
  TICKETS_DATA,
} from "@/lib/event-data";
import { buildPersonalizedPath, sanitizeGuestName } from "@/lib/guest";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generateEventJsonLd, generatePageSeo } from "@/lib/seo";
import { CalendarActions } from "./_components/calendar-actions";
import { CountdownTimer } from "./_components/countdown-timer";
import { FaqAccordion } from "./_components/faq-accordion";
import {
  ArrowRightIcon,
  CalendarIcon,
  ClockIcon,
  MapPinIcon,
  SparklesIcon,
} from "./_components/icons";
import { RundownTimeline } from "./_components/rundown-timeline";
import { ShareInviteBar } from "./_components/share-invite-bar";
import { SiteFooter } from "./_components/site-footer";
import { SiteHeader } from "./_components/site-header";
import { TicketPreviewSection } from "./_components/ticket-preview-section";
import { VenueMapCard } from "./_components/venue-map-card";
import { WishesPreview } from "./_components/wishes-preview";

interface HomePageProps {
  searchParams: Promise<{ to?: string | string[] }>;
}

export async function generateMetadata({
  searchParams,
}: HomePageProps): Promise<Metadata> {
  const { locale, dict } = await getCurrentDictionary();
  const params = await searchParams;
  const guestName = sanitizeGuestName(params.to);

  const title = guestName
    ? `Undangan untuk ${guestName} — ${EVENT_DATA.name}`
    : dict.metadata.title;
  const description = guestName
    ? `${guestName}, Anda diundang ke ${EVENT_DATA.name} (${EVENT_DATA.dateDisplay}) di ${EVENT_DATA.venue.name}. Buka tautan untuk melihat jadwal rundown, lokasi, dan konfirmasi RSVP.`
    : dict.metadata.description;

  return generatePageSeo({
    title,
    description,
    locale,
    pathname: "/",
  });
}

export default async function Home({ searchParams }: HomePageProps) {
  const { dict } = await getCurrentDictionary();
  const params = await searchParams;
  const guestName = sanitizeGuestName(params.to);
  const rsvpHref = buildPersonalizedPath("/rsvp", guestName);

  const eventJsonLd = generateEventJsonLd({
    name: EVENT_DATA.name,
    description: EVENT_DATA.description,
    startDate: EVENT_DATA.startIso,
    endDate: EVENT_DATA.endIso,
    venueName: EVENT_DATA.venue.name,
    streetAddress: EVENT_DATA.venue.streetAddress,
    locality: EVENT_DATA.venue.locality,
    postalCode: EVENT_DATA.venue.postalCode,
    country: EVENT_DATA.venue.country,
  });

  const calendarEvent = {
    uid: `${EVENT_DATA.id}@temukaryakreatif.id`,
    title: EVENT_DATA.name,
    description: `${EVENT_DATA.tagline} — ${EVENT_DATA.description}`,
    location: EVENT_DATA.venue.fullAddress,
    startIso: EVENT_DATA.startIso,
    endIso: EVENT_DATA.endIso,
  };

  return (
    <div className="flex min-h-full flex-col bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(eventJsonLd),
        }}
      />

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

      <main className="flex-1">
        {/* Hero & Personalized Invitation Banner */}
        <section className="relative overflow-hidden border-b border-border bg-card/50">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full bg-primary/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 size-80 rounded-full bg-coral/10 blur-3xl"
          />

          <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="space-y-6 lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-secondary px-3.5 py-1.5 text-xs font-semibold text-secondary-foreground">
                  <SparklesIcon className="size-3.5 text-coral" />
                  <span>
                    {dict.event.inviteBadge} · {EVENT_DATA.edition}
                  </span>
                </div>

                {/* Personalized Greeting Card */}
                <div className="rounded-2xl border border-primary/20 bg-background/90 px-4 py-3.5 shadow-xs backdrop-blur-xs sm:inline-block sm:min-w-[320px]">
                  <p className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                    {dict.event.greetingPrefix}
                  </p>
                  <p className="mt-0.5 text-lg font-extrabold tracking-tight text-primary sm:text-xl">
                    {guestName ?? dict.event.defaultGuest}
                  </p>
                </div>

                <div className="space-y-3">
                  <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
                    {dict.home.title}
                  </h1>
                  <p className="max-w-2xl text-lg font-medium text-coral sm:text-xl">
                    {dict.home.subtitle}
                  </p>
                  <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {dict.event.greetingSubtext}
                  </p>
                </div>

                {/* Event Date & Venue Pills */}
                <div className="flex flex-wrap gap-3 text-sm font-medium text-foreground">
                  <span className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-3.5 py-2">
                    <CalendarIcon className="size-4 text-primary" />
                    <span>{EVENT_DATA.dateDisplay}</span>
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-3.5 py-2">
                    <ClockIcon className="size-4 text-coral" />
                    <span>{EVENT_DATA.timeDisplay}</span>
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-3.5 py-2">
                    <MapPinIcon className="size-4 text-primary" />
                    <span>{EVENT_DATA.venue.name}</span>
                  </span>
                </div>

                {/* Primary CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href={rsvpHref}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-coral px-6 text-sm font-bold text-coral-foreground shadow-sm transition-transform hover:opacity-95 active:scale-[0.98]"
                  >
                    <span>{dict.event.primaryCta}</span>
                    <ArrowRightIcon className="size-4" />
                  </Link>

                  <a
                    href="#rundown"
                    className="inline-flex h-12 items-center justify-center rounded-full border border-border bg-card px-6 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    {dict.event.secondaryCta}
                  </a>
                </div>

                {/* Calendar & WhatsApp Share */}
                <div className="space-y-3 border-t border-border/80 pt-5">
                  <CalendarActions
                    event={calendarEvent}
                    googleLabel={dict.event.addToGoogleCalendar}
                    icsLabel={dict.event.downloadIcs}
                  />
                  <ShareInviteBar
                    guestName={guestName}
                    eventName={EVENT_DATA.name}
                    eventDate={EVENT_DATA.dateDisplay}
                    whatsappLabel={dict.event.shareWhatsapp}
                    copyLabel={dict.event.copyInviteLink}
                    copiedLabel={dict.event.copied}
                  />
                </div>
              </div>

              {/* Right Column: Hero Artwork + Real-time Countdown */}
              <div className="space-y-5 lg:col-span-5">
                <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-md">
                  <Image
                    src="/images/event-hero-banner.webp"
                    alt="Ilustrasi banner festival Temu Karya Kreatif 2027 Jakarta"
                    width={1200}
                    height={630}
                    priority
                    className="aspect-[1200/630] w-full object-cover"
                  />
                </div>

                <CountdownTimer
                  targetIso={EVENT_DATA.startIso}
                  labels={{
                    title: dict.event.countdownTitle,
                    ended: dict.event.countdownEnded,
                    days: dict.event.days,
                    hours: dict.event.hours,
                    minutes: dict.event.minutes,
                    seconds: dict.event.seconds,
                  }}
                />
              </div>
            </div>

            {/* Event Highlights Bar */}
            <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {EVENT_DATA.highlights.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-border bg-card p-5 text-center shadow-xs"
                >
                  <p className="font-mono text-2xl font-extrabold tracking-tight text-primary tabular-nums sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-muted-foreground sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Speakers Section */}
        <section
          id="pembicara"
          className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-coral uppercase">
              {dict.event.speakersEyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              {dict.event.speakersTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {dict.event.speakersDesc}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SPEAKERS_DATA.map((speaker) => (
              <article
                key={speaker.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-xs transition-all hover:border-primary/40 hover:shadow-sm"
              >
                <div className="flex items-center gap-4 border-b border-border/70 bg-muted/35 p-5">
                  <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl border border-border bg-secondary">
                    <Image
                      src={speaker.avatar}
                      alt={`Potret ${speaker.name}`}
                      width={400}
                      height={400}
                      className="size-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="inline-flex rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                      {speaker.track}
                    </span>
                    <h3 className="mt-1.5 truncate text-base font-bold text-foreground">
                      {speaker.name}
                    </h3>
                    <p className="truncate text-xs font-medium text-muted-foreground">
                      {speaker.role}
                    </p>
                    <p className="truncate text-xs text-coral">
                      {speaker.organization}
                    </p>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-sm font-bold leading-snug text-foreground">
                      {speaker.topic}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      {speaker.bio}
                    </p>
                  </div>
                  <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                    <ClockIcon className="size-3.5" />
                    <span>{speaker.sessionTime}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Interactive Rundown Section */}
        <section
          id="rundown"
          className="scroll-mt-20 border-y border-border bg-muted/35"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-widest text-coral uppercase">
                {dict.event.rundownEyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                {dict.event.rundownTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {dict.event.rundownDesc}
              </p>
            </div>

            <div className="mt-10">
              <RundownTimeline
                sessions={RUNDOWN_DATA}
                allTracksLabel={dict.event.allTracks}
              />
            </div>
          </div>
        </section>

        {/* Ticket Preview Section */}
        <section
          id="tiket"
          className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-coral uppercase">
              {dict.event.ticketsEyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              {dict.event.ticketsTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {dict.event.ticketsDesc}
            </p>
          </div>

          <div className="mt-10">
            <TicketPreviewSection
              tiers={TICKETS_DATA}
              guestName={guestName}
              labels={{
                remainingLabel: dict.event.remainingLabel,
                soldOut: dict.event.soldOut,
                freeLabel: dict.event.freeLabel,
                chooseTicketCta: dict.event.chooseTicketCta,
              }}
            />
          </div>
        </section>

        {/* Venue Map Section */}
        <section
          id="lokasi"
          className="scroll-mt-20 border-y border-border bg-muted/35"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-widest text-coral uppercase">
                {dict.event.venueEyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                {dict.event.venueTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {dict.event.venueDesc}
              </p>
            </div>

            <div className="mt-10">
              <VenueMapCard
                venue={EVENT_DATA.venue}
                openMapsLabel={dict.event.openMaps}
                copyAddressLabel={dict.event.copyAddress}
                copiedLabel={dict.event.copied}
                transitLabel={dict.event.transitLabel}
                hoursLabel={dict.event.hoursLabel}
              />
            </div>
          </div>
        </section>

        {/* Wishes / Live Attendance Section */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-widest text-coral uppercase">
                {dict.event.wishesEyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                {dict.event.wishesTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {dict.event.wishesDesc}
              </p>
            </div>

            <Link
              href={rsvpHref}
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-primary/30 bg-secondary px-5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <span>Tulis Ucapan &amp; RSVP</span>
              <ArrowRightIcon className="size-4" />
            </Link>
          </div>

          <div className="mt-10">
            <WishesPreview
              seedWishes={INITIAL_WISHES_DATA}
              labels={{
                attendingLabel: dict.event.attendingLabel,
                declinedLabel: dict.event.declinedLabel,
                totalGuestsLabel: dict.event.totalGuestsLabel,
              }}
            />
          </div>
        </section>

        {/* FAQ Section */}
        <section
          id="faq"
          className="scroll-mt-20 border-t border-border bg-muted/35"
        >
          <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="text-center">
              <p className="text-xs font-bold tracking-widest text-coral uppercase">
                {dict.event.faqEyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                {dict.event.faqTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {dict.event.faqDesc}
              </p>
            </div>

            <div className="mt-10">
              <FaqAccordion items={FAQS_DATA} />
            </div>
          </div>
        </section>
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
