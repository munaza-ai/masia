import Image from "next/image";
import { Users, Briefcase, Settings2 } from "lucide-react";

import type { CarResult } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookButton } from "@/components/search/BookButton";
import { BookingPrice } from "@/components/search/BookingPrice";

export function CarCard({
  car,
  destinationSlug,
  guests = 1,
}: {
  car: CarResult;
  destinationSlug: string;
  guests?: number;
}) {
  const bestOffer = car.providers[0];

  return (
    <Card className="overflow-hidden">
      <div className="flex flex-col sm:flex-row">
        <div className="relative aspect-[4/3] w-full flex-none sm:aspect-square sm:w-48">
          <Image src={car.photo} alt={car.carModel} fill sizes="192px" className="object-contain p-4" />
        </div>
        <CardContent className="flex min-w-0 flex-1 flex-col gap-3 p-4">
          <div className="min-w-0">
            <Badge variant="outline" className="mb-1 font-normal">
              {car.category}
            </Badge>
            <h3 className="font-semibold">{car.carModel}</h3>
            <p className="text-xs text-muted-foreground">{car.vendor} · {car.pickupLocation}</p>
          </div>
          <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Users className="h-3.5 w-3.5" /> {car.seats} seats
            </span>
            <span className="flex items-center gap-1">
              <Briefcase className="h-3.5 w-3.5" /> {car.bags} bags
            </span>
            <span className="flex items-center gap-1 capitalize">
              <Settings2 className="h-3.5 w-3.5" /> {car.transmission}
            </span>
          </div>
          <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-2">
            <div>
              <BookingPrice price={bestOffer.price} currency={bestOffer.currency} guests={guests} />
              <p className="text-xs text-muted-foreground">total · via {bestOffer.providerLabel}</p>
            </div>
            <BookButton
              provider={bestOffer.provider}
              category="cars"
              destinationSlug={destinationSlug}
              price={bestOffer.price}
              currency={bestOffer.currency}
              guests={guests}
              label={`Book on ${bestOffer.providerLabel}`}
              size="sm"
            />
          </div>
        </CardContent>
      </div>
    </Card>
  );
}
