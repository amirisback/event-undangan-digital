import type {
  GuestWish,
  RsvpSubmission,
  StoredRsvpState,
  TicketTier,
} from "@/types/event";
import { computeRemainingQuota, type TicketQuotaSummary } from "./tickets";

export const RSVP_STORAGE_KEY = "tkk_2027_rsvp_state_v1";

const EMPTY_STATE: StoredRsvpState = {
  version: 1,
  submissions: [],
};

function isBrowser(): boolean {
  return (
    typeof window !== "undefined" && typeof window.localStorage !== "undefined"
  );
}

function isValidSubmission(item: unknown): item is RsvpSubmission {
  if (!item || typeof item !== "object") return false;
  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.code === "string" &&
    typeof candidate.name === "string" &&
    (candidate.status === "hadir" || candidate.status === "tidak_hadir") &&
    typeof candidate.tierId === "string" &&
    typeof candidate.quantity === "number" &&
    typeof candidate.createdAt === "string"
  );
}

/**
 * Loads RSVP submissions safely from localStorage.
 */
export function loadRsvpState(): StoredRsvpState {
  if (!isBrowser()) {
    return EMPTY_STATE;
  }

  try {
    const raw = window.localStorage.getItem(RSVP_STORAGE_KEY);
    if (!raw) return EMPTY_STATE;

    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object") return EMPTY_STATE;

    const candidate = parsed as Record<string, unknown>;
    if (candidate.version !== 1 || !Array.isArray(candidate.submissions)) {
      return EMPTY_STATE;
    }

    return {
      version: 1,
      submissions: candidate.submissions.filter(isValidSubmission),
    };
  } catch {
    return EMPTY_STATE;
  }
}

/**
 * Appends a new RSVP submission into localStorage and dispatches a custom update event.
 */
export function saveRsvpSubmission(
  submission: RsvpSubmission
): StoredRsvpState {
  const current = loadRsvpState();
  const next: StoredRsvpState = {
    version: 1,
    submissions: [submission, ...current.submissions],
  };

  if (isBrowser()) {
    try {
      window.localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new CustomEvent("tkk-rsvp-updated"));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }

  return next;
}

/**
 * Finds an issued ticket pass by code (case-insensitive) from localStorage.
 */
export function getTicketByCode(code: string): RsvpSubmission | null {
  const normalized = code.trim().toUpperCase();
  const state = loadRsvpState();
  return (
    state.submissions.find(
      (item) =>
        item.status === "hadir" && item.code.toUpperCase() === normalized
    ) ?? null
  );
}

/**
 * Computes remaining quotas for all ticket tiers using stored local RSVPs.
 */
export function getTierQuotas(
  tiers: TicketTier[],
  submissions: RsvpSubmission[]
): Record<string, TicketQuotaSummary> {
  const map: Record<string, TicketQuotaSummary> = {};
  for (const tier of tiers) {
    map[tier.id] = computeRemainingQuota(tier, submissions);
  }
  return map;
}

/**
 * Combines newly submitted RSVP wishes with initial seeded guest wishes.
 */
export function mergeGuestWishes(
  seedWishes: GuestWish[],
  submissions: RsvpSubmission[]
): GuestWish[] {
  const localWishes: GuestWish[] = submissions.map((item) => ({
    id: `local-${item.code}`,
    name: item.name,
    status: item.status,
    ticketTierName: item.status === "hadir" ? item.tierName : undefined,
    guestCount: item.quantity,
    message:
      item.message.trim() ||
      (item.status === "hadir"
        ? "Sudah mengonfirmasi kehadiran. Sampai jumpa di Balai Kartini!"
        : "Mohon maaf belum bisa hadir tahun ini, semoga acaranya sukses!"),
    createdAt: item.createdAt,
  }));

  return [...localWishes, ...seedWishes];
}

/**
 * Sample demo ticket used when previewing /tiket/TKK-2027-DEMO directly.
 */
export const DEMO_TICKET_SUBMISSION: RsvpSubmission = {
  code: "TKK-2027-DEMO",
  name: "Budi Santoso",
  email: "budi.santoso@example.id",
  phone: "081234567890",
  status: "hadir",
  tierId: "vip",
  tierName: "VIP Workshop Pass",
  quantity: 2,
  unitPrice: 349000,
  totalAmount: 698000,
  paymentMethod: "qris",
  paymentStatus: "lunas_simulasi",
  message: "Siap mengikuti workshop dan bertemu komunitas kreator Jakarta!",
  createdAt: "2026-12-20T10:00:00+07:00",
};
