import { describe, it, expect } from "vitest";
import {
  formatIcsDateUtc,
  escapeIcsText,
  generateIcsContent,
  generateGoogleCalendarUrl,
} from "../calendar";

describe("Calendar Utilities (.ics & Google Calendar)", () => {
  const sampleEvent = {
    uid: "tkk-2027@temukaryakreatif.id",
    title: "Temu Karya Kreatif 2027",
    description: "Festival Desain, Teknologi & UMKM Lokal; Jakarta",
    location: "Balai Kartini, Jl. Gatot Subroto Kav. 37, Jakarta",
    startIso: "2027-08-14T09:00:00+07:00",
    endIso: "2027-08-15T20:00:00+07:00",
    url: "https://temukaryakreatif.id",
  };

  it("should convert WIB (+07:00) timestamps into accurate UTC RFC 5545 format", () => {
    expect(formatIcsDateUtc("2027-08-14T09:00:00+07:00")).toBe(
      "20270814T020000Z"
    );
    expect(formatIcsDateUtc("2027-08-15T20:00:00+07:00")).toBe(
      "20270815T130000Z"
    );
  });

  it("should throw error on invalid date strings", () => {
    expect(() => formatIcsDateUtc("not-a-date")).toThrow();
  });

  it("should escape reserved RFC 5545 characters properly", () => {
    expect(escapeIcsText("A, B; C\\D\nE")).toBe("A\\, B\\; C\\\\D\\nE");
  });

  it("should generate compliant VCALENDAR / VEVENT content", () => {
    const ics = generateIcsContent(sampleEvent);
    expect(ics).toContain("BEGIN:VCALENDAR\r\n");
    expect(ics).toContain("BEGIN:VEVENT\r\n");
    expect(ics).toContain("DTSTART:20270814T020000Z");
    expect(ics).toContain("DTEND:20270815T130000Z");
    expect(ics).toContain("SUMMARY:Temu Karya Kreatif 2027");
    expect(ics).toContain(
      "DESCRIPTION:Festival Desain\\, Teknologi & UMKM Lokal\\; Jakarta"
    );
    expect(ics).toContain("END:VEVENT\r\n");
    expect(ics).toContain("END:VCALENDAR\r\n");
  });

  it("should generate valid Google Calendar template URL", () => {
    const url = generateGoogleCalendarUrl(sampleEvent);
    const parsed = new URL(url);
    expect(parsed.origin).toBe("https://calendar.google.com");
    expect(parsed.searchParams.get("action")).toBe("TEMPLATE");
    expect(parsed.searchParams.get("text")).toBe("Temu Karya Kreatif 2027");
    expect(parsed.searchParams.get("dates")).toBe(
      "20270814T020000Z/20270815T130000Z"
    );
  });
});
