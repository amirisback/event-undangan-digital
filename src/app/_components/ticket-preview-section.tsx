"use client";

import Link from "next/link";
import { buildPersonalizedPath } from "@/lib/guest";
import { getTierQuotas } from "@/lib/rsvp-storage";
import { formatRupiah } from "@/lib/tickets";
import type { TicketTier } from "@/types/event";
import { useRsvpSubmissions } from "../_hooks/use-rsvp-state";
import { ArrowRightIcon, CheckCircleIcon, TicketIcon } from "./icons";

interface TicketPreviewSectionProps {
  tiers: TicketTier[];
  guestName: string | null;
  labels: {
    remainingLabel: string;
    soldOut: string;
    freeLabel: string;
    chooseTicketCta: string;
  };
}

export function TicketPreviewSection({
  tiers,
  guestName,
  labels,
}: TicketPreviewSectionProps) {
  const { submissions } = useRsvpSubmissions();
  const quotas = getTierQuotas(tiers, submissions);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {tiers.map((tier) => {
        const quota = quotas[tier.id];
        const remaining =
          quota?.remaining ?? tier.initialQuota - tier.bookedCount;
        const percentUsed = quota?.percentUsed ?? 0;
        const isSoldOut = quota?.isSoldOut ?? remaining <= 0;

        const baseHref = buildPersonalizedPath("/rsvp", guestName);
        const separator = baseHref.includes("?") ? "&" : "?";
        const href = `${baseHref}${separator}tier=${encodeURIComponent(tier.id)}`;

        return (
          <article
            key={tier.id}
            className={`flex flex-col rounded-3xl border p-6 shadow-xs transition-transform duration-200 hover:-translate-y-0.5 sm:p-7 ${
              tier.highlighted
                ? "border-primary bg-card ring-2 ring-primary/20"
                : "border-border bg-card"
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                  tier.highlighted
                    ? "bg-coral text-coral-foreground"
                    : "bg-secondary text-secondary-foreground"
                }`}
              >
                <TicketIcon className="size-3.5" />
                <span>{tier.badge}</span>
              </span>

              <span
                className={`text-xs font-semibold ${
                  isSoldOut ? "text-destructive" : "text-muted-foreground"
                }`}
              >
                {isSoldOut
                  ? labels.soldOut
                  : `${labels.remainingLabel} ${remaining}/${tier.initialQuota}`}
              </span>
            </div>

            <h3 className="mt-5 text-xl font-bold tracking-tight text-foreground">
              {tier.name}
            </h3>

            <p className="mt-2 font-mono text-3xl font-extrabold tracking-tight text-primary tabular-nums">
              {formatRupiah(tier.price, labels.freeLabel)}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {tier.description}
            </p>

            <div className="mt-5">
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    isSoldOut
                      ? "bg-destructive"
                      : percentUsed >= 80
                        ? "bg-coral"
                        : "bg-primary"
                  }`}
                  style={{ width: `${percentUsed}%` }}
                />
              </div>
              <p className="mt-1.5 text-[11px] font-medium text-muted-foreground tabular-nums">
                {percentUsed}% kuota terisi
              </p>
            </div>

            <ul className="mt-6 flex-1 space-y-2.5 text-sm text-foreground/90">
              {tier.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5">
                  <CheckCircleIcon className="mt-0.5 size-4 shrink-0 text-success" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <Link
              href={href}
              aria-disabled={isSoldOut}
              className={`mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-all ${
                isSoldOut
                  ? "pointer-events-none bg-muted text-muted-foreground"
                  : tier.highlighted
                    ? "bg-primary text-primary-foreground shadow-xs hover:opacity-95"
                    : "border border-border bg-background text-foreground hover:border-primary hover:text-primary"
              }`}
            >
              <span>{isSoldOut ? labels.soldOut : labels.chooseTicketCta}</span>
              {!isSoldOut && <ArrowRightIcon className="size-4" />}
            </Link>
          </article>
        );
      })}
    </div>
  );
}
