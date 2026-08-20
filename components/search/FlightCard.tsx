import { Plane, ArrowRight } from "lucide-react";

import type { FlightResult } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookButton } from "@/components/search/BookButton";
import { BookingPrice } from "@/components/search/BookingPrice";
import { formatDuration, formatTime, addMinutesIso } from "@/lib/utils";

export function FlightCard({
  flight,
  destinationSlug,
  guests = 1,
}: {
  flight: FlightResult;
  destinationSlug: string;
  guests?: number;
}) {
  const bestOffer = flight.providers[0];
  const arrivalAt = addMinutesIso(flight.departureAt, flight.durationMinutes);

  return (
    <Card>
      <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 items-center gap-4">
          <div className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-primary/10 text-primary">
            <Plane className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-muted-foreground">{flight.airlineName} · {flight.flightNumber}</p>
            <div className="mt-1 flex items-center gap-2 text-lg font-semibold">
              <span>{formatTime(flight.departureAt)}</span>
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
              <span>{formatTime(arrivalAt)}</span>
            </div>
            <p className="text-xs text-muted-foreground">
              {flight.origin} → {flight.destination} · {formatDuration(flight.durationMinutes)} ·{" "}
              {flight.transfers === 0 ? "Direct" : `${flight.transfers} stop${flight.transfers > 1 ? "s" : ""}`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="secondary">{flight.providers.length} providers</Badge>
        </div>

        <div className="flex flex-none items-center justify-between gap-4 sm:flex-col sm:items-end">
          <div className="text-right">
            <BookingPrice price={bestOffer.price} currency={bestOffer.currency} guests={guests} />
            <p className="text-xs text-muted-foreground">via {bestOffer.providerLabel}</p>
          </div>
          <BookButton
            provider={bestOffer.provider}
            category="flights"
            destinationSlug={destinationSlug}
            price={bestOffer.price}
            currency={bestOffer.currency}
            origin={flight.origin}
            guests={guests}
            label="Select"
            size="sm"
          />
        </div>
      </CardContent>
    </Card>
  );
}
