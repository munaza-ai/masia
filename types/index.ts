// Domain types. Hotel/Flight shapes intentionally mirror Travelpayouts'
// Hotellook / Aviasales API responses so real API calls can be swapped in
// for the mock data later without restructuring the UI layer.

export type SearchCategory = "flights" | "hotels" | "cars" | "bus" | "activities";

export type ProviderId =
  | "travelpayouts"
  | "booking"
  | "skyscanner"
  | "rentalcars"
  | "viator";

/** One provider's offer for a given hotel/flight, used for price comparison. */
export interface ProviderOffer {
  provider: ProviderId;
  providerLabel: string;
  price: number; // in currency units (not cents) - matches Travelpayouts convention
  currency: string;
  url: string; // affiliate deep link
}

/** Mirrors Travelpayouts Hotellook `hotelId`/`priceFrom` cache response shape. */
export interface HotelResult {
  hotelId: number;
  hotelName: string;
  location: {
    lat: number;
    lon: number;
    geoDistance?: number;
  };
  address: string;
  city: string;
  citySlug: string;
  countryCode: string;
  stars: number;
  rating: number; // 0-10 guest rating, Travelpayouts convention
  reviewCount: number;
  priceFrom: number;
  priceAvg: number;
  currency: string;
  photo: string;
  photos: string[];
  amenities: string[];
  providers: ProviderOffer[];
  priceDropPercent?: number;
}

/** Mirrors Travelpayouts Aviasales `/v1/prices/cheap` style response shape. */
export interface FlightResult {
  origin: string;
  originAirport: string;
  destination: string;
  destinationAirport: string;
  departureAt: string; // ISO
  returnAt?: string; // ISO
  price: number;
  currency: string;
  airline: string;
  airlineName: string;
  flightNumber: string;
  transfers: number;
  returnTransfers?: number;
  durationMinutes: number;
  link: string;
  providers: ProviderOffer[];
}

export interface CarResult {
  id: string;
  vendor: string;
  carModel: string;
  category: string;
  transmission: "automatic" | "manual";
  seats: number;
  bags: number;
  pricePerDay: number;
  totalPrice: number;
  currency: string;
  photo: string;
  pickupLocation: string;
  providers: ProviderOffer[];
}

export interface ActivityResult {
  id: string;
  title: string;
  city: string;
  citySlug: string;
  category: string;
  durationHours: number;
  rating: number;
  reviewCount: number;
  price: number;
  currency: string;
  photo: string;
  freeCancellation: boolean;
  providers: ProviderOffer[];
}

export interface BusResult {
  id: string;
  origin: string;
  destination: string;
  departureAt: string;
  arrivalAt: string;
  operator: string;
  price: number;
  currency: string;
  durationMinutes: number;
  providers: ProviderOffer[];
}

export interface Destination {
  slug: string;
  city: string;
  country: string;
  continent: string;
  airportCode?: string;
  heroImage: string;
  summary: string;
  content: string; // markdown
  neighborhoods?: { name: string; description: string }[];
  trending?: boolean;
  avgHotelPrice?: number; // EUR
}

export interface Deal {
  id: string;
  category: SearchCategory;
  title: string;
  destinationSlug: string;
  destinationCity: string;
  image: string;
  basePrice: number;
  currency: string;
  discountPercent?: number;
  provider: ProviderId;
  providerLabel: string;
  deepLinkParams: Record<string, string>;
  description: string;
  validUntil?: string;
}
