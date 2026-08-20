import type { HotelResult, ProviderOffer } from "@/types";
import { getDestinationBySlug } from "./destinations";
import { pick, randInt, seededRandom } from "./generate";

const HOTEL_NAME_PREFIXES = [
  "Grand", "Central", "Plaza", "Garden", "Royal", "Metro", "Harbor", "Sunset",
  "Boutique", "Riverside", "Old Town", "Skyline",
];
const HOTEL_NAME_SUFFIXES = ["Hotel", "Suites", "Inn", "Residence", "House", "Lodge"];

const AMENITIES_POOL = [
  "Free WiFi", "Breakfast included", "Pool", "Air conditioning", "Airport shuttle",
  "24-hour front desk", "Fitness center", "Pet friendly", "Non-smoking rooms", "Bar",
];

const PHOTO_POOL = [
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1568084680786-a84f91d1153c?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=800&auto=format&fit=crop",
];

function buildProviders(rand: () => number, basePrice: number, subId: string): ProviderOffer[] {
  const providerDefs: { provider: ProviderOffer["provider"]; label: string }[] = [
    { provider: "booking", label: "Booking.com" },
    { provider: "travelpayouts", label: "Hotellook" },
    { provider: "skyscanner", label: "Skyscanner Hotels" },
  ];
  return providerDefs.map(({ provider, label }) => {
    const variance = randInt(rand, -8, 12);
    return {
      provider,
      providerLabel: label,
      price: Math.max(15, basePrice + variance),
      currency: "EUR",
      url: `/api/track-click?provider=${provider}&sub_id=${subId}`,
    };
  }).sort((a, b) => a.price - b.price);
}

export function generateHotelResults(destinationSlug: string, count = 12): HotelResult[] {
  const destination = getDestinationBySlug(destinationSlug);
  const rand = seededRandom(`hotels-${destinationSlug}`);
  const base = destination?.avgHotelPrice ?? 70;

  return Array.from({ length: count }, (_, i) => {
    const stars = randInt(rand, 2, 5);
    const priceFrom = Math.max(18, Math.round(base * (0.6 + stars * 0.15) + randInt(rand, -10, 25)));
    const hotelId = 100000 + i + Math.round(rand() * 900);
    const providers = buildProviders(rand, priceFrom, `hotel_${hotelId}`);

    return {
      hotelId,
      hotelName: `${pick(rand, HOTEL_NAME_PREFIXES)} ${pick(rand, HOTEL_NAME_SUFFIXES)} ${destination?.city ?? ""}`.trim(),
      location: { lat: 0, lon: 0 },
      address: `${randInt(rand, 1, 200)} ${pick(rand, ["Main St", "Rua Central", "Calle Mayor", "High St"])}`,
      city: destination?.city ?? destinationSlug,
      citySlug: destinationSlug,
      countryCode: (destination?.country ?? "").slice(0, 2).toUpperCase(),
      stars,
      rating: Math.round((5 + rand() * 4.5) * 10) / 10,
      reviewCount: randInt(rand, 40, 4200),
      priceFrom: providers[0].price,
      priceAvg: priceFrom,
      currency: "EUR",
      photo: pick(rand, PHOTO_POOL),
      photos: [pick(rand, PHOTO_POOL), pick(rand, PHOTO_POOL), pick(rand, PHOTO_POOL)],
      amenities: Array.from(new Set(Array.from({ length: 4 }, () => pick(rand, AMENITIES_POOL)))),
      providers,
      priceDropPercent: rand() > 0.7 ? randInt(rand, 8, 30) : undefined,
    } satisfies HotelResult;
  });
}

export function getHotelById(destinationSlug: string, hotelId: number): HotelResult | undefined {
  return generateHotelResults(destinationSlug, 40).find((h) => h.hotelId === hotelId);
}
