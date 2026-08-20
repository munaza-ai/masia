import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Plane } from "lucide-react";

import { destinations, getDestinationBySlug } from "@/lib/mock-data/destinations";
import { generateHotelResults } from "@/lib/mock-data/hotels";
import { deals } from "@/lib/mock-data/deals";
import { SearchWidget } from "@/components/search/SearchWidget";
import { HotelCard } from "@/components/search/HotelCard";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const destination = getDestinationBySlug(params.slug);
  if (!destination) return { title: "Destination not found" };

  const title = `Cheap hotels in ${destination.city} | Neighborhood price guide`;
  return {
    title,
    description: destination.summary,
    openGraph: {
      title,
      description: destination.summary,
      images: [destination.heroImage],
    },
    alternates: {
      canonical: `/destinations/${destination.slug}`,
    },
  };
}

export default function DestinationPage({ params }: PageProps) {
  const destination = getDestinationBySlug(params.slug);
  if (!destination) notFound();

  const hotels = generateHotelResults(destination.slug, 4);
  const destinationDeals = deals.filter((d) => d.destinationSlug === destination.slug);
  const paragraphs = destination.content.split("\n\n");

  const placeJsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: destination.city,
    description: destination.summary,
    address: {
      "@type": "PostalAddress",
      addressCountry: destination.country,
    },
  };

  return (
    <div>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(placeJsonLd) }}
      />

      <section className="relative flex min-h-[340px] items-end overflow-hidden">
        <Image
          src={destination.heroImage}
          alt={`${destination.city}, ${destination.country}`}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="container relative pb-8 text-white">
          <p className="flex items-center gap-1 text-sm text-white/80">
            <MapPin className="h-4 w-4" /> {destination.country} · {destination.continent}
          </p>
          <h1 className="text-3xl font-bold sm:text-4xl">Cheap hotels in {destination.city}</h1>
          <p className="mt-2 max-w-2xl text-white/90">{destination.summary}</p>
        </div>
      </section>

      <section className="container -mt-8 mb-12">
        <SearchWidget defaultCategory="hotels" />
      </section>

      <section className="container grid gap-10 pb-16 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-10">
          <div>
            <h2 className="mb-3 text-xl font-bold">
              Where to stay in {destination.city} on a budget
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
              {paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          {destination.neighborhoods && destination.neighborhoods.length > 0 && (
            <div>
              <h2 className="mb-4 text-xl font-bold">Neighborhood price guide</h2>
              <div className="space-y-4">
                {destination.neighborhoods.map((n) => (
                  <Card key={n.name}>
                    <CardContent className="p-5">
                      <h3 className="font-semibold">{n.name}</h3>
                      <p className="mt-1.5 text-sm text-muted-foreground">{n.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          <div>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold">Sample hotel prices in {destination.city}</h2>
              <Button asChild variant="outline" size="sm">
                <Link href={`/search/hotels?destination=${destination.slug}`}>See all hotels</Link>
              </Button>
            </div>
            <div className="space-y-4">
              {hotels.map((hotel) => (
                <HotelCard key={hotel.hotelId} hotel={hotel} destinationSlug={destination.slug} />
              ))}
            </div>
          </div>
        </div>

        <aside className="space-y-6">
          {destination.airportCode && (
            <Card>
              <CardContent className="flex items-center gap-3 p-4">
                <Plane className="h-5 w-5 text-primary" />
                <div className="text-sm">
                  <p className="font-medium">Nearest airport</p>
                  <p className="text-muted-foreground">{destination.airportCode}</p>
                </div>
              </CardContent>
            </Card>
          )}

          {destinationDeals.length > 0 && (
            <Card>
              <CardContent className="space-y-3 p-4">
                <h3 className="font-semibold">Current deals in {destination.city}</h3>
                {destinationDeals.map((deal) => (
                  <Link key={deal.id} href={`/deals/${deal.id}`} className="block rounded-lg border border-border p-3 hover:bg-muted/50">
                    <p className="text-sm font-medium">{deal.title}</p>
                    <div className="mt-1 flex items-center justify-between">
                      <span className="text-sm font-bold text-primary">{formatPrice(deal.basePrice, deal.currency)}</span>
                      {deal.discountPercent && <Badge variant="accent">-{deal.discountPercent}%</Badge>}
                    </div>
                  </Link>
                ))}
              </CardContent>
            </Card>
          )}

          <Card>
            <CardContent className="space-y-3 p-4">
              <h3 className="font-semibold">Explore more in {destination.city}</h3>
              <div className="flex flex-col gap-2 text-sm">
                <Link href={`/search/flights?destination=${destination.slug}`} className="text-primary hover:underline">
                  Flights to {destination.city}
                </Link>
                <Link href={`/search/cars?destination=${destination.slug}`} className="text-primary hover:underline">
                  Car rentals in {destination.city}
                </Link>
                <Link href={`/search/activities?destination=${destination.slug}`} className="text-primary hover:underline">
                  Things to do in {destination.city}
                </Link>
              </div>
            </CardContent>
          </Card>
        </aside>
      </section>
    </div>
  );
}
