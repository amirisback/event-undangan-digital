const MAX_GUEST_NAME_LENGTH = 80;

/**
 * Safely sanitizes guest names received via URL query parameters (e.g. ?to=Budi+Santoso).
 * Removes HTML tags, control characters, and excessive whitespace while preserving
 * Indonesian/international letters, numbers, apostrophes, periods, hyphens, and ampersands.
 */
export function sanitizeGuestName(
  raw: string | string[] | undefined | null
): string | null {
  if (!raw) {
    return null;
  }

  const candidate = Array.isArray(raw) ? raw[0] : raw;
  if (typeof candidate !== "string") {
    return null;
  }

  let decoded = candidate;
  try {
    decoded = decodeURIComponent(candidate.replace(/\+/g, " "));
  } catch {
    decoded = candidate.replace(/\+/g, " ");
  }

  const stripped = decoded
    .replace(/<[^>]*>/g, "")
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .replace(/[^\p{L}\p{N}\s.'&,-]/gu, "")
    .replace(/\s+/g, " ")
    .trim();

  if (!stripped) {
    return null;
  }

  return stripped.slice(0, MAX_GUEST_NAME_LENGTH).trim();
}

/**
 * Builds a personalized shareable invitation path with ?to= parameter.
 */
export function buildPersonalizedPath(
  basePath: string,
  guestName: string | null
): string {
  const cleanBase = basePath.startsWith("/") ? basePath : `/${basePath}`;
  if (!guestName) {
    return cleanBase;
  }
  const params = new URLSearchParams({ to: guestName });
  return `${cleanBase}?${params.toString()}`;
}
