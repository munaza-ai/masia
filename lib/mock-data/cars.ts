import type { CarResult, ProviderOffer } from "@/types";
import { getDestinationBySlug } from "./destinations";
import { pick, randInt, seededRandom } from "./generate";

const VENDORS = ["Hertz", "Avis", "Europcar", "Sixt", "Enterprise", "Budget"];
const CATEGORIES = [
  { category: "Economy", carModel: "Volkswagen Polo or similar", seats: 4, bags: 1 },
  { category: "Compact", carModel: "Opel Corsa or similar", seats: 5, bags: 2 },
  { category: "SUV", carModel: "Nissan Qashqai or similar", seats: 5, bags: 3 },
  { category: "Minivan", carModel: "Ford Galaxy or similar", seats: 7, bags: 4 },
];

const PHOTO_POOL = [
  "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1493238792000-8113da705763?q=80&w=800&auto=format&fit=crop",
];

function buildProviders(rand: () => number, basePrice: number, subId: string): ProviderOffer[] {
  const providerDefs: { provider: ProviderOffer["provider"]; label: string }[] = [
    { provider: "rentalcars", label: "Rentalcars.com" },
    { provider: "booking", label: "Booking.com Cars" },
  ];
  return providerDefs
    .map(({ provider, label }) => {
      const variance = randInt(rand, -6, 10);
      return {
        provider,
        providerLabel: label,
        price: Math.max(10, basePrice + variance),
        currency: "EUR",
        url: `/api/track-click?provider=${provider}&sub_id=${subId}`,
      };
    })
    .sort((a, b) => a.price - b.price);
}

export function generateCarResults(destinationSlug: string, days = 3, count = 8): CarResult[] {
  const destination = getDestinationBySlug(destinationSlug);
  const rand = seededRandom(`cars-${destinationSlug}-${days}`);

  return Array.from({ length: count }, (_, i) => {
    const def = pick(rand, CATEGORIES);
    const pricePerDay = randInt(rand, 18, 90);
    const id = `car_${destinationSlug}_${i}`;
    const providers = buildProviders(rand, pricePerDay * days, id);

    return {
      id,
      vendor: pick(rand, VENDORS),
      carModel: def.carModel,
      category: def.category,
      transmission: rand() > 0.3 ? "automatic" : "manual",
      seats: def.seats,
      bags: def.bags,
      pricePerDay,
      totalPrice: providers[0].price,
      currency: "EUR",
      photo: pick(rand, PHOTO_POOL),
      pickupLocation: `${destination?.city ?? destinationSlug} Airport (${destination?.airportCode ?? ""})`,
      providers,
    } satisfies CarResult;
  }).sort((a, b) => a.totalPrice - b.totalPrice);
}
