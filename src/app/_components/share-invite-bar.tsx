"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon, ShareIcon } from "./icons";

interface ShareInviteBarProps {
  guestName: string | null;
  eventName: string;
  eventDate: string;
  whatsappLabel: string;
  copyLabel: string;
  copiedLabel: string;
}

export function ShareInviteBar({
  guestName,
  eventName,
  eventDate,
  whatsappLabel,
  copyLabel,
  copiedLabel,
}: ShareInviteBarProps) {
  const [copied, setCopied] = useState(false);

  const getCurrentShareUrl = (): string => {
    if (typeof window === "undefined") {
      return "";
    }
    return window.location.href;
  };

  const handleCopy = async (): Promise<void> => {
    const url = getCurrentShareUrl();
    if (!url || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleWhatsAppShare = (): void => {
    const url = getCurrentShareUrl();
    const greeting = guestName ? `Halo ${guestName}, ` : "Halo! ";
    const text = `${greeting}yuk hadir di ${eventName} (${eventDate}). Lihat detail undangan, rundown & RSVP di sini: ${url}`;
    const waUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={handleWhatsAppShare}
        className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full border border-success/30 bg-success/10 px-4 text-xs font-semibold text-success transition-colors hover:bg-success hover:text-success-foreground sm:text-sm"
      >
        <ShareIcon className="size-4" />
        <span>{whatsappLabel}</span>
      </button>

      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full border border-border bg-card px-4 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary sm:text-sm"
      >
        {copied ? (
          <>
            <CheckIcon className="size-4 text-success" />
            <span>{copiedLabel}</span>
          </>
        ) : (
          <>
            <CopyIcon className="size-4" />
            <span>{copyLabel}</span>
          </>
        )}
      </button>
    </div>
  );
}
