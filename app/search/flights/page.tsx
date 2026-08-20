import type { Metadata } from "next";
import { Suspense } from "react";

import { SearchWidget } from "@/components/search/SearchWidget";
import { FlightCard } from "@/components/search/FlightCard";
import { SortSelect } from "@/components/search/SortSelect";
import { ResultsSkeleton } from "@/components/search/ResultsSkeleton";
import { searchQuerySchema } from "@/lib/validations";
import { generateFlightResults } from "@/lib/mock-data/flights";
import { resolveDestinationSlug, getDestinationBySlug } from "@/lib/mock-data/destinations";

export const metadata: Metadata = {
  title: "Compare flight prices",
  description: "Compare flight prices across multiple booking providers to find the best deal.",
};

interface PageProps {
  searchParams: Record<string, string | undefined>;
}

const FLIGHT_SORT_OPTIONS = [
  { value: "price", label: "Price (lowest first)" },
  { value: "duration", label: "Duration (shortest first)" },
];

export default function FlightsSearchPage({ searchParams }: PageProps) {
  const parsed = searchQuerySchema.safeParse({ category: "flights", ...searchParams });
  const destinationInput = parsed.success ? parsed.data.destination : "Lisbon";
  const origin = (parsed.success ? parsed.data.origin : undefined) || "NYC";
  const slug = resolveDestinationSlug(destinationInput);
  const destination = getDestinationBySlug(slug);
  const departDate = (parsed.success ? parsed.data.checkIn : undefined) ?? new Date().toISOString().slice(0, 10);
  const returnDate = parsed.success ? parsed.data.checkOut : undefined;
  const sort = parsed.success ? parsed.data.sort ?? "price" : "price";
  const guests = (parsed.success ? parsed.data.guests : undefined) ?? 1;

  return (
    <div className="container py-8">
      <SearchWidget defaultCategory="flights" />

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold">
          Flights from {origin} to {destination?.city ?? destinationInput}
        </h1>
        <SortSelect options={FLIGHT_SORT_OPTIONS} />
      </div>

      <div className="mt-6">
        <Suspense fallback={<ResultsSkeleton />} key={`${origin}-${slug}-${departDate}-${sort}`}>
          <FlightResults origin={origin} slug={slug} departDate={departDate} returnDate={returnDate} sort={sort} guests={guests} />
        </Suspense>
      </div>
    </div>
  );
}

async function FlightResults({
  origin,
  slug,
  departDate,
  returnDate,
  sort,
  guests,
}: {
  origin: string;
  slug: string;
  departDate: string;
  returnDate?: string;
  sort: string;
  guests: number;
}) {
  await new Promise((resolve) => setTimeout(resolve, 250));

  const results = generateFlightResults(origin, slug, departDate, returnDate, 10);
  const sorted = [...results].sort((a, b) => {
    if (sort === "duration") return a.durationMinutes - b.durationMinutes;
    return a.price - b.price;
  });

  if (sorted.length === 0) {
    return <p className="py-16 text-center text-muted-foreground">No flights found for this route.</p>;
  }

  const flightsJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: sorted.slice(0, 10).map((flight, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Flight",
        flightNumber: flight.flightNumber,
        provider: { "@type": "Airline", name: flight.airlineName, iataCode: flight.airline },
        departureAirport: { "@type": "Airport", iataCode: flight.originAirport },
        arrivalAirport: { "@type": "Airport", iataCode: flight.destinationAirport },
        departureTime: flight.departureAt,
        offers: { "@type": "Offer", price: flight.price, priceCurrency: flight.currency },
      },
    })),
  };

  return (
    <div className="space-y-3">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(flightsJsonLd) }}
      />
      {sorted.map((flight, i) => (
        <FlightCard key={`${flight.flightNumber}-${i}`} flight={flight} destinationSlug={slug} guests={guests} />
      ))}
    </div>
  );
}
