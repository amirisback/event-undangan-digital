import eventJson from "@/data/event.json";
import speakersJson from "@/data/speakers.json";
import rundownJson from "@/data/rundown.json";
import ticketsJson from "@/data/tickets.json";
import faqsJson from "@/data/faqs.json";
import wishesJson from "@/data/wishes.json";
import type {
  EventInfo,
  FaqItem,
  GuestWish,
  RundownSession,
  Speaker,
  TicketTier,
} from "@/types/event";

export const EVENT_DATA: EventInfo = eventJson;
export const SPEAKERS_DATA: Speaker[] = speakersJson as Speaker[];
export const RUNDOWN_DATA: RundownSession[] = rundownJson as RundownSession[];
export const TICKETS_DATA: TicketTier[] = ticketsJson as TicketTier[];
export const FAQS_DATA: FaqItem[] = faqsJson as FaqItem[];
export const INITIAL_WISHES_DATA: GuestWish[] = wishesJson as GuestWish[];
