"use client";

import { useEffect, useState } from "react";
import { loadRsvpState } from "@/lib/rsvp-storage";
import type { RsvpSubmission } from "@/types/event";

export function useRsvpSubmissions(): {
  submissions: RsvpSubmission[];
  hydrated: boolean;
} {
  const [submissions, setSubmissions] = useState<RsvpSubmission[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const sync = (): void => {
      setSubmissions(loadRsvpState().submissions);
      setHydrated(true);
    };

    const timer = window.setTimeout(sync, 0);
    window.addEventListener("tkk-rsvp-updated", sync);
    window.addEventListener("storage", sync);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("tkk-rsvp-updated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return { submissions, hydrated };
}
