import type { Metadata } from "next";
import { Suspense } from "react";

import { SearchWidget } from "@/components/search/SearchWidget";
import { CarCard } from "@/components/search/CarCard";
import { ResultsSkeleton } from "@/components/search/ResultsSkeleton";
import { searchQuerySchema } from "@/lib/validations";
import { generateCarResults } from "@/lib/mock-data/cars";
import { resolveDestinationSlug, getDestinationBySlug } from "@/lib/mock-data/destinations";

export const metadata: Metadata = {
  title: "Compare car rental prices",
  description: "Compare car rental prices across multiple providers to find the best deal.",
};

interface PageProps {
  searchParams: Record<string, string | undefined>;
}

export default function CarsSearchPage({ searchParams }: PageProps) {
  const parsed = searchQuerySchema.safeParse({ category: "cars", ...searchParams });
  const destinationInput = parsed.success ? parsed.data.destination : "Lisbon";
  const slug = resolveDestinationSlug(destinationInput);
  const destination = getDestinationBySlug(slug);
  const guests = (parsed.success ? parsed.data.guests : undefined) ?? 1;

  return (
    <div className="container py-8">
      <SearchWidget defaultCategory="cars" />

      <div className="mt-8">
        <h1 className="text-xl font-bold">
          Car rentals in {destination?.city ?? destinationInput}
          {destination && <span className="font-normal text-muted-foreground">, {destination.country}</span>}
        </h1>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Suspense fallback={<ResultsSkeleton count={4} />} key={slug}>
          <CarResults slug={slug} guests={guests} />
        </Suspense>
      </div>
    </div>
  );
}

async function CarResults({ slug, guests }: { slug: string; guests: number }) {
  await new Promise((resolve) => setTimeout(resolve, 250));
  const results = generateCarResults(slug);

  if (results.length === 0) {
    return <p className="col-span-2 py-16 text-center text-muted-foreground">No cars found for this destination.</p>;
  }

  return (
    <>
      {results.map((car) => (
        <CarCard key={car.id} car={car} destinationSlug={slug} guests={guests} />
      ))}
    </>
  );
}
