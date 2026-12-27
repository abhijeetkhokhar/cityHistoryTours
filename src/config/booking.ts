/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  BOOKING LINKS
 *  Paste the live booking URL for each tour (e.g. your Rezdy, FareHarbor,
 *  Bókun, GetYourGuide or Viator product page).
 *
 *  While a URL is empty, every "Book Now" button for that tour sends visitors
 *  to the contact form with the tour pre-selected, so no booking request is lost
 *  and nothing fake is ever shown.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const bookingUrls: Record<string, string> = {
  "sagrada-familia-tour":
    "https://www.getyourguide.com/barcelona-l45/sagrada-familia-skip-the-line-tour-t451750/",
  "park-guell-tour":
    "https://www.getyourguide.com/barcelona-l45/barcelona-park-guell-guided-tour-t419045/",
  "barcelona-walking-tour":
    "https://www.getyourguide.com/barcelona-l45/barcelona-old-town-and-gothic-quarter-walking-tour-t61664/",
  "montserrat-tour-from-barcelona":
    "https://www.getyourguide.com/barcelona-l45/barcelona-montserrat-tour-with-optional-winelunch-t382639/",
};

/**
 * Your GetYourGuide partner (affiliate) ID. It is added automatically to every
 * GetYourGuide link above, so bookings are credited to your partner account.
 */
export const GETYOURGUIDE_PARTNER_ID = "6WVF80I";

/** Adds tracking parameters (e.g. GetYourGuide partner_id) to a booking URL. */
function withTracking(url: string): string {
  try {
    const u = new URL(url);
    if (GETYOURGUIDE_PARTNER_ID && /(^|\.)getyourguide\.[a-z.]+$/i.test(u.hostname) && !u.searchParams.has("partner_id")) {
      u.searchParams.set("partner_id", GETYOURGUIDE_PARTNER_ID);
    }
    return u.toString();
  } catch {
    return url;
  }
}

export type BookingTarget = {
  href: string;
  external: boolean;
};

export function getBookingTarget(slug: string): BookingTarget {
  const url = bookingUrls[slug]?.trim();
  if (url && /^https?:\/\//i.test(url)) {
    return { href: withTracking(url), external: true };
  }
  return { href: `/contact?tour=${encodeURIComponent(slug)}#enquiry`, external: false };
}
