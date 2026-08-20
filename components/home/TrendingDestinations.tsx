import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { getTrendingDestinations } from "@/lib/mock-data/destinations";
import { Card, CardContent } from "@/components/ui/card";
import { formatPrice } from "@/lib/utils";

export function TrendingDestinations() {
  const trending = getTrendingDestinations().slice(0, 8);

  return (
    <section className="container py-16">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Trending destinations</h2>
          <p className="mt-1 text-muted-foreground">Popular this month, based on searches from travelers like you.</p>
        </div>
        <Link href="/destinations" className="flex items-center gap-1 text-sm font-medium text-primary hover:underline">
          Browse all destinations <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {trending.map((destination) => (
          <Link key={destination.slug} href={`/destinations/${destination.slug}`}>
            <Card className="group overflow-hidden transition-shadow hover:shadow-lg">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={destination.heroImage}
                  alt={`${destination.city}, ${destination.country}`}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <CardContent className="p-3">
                <p className="font-semibold leading-tight">{destination.city}</p>
                <p className="text-xs text-muted-foreground">{destination.country}</p>
                {destination.avgHotelPrice && (
                  <p className="mt-1 text-xs text-muted-foreground">
                    Hotels from <span className="font-medium text-foreground">{formatPrice(destination.avgHotelPrice)}</span>
                  </p>
                )}
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
