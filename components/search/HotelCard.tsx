import Image from "next/image";
import { Star, MapPin } from "lucide-react";

import type { HotelResult } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookButton } from "@/components/search/BookButton";
import { BookingPrice } from "@/components/search/BookingPrice";

export function HotelCard({
  hotel,
  destinationSlug,
  checkIn,
  checkOut,
  guests,
}: {
  hotel: HotelResult;
  destinationSlug: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
}) {
  const bestOffer = hotel.providers[0];

  return (
    <Card className="overflow-hidden">
      <div className="flex flex-col sm:flex-row">
        <div className="relative aspect-[4/3] w-full flex-none sm:aspect-square sm:w-56">
          <Image src={hotel.photo} alt={hotel.hotelName} fill sizes="224px" className="object-cover" />
          {hotel.priceDropPercent && (
            <Badge variant="accent" className="absolute left-2 top-2">
              Price drop -{hotel.priceDropPercent}%
            </Badge>
          )}
        </div>

        <CardContent className="flex flex-1 flex-col gap-3 p-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="font-semibold leading-tight">{hotel.hotelName}</h3>
              <p className="flex items-center gap-1 text-xs text-muted-foreground">
                <MapPin className="h-3 w-3" /> {hotel.address}, {hotel.city}
              </p>
              <div className="mt-1 flex items-center gap-1">
                {Array.from({ length: hotel.stars }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-accent text-accent" />
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-muted px-2.5 py-1.5">
              <span className="text-sm font-bold">{hotel.rating.toFixed(1)}</span>
              <span className="text-xs text-muted-foreground">({hotel.reviewCount.toLocaleString()})</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {hotel.amenities.slice(0, 3).map((amenity) => (
              <Badge key={amenity} variant="outline" className="font-normal">
                {amenity}
              </Badge>
            ))}
          </div>

          <Badge variant="secondary" className="w-fit">
            Compare prices across {hotel.providers.length} providers
          </Badge>

          <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-2">
            <div>
              <p className="text-xs text-muted-foreground">from</p>
              <BookingPrice price={bestOffer.price} currency={bestOffer.currency} guests={guests} />
              <p className="text-xs text-muted-foreground">per night · via {bestOffer.providerLabel}</p>
            </div>
            <BookButton
              provider={bestOffer.provider}
              category="hotels"
              destinationSlug={destinationSlug}
              hotelId={hotel.hotelId}
              price={bestOffer.price}
              currency={bestOffer.currency}
              checkIn={checkIn}
              checkOut={checkOut}
              guests={guests}
              label={`Book on ${bestOffer.providerLabel}`}
            />
          </div>
        </CardContent>
      </div>
    </Card>
  );
}
