import type { ActivityResult, ProviderOffer } from "@/types";
import { getDestinationBySlug } from "./destinations";
import { pick, randInt, seededRandom } from "./generate";

const ACTIVITY_TEMPLATES = [
  { title: "Old Town Walking Tour", category: "Tours", durationHours: 2.5 },
  { title: "Skip-the-Line Museum Pass", category: "Culture", durationHours: 3 },
  { title: "Sunset Bay Cruise", category: "Cruises", durationHours: 2 },
  { title: "Street Food Tasting Tour", category: "Food & Drink", durationHours: 3 },
  { title: "Day Trip to Nearby Villages", category: "Day Trips", durationHours: 8 },
  { title: "Cooking Class with Local Chef", category: "Food & Drink", durationHours: 3.5 },
  { title: "Bike Tour of the City", category: "Tours", durationHours: 4 },
];

const PHOTO_POOL = [
  "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=800&auto=format&fit=crop",
];

function buildProviders(rand: () => number, basePrice: number, subId: string): ProviderOffer[] {
  return [
    {
      provider: "viator" as const,
      providerLabel: "Viator",
      price: basePrice,
      currency: "EUR",
      url: `/api/track-click?provider=viator&sub_id=${subId}`,
    },
  ];
}

export function generateActivityResults(destinationSlug: string, count = 9): ActivityResult[] {
  const destination = getDestinationBySlug(destinationSlug);
  const rand = seededRandom(`activities-${destinationSlug}`);

  return Array.from({ length: count }, (_, i) => {
    const template = pick(rand, ACTIVITY_TEMPLATES);
    const price = randInt(rand, 15, 140);
    const id = `activity_${destinationSlug}_${i}`;

    return {
      id,
      title: `${destination?.city ?? ""} ${template.title}`,
      city: destination?.city ?? destinationSlug,
      citySlug: destinationSlug,
      category: template.category,
      durationHours: template.durationHours,
      rating: Math.round((3.8 + rand() * 1.2) * 10) / 10,
      reviewCount: randInt(rand, 20, 3100),
      price,
      currency: "EUR",
      photo: pick(rand, PHOTO_POOL),
      freeCancellation: rand() > 0.4,
      providers: buildProviders(rand, price, id),
    } satisfies ActivityResult;
  });
}
