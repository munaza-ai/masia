import type { Metadata } from "next";
import { Suspense } from "react";

import { SearchWidget } from "@/components/search/SearchWidget";
import { HotelCard } from "@/components/search/HotelCard";
import { SortSelect } from "@/components/search/SortSelect";
import { ResultsSkeleton } from "@/components/search/ResultsSkeleton";
import { searchQuerySchema } from "@/lib/validations";
import { generateHotelResults } from "@/lib/mock-data/hotels";
import { resolveDestinationSlug, getDestinationBySlug } from "@/lib/mock-data/destinations";

export const metadata: Metadata = {
  title: "Compare hotel prices",
  description: "Compare hotel prices across multiple booking providers to find the best deal.",
};

interface PageProps {
  searchParams: Record<string, string | undefined>;
}

export default function HotelsSearchPage({ searchParams }: PageProps) {
  const parsed = searchQuerySchema.safeParse({ category: "hotels", ...searchParams });
  const destinationInput = parsed.success ? parsed.data.destination : "Lisbon";
  const slug = resolveDestinationSlug(destinationInput);
  const destination = getDestinationBySlug(slug);
  const sort = parsed.success ? parsed.data.sort ?? "price" : "price";

  return (
    <div className="container py-8">
      <SearchWidget defaultCategory="hotels" />

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold">
          Hotels in {destination?.city ?? destinationInput}
          {destination && <span className="font-normal text-muted-foreground">, {destination.country}</span>}
        </h1>
        <SortSelect />
      </div>

      <div className="mt-6">
        <Suspense fallback={<ResultsSkeleton />} key={`${slug}-${sort}`}>
          <HotelResults slug={slug} sort={sort} checkIn={parsed.success ? parsed.data.checkIn : undefined} checkOut={parsed.success ? parsed.data.checkOut : undefined} guests={parsed.success ? parsed.data.guests : undefined} />
        </Suspense>
      </div>
    </div>
  );
}

async function HotelResults({
  slug,
  sort,
  checkIn,
  checkOut,
  guests,
}: {
  slug: string;
  sort: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
}) {
  // Simulated latency to demonstrate streaming + Suspense; swap for a real fetch when live.
  await new Promise((resolve) => setTimeout(resolve, 250));

  const results = generateHotelResults(slug, 12);
  const sorted = [...results].sort((a, b) => {
    if (sort === "rating") return b.rating - a.rating;
    return a.priceFrom - b.priceFrom;
  });

  if (sorted.length === 0) {
    return <p className="py-16 text-center text-muted-foreground">No hotels found for this destination.</p>;
  }

  const hotelsJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: sorted.slice(0, 10).map((hotel, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Hotel",
        name: hotel.hotelName,
        address: { "@type": "PostalAddress", streetAddress: hotel.address, addressLocality: hotel.city },
        starRating: { "@type": "Rating", ratingValue: hotel.stars },
        aggregateRating: { "@type": "AggregateRating", ratingValue: hotel.rating, reviewCount: hotel.reviewCount },
        image: hotel.photo,
        priceRange: `${hotel.priceFrom} ${hotel.currency}`,
      },
    })),
  };

  return (
    <div className="space-y-4">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelsJsonLd) }}
      />
      {sorted.map((hotel) => (
        <HotelCard key={hotel.hotelId} hotel={hotel} destinationSlug={slug} checkIn={checkIn} checkOut={checkOut} guests={guests} />
      ))}
    </div>
  );
}
