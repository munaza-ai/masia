import type { Metadata } from "next";
import { Suspense } from "react";

import { SearchWidget } from "@/components/search/SearchWidget";
import { BusCard } from "@/components/search/BusCard";
import { ResultsSkeleton } from "@/components/search/ResultsSkeleton";
import { searchQuerySchema } from "@/lib/validations";
import { generateBusResults } from "@/lib/mock-data/buses";
import { resolveDestinationSlug, getDestinationBySlug } from "@/lib/mock-data/destinations";

export const metadata: Metadata = {
  title: "Compare bus prices",
  description: "Compare intercity bus prices across multiple providers to find the best deal.",
};

interface PageProps {
  searchParams: Record<string, string | undefined>;
}

export default function BusSearchPage({ searchParams }: PageProps) {
  const parsed = searchQuerySchema.safeParse({ category: "bus", ...searchParams });
  const destinationInput = parsed.success ? parsed.data.destination : "Lisbon";
  const origin = (parsed.success ? parsed.data.origin : undefined) || "Porto";
  const slug = resolveDestinationSlug(destinationInput);
  const destination = getDestinationBySlug(slug);
  const departDate = (parsed.success ? parsed.data.checkIn : undefined) ?? new Date().toISOString().slice(0, 10);
  const guests = (parsed.success ? parsed.data.guests : undefined) ?? 1;

  return (
    <div className="container py-8">
      <SearchWidget defaultCategory="bus" />

      <div className="mt-8">
        <h1 className="text-xl font-bold">
          Buses from {origin} to {destination?.city ?? destinationInput}
        </h1>
      </div>

      <div className="mt-6 space-y-3">
        <Suspense fallback={<ResultsSkeleton count={4} />} key={`${origin}-${slug}-${departDate}`}>
          <BusResults
            origin={origin}
            destinationCity={destination?.city ?? destinationInput}
            slug={slug}
            departDate={departDate}
            guests={guests}
          />
        </Suspense>
      </div>
    </div>
  );
}

async function BusResults({
  origin,
  destinationCity,
  slug,
  departDate,
  guests,
}: {
  origin: string;
  destinationCity: string;
  slug: string;
  departDate: string;
  guests: number;
}) {
  await new Promise((resolve) => setTimeout(resolve, 250));
  const results = generateBusResults(origin, destinationCity, departDate);

  if (results.length === 0) {
    return <p className="py-16 text-center text-muted-foreground">No buses found for this route.</p>;
  }

  return (
    <>
      {results.map((bus) => (
        <BusCard key={bus.id} bus={bus} destinationSlug={slug} guests={guests} />
      ))}
    </>
  );
}
