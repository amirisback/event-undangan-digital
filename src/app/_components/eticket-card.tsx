"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { EVENT_DATA } from "@/lib/event-data";
import { DEMO_TICKET_SUBMISSION, getTicketByCode } from "@/lib/rsvp-storage";
import { formatRupiah, generateQrMatrix } from "@/lib/tickets";
import { useRsvpSubmissions } from "../_hooks/use-rsvp-state";
import { CalendarActions } from "./calendar-actions";
import {
  CalendarIcon,
  CheckCircleIcon,
  CheckIcon,
  CopyIcon,
  MapPinIcon,
  NavigationIcon,
  PrinterIcon,
  TicketIcon,
} from "./icons";

interface EticketLabels {
  verifiedLabel: string;
  demoLabel: string;
  registrationCode: string;
  attendeeName: string;
  ticketTier: string;
  guestCount: string;
  paymentStatus: string;
  paidStatus: string;
  freeStatus: string;
  eventDate: string;
  eventVenue: string;
  printTicket: string;
  copyCode: string;
  copied: string;
  directionsCta: string;
  newRegistration: string;
  sampleBanner: string;
  qrNote: string;
  addToGoogleCalendar: string;
  downloadIcs: string;
}

interface EticketCardProps {
  code: string;
  labels: EticketLabels;
}

export function EticketCard({ code, labels }: EticketCardProps) {
  const { hydrated } = useRsvpSubmissions();
  const [copied, setCopied] = useState(false);

  const normalizedCode = code.trim().toUpperCase();
  const isDemoRoute = normalizedCode === "TKK-2027-DEMO";

  const resolvedTicket = useMemo(() => {
    if (!hydrated) {
      return isDemoRoute ? DEMO_TICKET_SUBMISSION : null;
    }
    const stored = getTicketByCode(normalizedCode);
    if (stored) {
      return stored;
    }
    return isDemoRoute ? DEMO_TICKET_SUBMISSION : null;
  }, [hydrated, isDemoRoute, normalizedCode]);

  const isSamplePreview =
    resolvedTicket?.code === "TKK-2027-DEMO" &&
    (!hydrated || !getTicketByCode("TKK-2027-DEMO"));

  const qrMatrix = useMemo(
    () => (resolvedTicket ? generateQrMatrix(resolvedTicket.code, 21) : []),
    [resolvedTicket]
  );

  const handleCopyCode = async (): Promise<void> => {
    if (!resolvedTicket || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(resolvedTicket.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (!hydrated && !isDemoRoute) {
    return (
      <div className="mx-auto max-w-3xl rounded-3xl border border-border bg-card p-10 text-center">
        <div className="mx-auto h-6 w-40 animate-pulse rounded-md bg-muted" />
        <div className="mx-auto mt-6 h-48 w-full max-w-md animate-pulse rounded-2xl bg-muted" />
      </div>
    );
  }

  if (!resolvedTicket) {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-border bg-card p-8 text-center shadow-xs sm:p-10">
        <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
          <TicketIcon className="size-7" />
        </div>
        <h2 className="mt-5 text-xl font-bold text-foreground">
          Kode Tiket Tidak Ditemukan
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Kode <span className="font-mono font-semibold">{normalizedCode}</span>{" "}
          belum terdaftar pada browser ini. Silakan lakukan RSVP untuk
          menerbitkan E-Ticket baru atau buka contoh pass.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/rsvp"
            className="inline-flex h-11 items-center justify-center rounded-xl bg-coral px-5 text-sm font-semibold text-coral-foreground"
          >
            Daftar RSVP Baru
          </Link>
          <Link
            href="/tiket/TKK-2027-DEMO"
            className="inline-flex h-11 items-center justify-center rounded-xl border border-border bg-background px-5 text-sm font-semibold text-foreground"
          >
            Lihat Contoh Pass
          </Link>
        </div>
      </div>
    );
  }

  const calendarEvent = {
    uid: `${resolvedTicket.code}@temukaryakreatif.id`,
    title: `${EVENT_DATA.name} (${resolvedTicket.tierName})`,
    description: `Kode Tiket: ${resolvedTicket.code}\nPeserta: ${resolvedTicket.name} (${resolvedTicket.quantity} tamu)\n\n${EVENT_DATA.tagline}`,
    location: EVENT_DATA.venue.fullAddress,
    startIso: EVENT_DATA.startIso,
    endIso: EVENT_DATA.endIso,
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {isSamplePreview && (
        <div className="no-print flex flex-col items-start justify-between gap-3 rounded-2xl border border-primary/25 bg-secondary px-5 py-4 text-sm text-secondary-foreground sm:flex-row sm:items-center">
          <p>{labels.sampleBanner}</p>
          <Link
            href="/rsvp"
            className="shrink-0 rounded-lg bg-primary px-3.5 py-2 text-xs font-bold text-primary-foreground"
          >
            RSVP Sekarang
          </Link>
        </div>
      )}

      {/* Digital E-Ticket Card */}
      <article className="print-card overflow-hidden rounded-3xl border border-border bg-card shadow-md">
        <div className="bg-primary px-6 py-6 text-primary-foreground sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-white/15 text-xs font-extrabold tracking-tight">
                TK
              </span>
              <div>
                <p className="text-xs font-semibold tracking-wider uppercase opacity-85">
                  {EVENT_DATA.edition}
                </p>
                <h2 className="text-lg font-extrabold tracking-tight sm:text-xl">
                  {EVENT_DATA.name}
                </h2>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
              <CheckCircleIcon className="size-3.5" />
              <span>
                {isSamplePreview ? labels.demoLabel : labels.verifiedLabel}
              </span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Ticket Info */}
          <div className="ticket-notch-right space-y-5 p-6 sm:p-8 md:col-span-8 md:border-r md:border-dashed md:border-border">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <p className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                  {labels.attendeeName}
                </p>
                <p className="mt-1 text-lg font-bold text-foreground">
                  {resolvedTicket.name}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                  {labels.registrationCode}
                </p>
                <p className="mt-1 font-mono text-lg font-extrabold text-primary tabular-nums">
                  {resolvedTicket.code}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 rounded-2xl border border-border/80 bg-muted/50 p-4 sm:grid-cols-3">
              <div>
                <p className="text-[11px] font-medium text-muted-foreground">
                  {labels.ticketTier}
                </p>
                <p className="mt-0.5 text-sm font-bold text-foreground">
                  {resolvedTicket.tierName}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium text-muted-foreground">
                  {labels.guestCount}
                </p>
                <p className="mt-0.5 text-sm font-bold text-foreground tabular-nums">
                  {resolvedTicket.quantity} Orang
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-[11px] font-medium text-muted-foreground">
                  {labels.paymentStatus}
                </p>
                <p className="mt-0.5 text-sm font-bold text-success">
                  {resolvedTicket.unitPrice > 0
                    ? `${labels.paidStatus} · ${formatRupiah(resolvedTicket.totalAmount)}`
                    : labels.freeStatus}
                </p>
              </div>
            </div>

            <div className="space-y-2.5 text-sm">
              <p className="flex items-start gap-2.5">
                <CalendarIcon className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>
                  <span className="block text-[11px] font-medium text-muted-foreground">
                    {labels.eventDate}
                  </span>
                  <span className="font-semibold text-foreground">
                    {EVENT_DATA.dateDisplay} · {EVENT_DATA.timeDisplay}
                  </span>
                </span>
              </p>
              <p className="flex items-start gap-2.5">
                <MapPinIcon className="mt-0.5 size-4 shrink-0 text-coral" />
                <span>
                  <span className="block text-[11px] font-medium text-muted-foreground">
                    {labels.eventVenue}
                  </span>
                  <span className="font-semibold text-foreground">
                    {EVENT_DATA.venue.name}
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    {EVENT_DATA.venue.streetAddress},{" "}
                    {EVENT_DATA.venue.locality}
                  </span>
                </span>
              </p>
            </div>
          </div>

          {/* Right QR Pass Stub */}
          <div className="ticket-notch-left flex flex-col items-center justify-center border-t border-dashed border-border bg-muted/30 p-6 text-center md:col-span-4 md:border-t-0">
            <div className="rounded-2xl border border-border bg-white p-3 shadow-xs">
              <svg
                viewBox="0 0 21 21"
                width={156}
                height={156}
                role="img"
                aria-label={`Kode QR visual tiket ${resolvedTicket.code}`}
                className="block size-[156px]"
              >
                <rect width="21" height="21" fill="#ffffff" />
                {qrMatrix.map((row, r) =>
                  row.map((filled, c) =>
                    filled ? (
                      <rect
                        key={`${r}-${c}`}
                        x={c}
                        y={r}
                        width={1}
                        height={1}
                        fill="#121226"
                      />
                    ) : null
                  )
                )}
              </svg>
            </div>

            <p className="mt-3 font-mono text-xs font-bold tracking-wider text-foreground">
              {resolvedTicket.code}
            </p>
            <p className="mt-1.5 max-w-[200px] text-[11px] leading-snug text-muted-foreground">
              {labels.qrNote}
            </p>
          </div>
        </div>
      </article>

      {/* Action buttons */}
      <div className="no-print flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-xs transition-opacity hover:opacity-95"
          >
            <PrinterIcon className="size-4" />
            <span>{labels.printTicket}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyCode}
            className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            {copied ? (
              <>
                <CheckIcon className="size-4 text-success" />
                <span>{labels.copied}</span>
              </>
            ) : (
              <>
                <CopyIcon className="size-4" />
                <span>{labels.copyCode}</span>
              </>
            )}
          </button>

          <a
            href={EVENT_DATA.venue.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-coral/35 bg-accent px-4 text-sm font-semibold text-accent-foreground transition-colors hover:bg-coral hover:text-coral-foreground"
          >
            <NavigationIcon className="size-4" />
            <span>{labels.directionsCta}</span>
          </a>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-border pt-4 sm:flex-row sm:items-center">
          <CalendarActions
            event={calendarEvent}
            googleLabel={labels.addToGoogleCalendar}
            icsLabel={labels.downloadIcs}
            filename={`tiket-${resolvedTicket.code.toLowerCase()}.ics`}
            compact
          />

          <Link
            href="/rsvp"
            className="text-xs font-semibold text-primary hover:underline"
          >
            {labels.newRegistration}
          </Link>
        </div>
      </div>
    </div>
  );
}
