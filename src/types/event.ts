export type SessionTrack = "Keynote" | "Workshop" | "Talkshow" | "Pameran";

export type AttendanceStatus = "hadir" | "tidak_hadir";

export type PaymentMethod = "qris" | "va_bca" | "va_mandiri" | "ewallet";

export type PaymentStatus = "gratis" | "lunas_simulasi" | "tidak_perlu";

export interface EventHighlight {
  value: string;
  label: string;
}

export interface TransitAccess {
  mode: string;
  station: string;
  duration: string;
}

export interface EventInfo {
  id: string;
  name: string;
  edition: string;
  tagline: string;
  description: string;
  dateDisplay: string;
  timeDisplay: string;
  startIso: string;
  endIso: string;
  timezone: string;
  organizer: string;
  contactEmail: string;
  contactPhone: string;
  venue: {
    name: string;
    hall: string;
    streetAddress: string;
    locality: string;
    region: string;
    postalCode: string;
    country: string;
    fullAddress: string;
    coordinates: {
      lat: number;
      lng: number;
    };
    googleMapsUrl: string;
    directionsUrl: string;
    openingHours: string;
    transit: TransitAccess[];
  };
  highlights: EventHighlight[];
}

export interface Speaker {
  id: string;
  name: string;
  role: string;
  organization: string;
  topic: string;
  sessionTime: string;
  bio: string;
  avatar: string;
  track: SessionTrack;
}

export interface RundownSession {
  id: string;
  day: 1 | 2;
  dayLabel: string;
  time: string;
  duration: string;
  title: string;
  speaker: string;
  room: string;
  track: SessionTrack;
  description: string;
}

export interface TicketTier {
  id: string;
  name: string;
  badge: string;
  price: number;
  initialQuota: number;
  bookedCount: number;
  description: string;
  benefits: string[];
  highlighted: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface GuestWish {
  id: string;
  name: string;
  status: AttendanceStatus;
  ticketTierName?: string;
  guestCount: number;
  message: string;
  createdAt: string;
}

export interface RsvpSubmission {
  code: string;
  name: string;
  email: string;
  phone: string;
  status: AttendanceStatus;
  tierId: string;
  tierName: string;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  paymentMethod: PaymentMethod | null;
  paymentStatus: PaymentStatus;
  message: string;
  createdAt: string;
}

export interface StoredRsvpState {
  version: 1;
  submissions: RsvpSubmission[];
}
