"use client";

import { mergeGuestWishes } from "@/lib/rsvp-storage";
import type { GuestWish } from "@/types/event";
import { useRsvpSubmissions } from "../_hooks/use-rsvp-state";
import {
  CheckCircleIcon,
  MessageSquareIcon,
  UsersIcon,
  XCircleIcon,
} from "./icons";

interface WishesPreviewProps {
  seedWishes: GuestWish[];
  labels: {
    attendingLabel: string;
    declinedLabel: string;
    totalGuestsLabel: string;
  };
}

function formatWishDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function WishesPreview({ seedWishes, labels }: WishesPreviewProps) {
  const { submissions } = useRsvpSubmissions();
  const wishes = mergeGuestWishes(seedWishes, submissions);

  const attendingEntries = wishes.filter((w) => w.status === "hadir");
  const declinedEntries = wishes.filter((w) => w.status === "tidak_hadir");
  const totalGuests = attendingEntries.reduce(
    (sum, item) => sum + item.guestCount,
    0
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        <div className="rounded-2xl border border-border bg-card p-4 text-center sm:p-5">
          <CheckCircleIcon className="mx-auto size-5 text-success" />
          <p className="mt-2 font-mono text-2xl font-extrabold text-foreground tabular-nums sm:text-3xl">
            {attendingEntries.length}
          </p>
          <p className="mt-0.5 text-xs font-medium text-muted-foreground">
            {labels.attendingLabel}
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-4 text-center sm:p-5">
          <UsersIcon className="mx-auto size-5 text-primary" />
          <p className="mt-2 font-mono text-2xl font-extrabold text-foreground tabular-nums sm:text-3xl">
            {totalGuests}
          </p>
          <p className="mt-0.5 text-xs font-medium text-muted-foreground">
            {labels.totalGuestsLabel}
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-4 text-center sm:p-5">
          <XCircleIcon className="mx-auto size-5 text-coral" />
          <p className="mt-2 font-mono text-2xl font-extrabold text-foreground tabular-nums sm:text-3xl">
            {declinedEntries.length}
          </p>
          <p className="mt-0.5 text-xs font-medium text-muted-foreground">
            {labels.declinedLabel}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {wishes.slice(0, 9).map((wish) => {
          const initials = wish.name
            .split(/\s+/)
            .slice(0, 2)
            .map((part) => part.charAt(0).toUpperCase())
            .join("");

          return (
            <article
              key={wish.id}
              className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-xs"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-bold text-primary">
                      {initials}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-foreground">
                        {wish.name}
                      </h3>
                      <p className="text-[11px] text-muted-foreground">
                        {formatWishDate(wish.createdAt)}
                        {wish.status === "hadir" && wish.ticketTierName
                          ? ` · ${wish.ticketTierName}`
                          : ""}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      wish.status === "hadir"
                        ? "bg-success/12 text-success"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {wish.status === "hadir"
                      ? `Hadir (${wish.guestCount})`
                      : "Berhalangan"}
                  </span>
                </div>

                <p className="mt-3.5 text-sm leading-relaxed text-muted-foreground">
                  <MessageSquareIcon className="mr-1.5 inline size-3.5 text-primary/70" />
                  {wish.message}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
