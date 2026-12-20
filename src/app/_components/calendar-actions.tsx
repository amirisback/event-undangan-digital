"use client";

import {
  generateGoogleCalendarUrl,
  generateIcsContent,
  type CalendarEventInput,
} from "@/lib/calendar";
import { CalendarIcon, DownloadIcon, ExternalLinkIcon } from "./icons";

interface CalendarActionsProps {
  event: CalendarEventInput;
  googleLabel: string;
  icsLabel: string;
  filename?: string;
  compact?: boolean;
}

export function CalendarActions({
  event,
  googleLabel,
  icsLabel,
  filename = "temu-karya-kreatif-2027.ics",
  compact = false,
}: CalendarActionsProps) {
  const googleUrl = generateGoogleCalendarUrl(event);

  const handleDownloadIcs = (): void => {
    const icsContent = generateIcsContent(event);
    const blob = new Blob([icsContent], {
      type: "text/calendar;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className={`flex flex-wrap items-center gap-2.5 ${compact ? "" : "sm:gap-3"}`}
    >
      <a
        href={googleUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-primary/25 bg-secondary px-4 text-sm font-semibold text-secondary-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
      >
        <CalendarIcon className="size-4" />
        <span>{googleLabel}</span>
        <ExternalLinkIcon className="size-3.5 opacity-75" />
      </a>
      <button
        type="button"
        onClick={handleDownloadIcs}
        className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
      >
        <DownloadIcon className="size-4" />
        <span>{icsLabel}</span>
      </button>
    </div>
  );
}
