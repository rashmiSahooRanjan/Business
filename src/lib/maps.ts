/**
 * Converts a Google Maps place/share/search URL into a valid iframe-embeddable
 * Google Maps URL so the Contact page never hits "www.google.com refused to connect."
 */
export function toGoogleMapsEmbedUrl(
  rawEmbedOrPlaceUrl: string | undefined,
  fallbackAddress: string
): string {
  const raw = (rawEmbedOrPlaceUrl || "").trim();

  if (!raw) {
    return `https://maps.google.com/maps?q=${encodeURIComponent(fallbackAddress)}&z=15&output=embed`;
  }

  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return `https://maps.google.com/maps?q=${encodeURIComponent(fallbackAddress)}&z=15&output=embed`;
    }

    // Already a proper Google Maps embed URL
    if (
      parsed.pathname.includes("/maps/embed") ||
      parsed.searchParams.get("output") === "embed"
    ) {
      return parsed.toString();
    }

    // Extract exact pin coordinates (!3dLAT!4dLNG) from Google Maps place URLs
    const pinMatch = raw.match(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/);
    if (pinMatch) {
      return `https://maps.google.com/maps?q=${pinMatch[1]},${pinMatch[2]}&z=16&output=embed`;
    }

    // Fallback to viewport center coordinates (/@LAT,LNG)
    const atMatch = raw.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/);
    if (atMatch) {
      return `https://maps.google.com/maps?q=${atMatch[1]},${atMatch[2]}&z=16&output=embed`;
    }

    // Fallback to query parameter if present (e.g. /maps/search/?api=1&query=...)
    const qParam = parsed.searchParams.get("query") || parsed.searchParams.get("q");
    if (qParam) {
      return `https://maps.google.com/maps?q=${encodeURIComponent(qParam)}&z=15&output=embed`;
    }
  } catch {
    // Fall back to address query below
  }

  return `https://maps.google.com/maps?q=${encodeURIComponent(fallbackAddress)}&z=15&output=embed`;
}
