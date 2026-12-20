"use client";

import Image from "next/image";
import { useState } from "react";
import type { EventInfo } from "@/types/event";
import {
  CheckIcon,
  ClockIcon,
  CopyIcon,
  MapPinIcon,
  NavigationIcon,
  TrainIcon,
} from "./icons";

interface VenueMapCardProps {
  venue: EventInfo["venue"];
  openMapsLabel: string;
  copyAddressLabel: string;
  copiedLabel: string;
  transitLabel: string;
  hoursLabel: string;
}

export function VenueMapCard({
  venue,
  openMapsLabel,
  copyAddressLabel,
  copiedLabel,
  transitLabel,
  hoursLabel,
}: VenueMapCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async (): Promise<void> => {
    if (!navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(venue.fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-border bg-card shadow-sm lg:grid-cols-12">
      <div className="relative min-h-[260px] bg-secondary lg:col-span-7">
        <Image
          src="/images/venue-map-illustration.svg"
          alt={`Peta lokasi ${venue.name}`}
          width={800}
          height={520}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-5">
        <div className="space-y-5">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
              <MapPinIcon className="size-3.5" />
              <span>{venue.locality}</span>
            </span>
            <h3 className="mt-3 text-xl font-bold tracking-tight text-foreground">
              {venue.name}
            </h3>
            <p className="mt-1 text-sm font-medium text-primary">
              {venue.hall}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {venue.fullAddress}
            </p>
          </div>

          <div className="rounded-xl border border-border bg-muted/50 p-4">
            <p className="flex items-center gap-2 text-xs font-bold tracking-wider text-foreground uppercase">
              <ClockIcon className="size-4 text-coral" />
              <span>{hoursLabel}</span>
            </p>
            <p className="mt-1.5 text-sm text-muted-foreground">
              {venue.openingHours}
            </p>
          </div>

          <div>
            <p className="mb-2.5 flex items-center gap-2 text-xs font-bold tracking-wider text-foreground uppercase">
              <TrainIcon className="size-4 text-primary" />
              <span>{transitLabel}</span>
            </p>
            <ul className="space-y-2">
              {venue.transit.map((item) => (
                <li
                  key={item.station}
                  className="flex items-center justify-between gap-3 rounded-lg border border-border/70 bg-background px-3 py-2 text-xs"
                >
                  <div>
                    <p className="font-semibold text-foreground">{item.mode}</p>
                    <p className="text-muted-foreground">{item.station}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-secondary px-2.5 py-0.5 font-medium text-secondary-foreground">
                    {item.duration}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5 pt-2">
          <a
            href={venue.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-xs transition-opacity hover:opacity-95"
          >
            <NavigationIcon className="size-4" />
            <span>{openMapsLabel}</span>
          </a>

          <button
            type="button"
            onClick={handleCopyAddress}
            className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            {copied ? (
              <>
                <CheckIcon className="size-4 text-success" />
                <span>{copiedLabel}</span>
              </>
            ) : (
              <>
                <CopyIcon className="size-4" />
                <span>{copyAddressLabel}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
