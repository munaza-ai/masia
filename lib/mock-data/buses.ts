import type { BusResult, ProviderOffer } from "@/types";
import { pick, randInt, seededRandom } from "./generate";

const OPERATORS = ["FlixBus", "Alsa", "RegioJet", "National Express", "Eurolines"];

function buildProviders(rand: () => number, basePrice: number, subId: string): ProviderOffer[] {
  return [
    {
      provider: "travelpayouts" as const,
      providerLabel: "FlixBus",
      price: basePrice,
      currency: "EUR",
      url: `/api/track-click?provider=travelpayouts&sub_id=${subId}`,
    },
  ];
}

export function generateBusResults(
  origin: string,
  destination: string,
  departDate: string,
  count = 6
): BusResult[] {
  const rand = seededRandom(`bus-${origin}-${destination}-${departDate}`);

  return Array.from({ length: count }, (_, i) => {
    const durationMinutes = randInt(rand, 90, 600);
    const price = randInt(rand, 8, 65);
    const id = `bus_${origin}_${destination}_${i}`;
    const departHour = randInt(rand, 5, 22);

    return {
      id,
      origin,
      destination,
      departureAt: `${departDate}T${String(departHour).padStart(2, "0")}:00:00Z`,
      arrivalAt: `${departDate}T${String((departHour + Math.floor(durationMinutes / 60)) % 24).padStart(2, "0")}:00:00Z`,
      operator: pick(rand, OPERATORS),
      price,
      currency: "EUR",
      durationMinutes,
      providers: buildProviders(rand, price, id),
    } satisfies BusResult;
  }).sort((a, b) => a.price - b.price);
}
