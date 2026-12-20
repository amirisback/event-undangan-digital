import type { RsvpSubmission, TicketTier } from "@/types/event";

export interface TicketQuotaSummary {
  tierId: string;
  initialQuota: number;
  bookedTotal: number;
  remaining: number;
  percentUsed: number;
  isSoldOut: boolean;
}

/**
 * Computes remaining quota for a ticket tier given initial data and local RSVP submissions.
 * Only attending ("hadir") submissions decrement the tier quota.
 */
export function computeRemainingQuota(
  tier: TicketTier,
  submissions: RsvpSubmission[]
): TicketQuotaSummary {
  const localBooked = submissions
    .filter((item) => item.status === "hadir" && item.tierId === tier.id)
    .reduce((sum, item) => sum + Math.max(0, item.quantity), 0);

  const bookedTotal = tier.bookedCount + localBooked;
  const remaining = Math.max(0, tier.initialQuota - bookedTotal);
  const percentUsed =
    tier.initialQuota > 0
      ? Math.min(100, Math.round((bookedTotal / tier.initialQuota) * 100))
      : 100;

  return {
    tierId: tier.id,
    initialQuota: tier.initialQuota,
    bookedTotal,
    remaining,
    percentUsed,
    isSoldOut: remaining === 0,
  };
}

/**
 * Calculates total order amount cleanly without negative values.
 */
export function calculateOrderTotal(
  unitPrice: number,
  quantity: number
): number {
  const safePrice = Math.max(0, Math.floor(unitPrice));
  const safeQty = Math.max(0, Math.floor(quantity));
  return safePrice * safeQty;
}

/**
 * Formats integer rupiah amounts for Indonesian locale display.
 */
export function formatRupiah(amount: number, freeLabel = "Gratis"): string {
  if (amount <= 0) {
    return freeLabel;
  }
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Generates a readable unique registration code (e.g. TKK-2027-AB12CD).
 */
export function generateTicketCode(seedSuffix?: string): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  if (seedSuffix) {
    const clean = seedSuffix
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "")
      .slice(0, 6)
      .padEnd(6, "X");
    return `TKK-2027-${clean}`;
  }

  let suffix = "";
  for (let i = 0; i < 6; i += 1) {
    const idx = Math.floor(Math.random() * alphabet.length);
    suffix += alphabet[idx];
  }
  return `TKK-2027-${suffix}`;
}

/**
 * Creates a deterministic 21x21 QR-like visual matrix (with 3 finder patterns,
 * timing lines, and FNV-1a seeded data modules) strictly for local pass simulation.
 */
export function generateQrMatrix(value: string, size = 21): boolean[][] {
  const grid: boolean[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => false)
  );
  const reserved: boolean[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => false)
  );

  const placeFinder = (startRow: number, startCol: number): void => {
    for (let r = -1; r <= 7; r += 1) {
      for (let c = -1; c <= 7; c += 1) {
        const row = startRow + r;
        const col = startCol + c;
        if (row < 0 || row >= size || col < 0 || col >= size) continue;
        reserved[row][col] = true;
        const inOuterBorder = r === 0 || r === 6 || c === 0 || c === 6;
        const inCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        const inside = r >= 0 && r <= 6 && c >= 0 && c <= 6;
        grid[row][col] = inside && (inOuterBorder || inCenter);
      }
    }
  };

  placeFinder(0, 0);
  placeFinder(0, size - 7);
  placeFinder(size - 7, 0);

  // Timing patterns
  for (let i = 8; i < size - 8; i += 1) {
    reserved[6][i] = true;
    reserved[i][6] = true;
    const dark = i % 2 === 0;
    grid[6][i] = dark;
    grid[i][6] = dark;
  }

  // Deterministic FNV-1a hash seed expanded via xorshift32
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  let state = hash >>> 0 || 0x9e3779b9;

  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      if (reserved[r][c]) continue;
      state ^= state << 13;
      state ^= state >>> 17;
      state ^= state << 5;
      grid[r][c] = (state >>> 0) % 10 < 5;
    }
  }

  return grid;
}
