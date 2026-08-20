import { Bus as BusIcon, ArrowRight } from "lucide-react";

import type { BusResult } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { BookButton } from "@/components/search/BookButton";
import { BookingPrice } from "@/components/search/BookingPrice";
import { formatDuration, formatTime } from "@/lib/utils";

export function BusCard({
  bus,
  destinationSlug,
  guests = 1,
}: {
  bus: BusResult;
  destinationSlug: string;
  guests?: number;
}) {
  const bestOffer = bus.providers[0];

  return (
    <Card>
      <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 items-center gap-4">
          <div className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-primary/10 text-primary">
            <BusIcon className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">{bus.operator}</p>
            <div className="mt-1 flex items-center gap-2 text-lg font-semibold">
              <span>{formatTime(bus.departureAt)}</span>
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
              <span>{formatTime(bus.arrivalAt)}</span>
            </div>
            <p className="text-xs text-muted-foreground">
              {bus.origin} → {bus.destination} · {formatDuration(bus.durationMinutes)}
            </p>
          </div>
        </div>
        <div className="flex flex-none items-center justify-between gap-4 sm:flex-col sm:items-end">
          <BookingPrice price={bestOffer.price} currency={bestOffer.currency} guests={guests} className="text-right" />
          <BookButton
            provider={bestOffer.provider}
            category="bus"
            destinationSlug={destinationSlug}
            price={bestOffer.price}
            currency={bestOffer.currency}
            origin={bus.origin}
            guests={guests}
            label="Select"
            size="sm"
          />
        </div>
      </CardContent>
    </Card>
  );
}
