import type { ProviderId } from "@/types";

/**
 * Parameters used to build a provider deep link. Not every provider needs
 * every field - each implementation picks what it needs.
 */
export interface DeepLinkParams {
  category: "flights" | "hotels" | "cars" | "bus" | "activities";
  destinationSlug?: string;
  destinationCity?: string;
  origin?: string;
  checkIn?: string; // YYYY-MM-DD
  checkOut?: string; // YYYY-MM-DD
  guests?: number;
  hotelId?: number;
  flightNumber?: string;
  dealId?: string;
  subId: string; // our tracking sub-id, appended to every outbound link
}

/**
 * A pluggable travel affiliate provider. Real providers (Travelpayouts,
 * Booking.com Partner Hub, Skyscanner, Rentalcars, Viator) implement this
 * interface so the UI never needs to know provider-specific URL formats.
 */
export interface AffiliateProvider {
  id: ProviderId;
  name: string;
  /** Query-param key this provider uses to receive our tracking sub-id. */
  trackingParamKey: string;
  /** Build the full outbound deep link, including our sub-id and any affiliate id. */
  buildDeepLink(params: DeepLinkParams): string;
}

const BOOKING_AFFILIATE_ID = process.env.BOOKING_AFFILIATE_ID || "MASIA_DEMO";
const SKYSCANNER_PARTNER_ID = process.env.SKYSCANNER_PARTNER_ID || "MASIA_DEMO";
const RENTALCARS_AFFILIATE_ID = process.env.RENTALCARS_AFFILIATE_ID || "MASIA_DEMO";
const VIATOR_PARTNER_ID = process.env.VIATOR_PARTNER_ID || "MASIA_DEMO";
const TRAVELPAYOUTS_MARKER = process.env.TRAVELPAYOUTS_MARKER || "MASIA_DEMO";

export const travelpayoutsProvider: AffiliateProvider = {
  id: "travelpayouts",
  name: "Travelpayouts",
  trackingParamKey: "sub_id",
  buildDeepLink({ category, destinationCity, origin, checkIn, checkOut, guests, subId }) {
    const base =
      category === "flights"
        ? "https://www.aviasales.com/search"
        : "https://search.hotellook.com/hotels";
    const url = new URL(base);
    if (origin) url.searchParams.set("origin", origin);
    if (destinationCity) url.searchParams.set("destination", destinationCity);
    if (checkIn) url.searchParams.set("checkIn", checkIn);
    if (checkOut) url.searchParams.set("checkOut", checkOut);
    if (guests) url.searchParams.set("adults", String(guests));
    url.searchParams.set("marker", TRAVELPAYOUTS_MARKER);
    url.searchParams.set(this.trackingParamKey, subId);
    return url.toString();
  },
};

export const bookingProvider: AffiliateProvider = {
  id: "booking",
  name: "Booking.com",
  trackingParamKey: "aid_sub",
  buildDeepLink({ destinationCity, checkIn, checkOut, guests, hotelId, subId }) {
    const url = new URL("https://www.booking.com/searchresults.html");
    if (destinationCity) url.searchParams.set("ss", destinationCity);
    if (checkIn) url.searchParams.set("checkin", checkIn);
    if (checkOut) url.searchParams.set("checkout", checkOut);
    if (guests) url.searchParams.set("group_adults", String(guests));
    if (hotelId) url.searchParams.set("hotel_id", String(hotelId));
    url.searchParams.set("aid", BOOKING_AFFILIATE_ID);
    url.searchParams.set(this.trackingParamKey, subId);
    return url.toString();
  },
};

export const skyscannerProvider: AffiliateProvider = {
  id: "skyscanner",
  name: "Skyscanner",
  trackingParamKey: "associateid_sub",
  buildDeepLink({ origin, destinationCity, checkIn, checkOut, subId }) {
    const url = new URL("https://www.skyscanner.net/transport/flights");
    const path = `${origin ?? ""}/${destinationCity ?? ""}/${checkIn ?? ""}/${checkOut ?? ""}`
      .replace(/\/+$/g, "")
      .toLowerCase();
    url.pathname = `${url.pathname}/${path}`;
    url.searchParams.set("associateid", SKYSCANNER_PARTNER_ID);
    url.searchParams.set(this.trackingParamKey, subId);
    return url.toString();
  },
};

export const rentalcarsProvider: AffiliateProvider = {
  id: "rentalcars",
  name: "Rentalcars.com",
  trackingParamKey: "affiliateSub",
  buildDeepLink({ destinationCity, checkIn, checkOut, subId }) {
    const url = new URL("https://www.rentalcars.com/SearchResults.do");
    if (destinationCity) url.searchParams.set("location", destinationCity);
    if (checkIn) url.searchParams.set("puDate", checkIn);
    if (checkOut) url.searchParams.set("doDate", checkOut);
    url.searchParams.set("affiliateCode", RENTALCARS_AFFILIATE_ID);
    url.searchParams.set(this.trackingParamKey, subId);
    return url.toString();
  },
};

export const viatorProvider: AffiliateProvider = {
  id: "viator",
  name: "Viator",
  trackingParamKey: "pid_sub",
  buildDeepLink({ destinationCity, dealId, subId }) {
    const url = new URL("https://www.viator.com/searchResults/all");
    if (destinationCity) url.searchParams.set("text", destinationCity);
    if (dealId) url.searchParams.set("productCode", dealId);
    url.searchParams.set("pid", VIATOR_PARTNER_ID);
    url.searchParams.set(this.trackingParamKey, subId);
    return url.toString();
  },
};

export const affiliateProviders: Record<ProviderId, AffiliateProvider> = {
  travelpayouts: travelpayoutsProvider,
  booking: bookingProvider,
  skyscanner: skyscannerProvider,
  rentalcars: rentalcarsProvider,
  viator: viatorProvider,
};

export function getAffiliateProvider(id: ProviderId): AffiliateProvider {
  const provider = affiliateProviders[id];
  if (!provider) throw new Error(`Unknown affiliate provider: ${id}`);
  return provider;
}

/** Per-person processing surcharge (EUR) shown at checkout / applied when we take payment on-site. */
export const BOOKING_PROCESSING_FEE_PER_PERSON_EUR = Number(
  process.env.NEXT_PUBLIC_BOOKING_PROCESSING_FEE_PER_PERSON_EUR || "10"
);

export function calculateProcessingFee(guests = 1): number {
  return BOOKING_PROCESSING_FEE_PER_PERSON_EUR * Math.max(1, guests);
}

export function generateSubId(sessionId: string): string {
  return `masia_${sessionId}`.slice(0, 60);
}
