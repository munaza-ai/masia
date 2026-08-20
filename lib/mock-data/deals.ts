import type { Deal } from "@/types";
import { destinations } from "./destinations";
import { pick, randInt, seededRandom } from "./generate";

const DEAL_TEMPLATES = [
  { category: "hotels" as const, titleSuffix: "Hotel Deal", provider: "booking" as const, label: "Booking.com" },
  { category: "flights" as const, titleSuffix: "Flight Deal", provider: "skyscanner" as const, label: "Skyscanner" },
  { category: "activities" as const, titleSuffix: "Experience Deal", provider: "viator" as const, label: "Viator" },
];

const rand = seededRandom("deals-carousel");

export const deals: Deal[] = destinations.flatMap((destination, i) => {
  const template = DEAL_TEMPLATES[i % DEAL_TEMPLATES.length];
  const basePrice = destination.avgHotelPrice ?? 70;
  const discountPercent = randInt(rand, 10, 40);
  const id = `deal_${destination.slug}_${template.category}`;

  return [
    {
      id,
      category: template.category,
      title: `${destination.city} ${template.titleSuffix}`,
      destinationSlug: destination.slug,
      destinationCity: destination.city,
      image: destination.heroImage,
      basePrice: Math.max(19, Math.round(basePrice * (1 - discountPercent / 100))),
      currency: "EUR",
      discountPercent,
      provider: template.provider,
      providerLabel: template.label,
      deepLinkParams: {
        category: template.category,
        destinationSlug: destination.slug,
        destinationCity: destination.city,
      },
      description: `Limited-time ${template.titleSuffix.toLowerCase()} for ${destination.city}, ${destination.country}. Compare prices across providers before you book.`,
      validUntil: undefined,
    } satisfies Deal,
  ];
});

export function getDealById(id: string): Deal | undefined {
  return deals.find((d) => d.id === id);
}

export function getCheapestDealsThisWeek(count = 8): Deal[] {
  return [...deals].sort((a, b) => (b.discountPercent ?? 0) - (a.discountPercent ?? 0)).slice(0, count);
}
