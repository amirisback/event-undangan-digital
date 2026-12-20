import { describe, it, expect } from "vitest";
import { sanitizeGuestName, buildPersonalizedPath } from "../guest";

describe("Guest Name Sanitization (?to=)", () => {
  it("should sanitize URL-encoded and plus-separated guest names", () => {
    expect(sanitizeGuestName("Budi+Santoso")).toBe("Budi Santoso");
    expect(sanitizeGuestName("Siti%20Rahmawati%2C%20S.Ds")).toBe(
      "Siti Rahmawati, S.Ds"
    );
  });

  it("should strip HTML tags and unsafe symbols", () => {
    expect(sanitizeGuestName("<script>alert(1)</script>Rina")).toBe(
      "alert1Rina"
    );
    expect(sanitizeGuestName("   Dwi   &   Rekan  ")).toBe("Dwi & Rekan");
  });

  it("should return null for empty or invalid inputs", () => {
    expect(sanitizeGuestName(undefined)).toBeNull();
    expect(sanitizeGuestName("")).toBeNull();
    expect(sanitizeGuestName("   ")).toBeNull();
    expect(sanitizeGuestName(["Adi Pratama", "Ignored"])).toBe("Adi Pratama");
  });

  it("should cap guest name length to 80 characters", () => {
    const longName = "A".repeat(120);
    expect(sanitizeGuestName(longName)?.length).toBe(80);
  });

  it("should build personalized paths cleanly", () => {
    expect(buildPersonalizedPath("/", "Budi Santoso")).toBe(
      "/?to=Budi+Santoso"
    );
    expect(buildPersonalizedPath("/rsvp", null)).toBe("/rsvp");
  });
});
