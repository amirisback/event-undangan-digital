import { describe, it, expect } from "vitest";
import type { RsvpSubmission, TicketTier } from "@/types/event";
import {
  computeRemainingQuota,
  calculateOrderTotal,
  formatRupiah,
  generateTicketCode,
  generateQrMatrix,
} from "../tickets";

describe("Ticket Quota & Pass Utilities", () => {
  const sampleTier: TicketTier = {
    id: "vip",
    name: "VIP Workshop Pass",
    badge: "Terbatas",
    price: 349000,
    initialQuota: 50,
    bookedCount: 45,
    description: "Workshop access",
    benefits: ["Workshop"],
    highlighted: false,
  };

  it("should decrement quota only for attending (hadir) submissions", () => {
    const submissions: RsvpSubmission[] = [
      {
        code: "TKK-2027-001",
        name: "Budi",
        email: "budi@example.com",
        phone: "0812",
        status: "hadir",
        tierId: "vip",
        tierName: "VIP Workshop Pass",
        quantity: 3,
        unitPrice: 349000,
        totalAmount: 1047000,
        paymentMethod: "qris",
        paymentStatus: "lunas_simulasi",
        message: "",
        createdAt: "2026-12-20T00:00:00Z",
      },
      {
        code: "TKK-2027-002",
        name: "Sari",
        email: "sari@example.com",
        phone: "0813",
        status: "tidak_hadir",
        tierId: "vip",
        tierName: "VIP Workshop Pass",
        quantity: 2,
        unitPrice: 0,
        totalAmount: 0,
        paymentMethod: null,
        paymentStatus: "tidak_perlu",
        message: "Maaf berhalangan",
        createdAt: "2026-12-20T01:00:00Z",
      },
    ];

    const summary = computeRemainingQuota(sampleTier, submissions);
    expect(summary.bookedTotal).toBe(48);
    expect(summary.remaining).toBe(2);
    expect(summary.isSoldOut).toBe(false);
    expect(summary.percentUsed).toBe(96);
  });

  it("should clamp remaining quota at zero and flag sold out", () => {
    const overflowSubmissions: RsvpSubmission[] = [
      {
        code: "TKK-2027-003",
        name: "Riko",
        email: "riko@example.com",
        phone: "0814",
        status: "hadir",
        tierId: "vip",
        tierName: "VIP Workshop Pass",
        quantity: 10,
        unitPrice: 349000,
        totalAmount: 3490000,
        paymentMethod: "qris",
        paymentStatus: "lunas_simulasi",
        message: "",
        createdAt: "2026-12-20T02:00:00Z",
      },
    ];

    const summary = computeRemainingQuota(sampleTier, overflowSubmissions);
    expect(summary.remaining).toBe(0);
    expect(summary.isSoldOut).toBe(true);
    expect(summary.percentUsed).toBe(100);
  });

  it("should compute totals and format Indonesian Rupiah cleanly", () => {
    expect(calculateOrderTotal(149000, 3)).toBe(447000);
    expect(calculateOrderTotal(-100, 2)).toBe(0);
    expect(formatRupiah(0)).toBe("Gratis");
    expect(formatRupiah(149000)).toContain("149.000");
  });

  it("should generate formatted ticket codes and deterministic QR matrices", () => {
    expect(generateTicketCode("demo12")).toBe("TKK-2027-DEMO12");
    expect(generateTicketCode()).toMatch(/^TKK-2027-[A-Z0-9]{6}$/);

    const m1 = generateQrMatrix("TKK-2027-DEMO");
    const m2 = generateQrMatrix("TKK-2027-DEMO");
    const m3 = generateQrMatrix("TKK-2027-OTHER");

    expect(m1.length).toBe(21);
    expect(m1[0]?.length).toBe(21);
    expect(m1).toEqual(m2);
    expect(m1).not.toEqual(m3);
  });
});
