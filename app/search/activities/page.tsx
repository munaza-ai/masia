import type { Metadata } from "next";
import { Suspense } from "react";

import { SearchWidget } from "@/components/search/SearchWidget";
import { ActivityCard } from "@/components/search/ActivityCard";
import { ResultsSkeleton } from "@/components/search/ResultsSkeleton";
import { searchQuerySchema } from "@/lib/validations";
import { generateActivityResults } from "@/lib/mock-data/activities";
import { resolveDestinationSlug, getDestinationBySlug } from "@/lib/mock-data/destinations";

export const metadata: Metadata = {
  title: "Compare things to do",
  description: "Find and compare tours, activities and experiences worldwide.",
};

interface PageProps {
  searchParams: Record<string, string | undefined>;
}

export default function ActivitiesSearchPage({ searchParams }: PageProps) {
  const parsed = searchQuerySchema.safeParse({ category: "activities", ...searchParams });
  const destinationInput = parsed.success ? parsed.data.destination : "Lisbon";
  const slug = resolveDestinationSlug(destinationInput);
  const destination = getDestinationBySlug(slug);
  const guests = (parsed.success ? parsed.data.guests : undefined) ?? 1;

  return (
    <div className="container py-8">
      <SearchWidget defaultCategory="activities" />

      <div className="mt-8">
        <h1 className="text-xl font-bold">
          Things to do in {destination?.city ?? destinationInput}
          {destination && <span className="font-normal text-muted-foreground">, {destination.country}</span>}
        </h1>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Suspense fallback={<ResultsSkeleton count={6} />} key={slug}>
          <ActivityResults slug={slug} guests={guests} />
        </Suspense>
      </div>
    </div>
  );
}

async function ActivityResults({ slug, guests }: { slug: string; guests: number }) {
  await new Promise((resolve) => setTimeout(resolve, 250));
  const results = generateActivityResults(slug);

  if (results.length === 0) {
    return <p className="col-span-3 py-16 text-center text-muted-foreground">No activities found for this destination.</p>;
  }

  return (
    <>
      {results.map((activity) => (
        <ActivityCard key={activity.id} activity={activity} destinationSlug={slug} guests={guests} />
      ))}
    </>
  );
}
