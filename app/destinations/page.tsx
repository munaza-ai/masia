import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";

import { destinations } from "@/lib/mock-data/destinations";
import { Card, CardContent } from "@/components/ui/card";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "All destinations",
  description:
    "Browse cheap hotel and flight guides for destinations across Europe, Asia, the Americas, Africa and Oceania.",
};

const CONTINENT_ORDER = ["Europe", "Asia", "North America", "South America", "Africa", "Oceania"];

export default function DestinationsIndexPage() {
  const byContinent = CONTINENT_ORDER.map((continent) => ({
    continent,
    items: destinations
      .filter((d) => d.continent === continent)
      .sort((a, b) => a.city.localeCompare(b.city)),
  })).filter((group) => group.items.length > 0);

  return (
    <div className="container py-10">
      <div className="mb-10 max-w-2xl">
        <h1 className="text-3xl font-bold">All destinations</h1>
        <p className="mt-2 text-muted-foreground">
          Neighborhood-level hotel price guides for {destinations.length} cities across every continent. Pick a
          destination to compare prices and find the best-value area to stay.
        </p>
      </div>

      <div className="space-y-12">
        {byContinent.map((group) => (
          <section key={group.continent}>
            <h2 className="mb-4 text-xl font-bold">{group.continent}</h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {group.items.map((destination) => (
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
                      <p className="flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="h-3 w-3" /> {destination.country}
                      </p>
                      {destination.avgHotelPrice && (
                        <p className="mt-1 text-xs text-muted-foreground">
                          Hotels from{" "}
                          <span className="font-medium text-foreground">{formatPrice(destination.avgHotelPrice)}</span>
                        </p>
                      )}
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
