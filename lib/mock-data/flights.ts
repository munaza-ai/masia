import type { FlightResult, ProviderOffer } from "@/types";
import { getDestinationBySlug } from "./destinations";
import { pick, randInt, seededRandom } from "./generate";

const AIRLINES: { code: string; name: string }[] = [
  { code: "TP", name: "TAP Air Portugal" },
  { code: "FR", name: "Ryanair" },
  { code: "LH", name: "Lufthansa" },
  { code: "AF", name: "Air France" },
  { code: "TG", name: "Thai Airways" },
  { code: "TK", name: "Turkish Airlines" },
  { code: "AM", name: "Aeromexico" },
  { code: "NH", name: "ANA" },
  { code: "IB", name: "Iberia" },
  { code: "U2", name: "easyJet" },
];

function buildProviders(rand: () => number, basePrice: number, subId: string): ProviderOffer[] {
  const providerDefs: { provider: ProviderOffer["provider"]; label: string }[] = [
    { provider: "skyscanner", label: "Skyscanner" },
    { provider: "travelpayouts", label: "Aviasales" },
    { provider: "booking", label: "Booking.com Flights" },
  ];
  return providerDefs
    .map(({ provider, label }) => {
      const variance = randInt(rand, -15, 20);
      return {
        provider,
        providerLabel: label,
        price: Math.max(25, basePrice + variance),
        currency: "EUR",
        url: `/api/track-click?provider=${provider}&sub_id=${subId}`,
      };
    })
    .sort((a, b) => a.price - b.price);
}

export function generateFlightResults(
  origin: string,
  destinationSlug: string,
  departDate: string,
  returnDate?: string,
  count = 10
): FlightResult[] {
  const destination = getDestinationBySlug(destinationSlug);
  const rand = seededRandom(`flights-${origin}-${destinationSlug}-${departDate}`);
  const basePrice = randInt(rand, 60, 480);

  return Array.from({ length: count }, (_, i) => {
    const airline = pick(rand, AIRLINES);
    const transfers = randInt(rand, 0, 2);
    const durationMinutes = randInt(rand, 90, 780) + transfers * 90;
    const price = Math.max(29, basePrice + randInt(rand, -30, 60) + transfers * 20);
    const flightNumber = `${airline.code}${randInt(rand, 100, 9999)}`;
    const providers = buildProviders(rand, price, `flight_${flightNumber}_${i}`);

    return {
      origin,
      originAirport: origin,
      destination: destination?.airportCode ?? destinationSlug.slice(0, 3).toUpperCase(),
      destinationAirport: destination?.airportCode ?? destinationSlug.slice(0, 3).toUpperCase(),
      departureAt: `${departDate}T${String(randInt(rand, 5, 22)).padStart(2, "0")}:${pick(rand, ["00", "15", "30", "45"])}:00Z`,
      returnAt: returnDate
        ? `${returnDate}T${String(randInt(rand, 5, 22)).padStart(2, "0")}:${pick(rand, ["00", "15", "30", "45"])}:00Z`
        : undefined,
      price: providers[0].price,
      currency: "EUR",
      airline: airline.code,
      airlineName: airline.name,
      flightNumber,
      transfers,
      returnTransfers: returnDate ? randInt(rand, 0, 2) : undefined,
      durationMinutes,
      link: `/api/track-click?provider=travelpayouts&sub_id=flight_${flightNumber}`,
      providers,
    } satisfies FlightResult;
  }).sort((a, b) => a.price - b.price);
}
