export interface CalendarEventInput {
  uid: string;
  title: string;
  description: string;
  location: string;
  startIso: string;
  endIso: string;
  url?: string;
}

/**
 * Converts an ISO timestamp string into RFC 5545 UTC format (YYYYMMDDTHHMMSSZ).
 */
export function formatIcsDateUtc(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    throw new Error(`Invalid date value for calendar export: ${isoDate}`);
  }
  return date
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");
}

/**
 * Escapes reserved characters in RFC 5545 text fields.
 */
export function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

/**
 * Generates an RFC 5545 compatible .ics calendar file string.
 */
export function generateIcsContent(event: CalendarEventInput): string {
  const dtStamp = formatIcsDateUtc(new Date().toISOString());
  const dtStart = formatIcsDateUtc(event.startIso);
  const dtEnd = formatIcsDateUtc(event.endIso);

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Temu Karya Kreatif 2027//Undangan Digital//ID",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${escapeIcsText(event.uid)}`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${escapeIcsText(event.title)}`,
    `DESCRIPTION:${escapeIcsText(event.description)}`,
    `LOCATION:${escapeIcsText(event.location)}`,
  ];

  if (event.url) {
    lines.push(`URL:${event.url}`);
  }

  lines.push("STATUS:CONFIRMED", "END:VEVENT", "END:VCALENDAR");

  return `${lines.join("\r\n")}\r\n`;
}

/**
 * Generates a direct Google Calendar event creation URL.
 */
export function generateGoogleCalendarUrl(event: CalendarEventInput): string {
  const start = formatIcsDateUtc(event.startIso);
  const end = formatIcsDateUtc(event.endIso);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates: `${start}/${end}`,
    details: event.url
      ? `${event.description}\n\nDetail: ${event.url}`
      : event.description,
    location: event.location,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
