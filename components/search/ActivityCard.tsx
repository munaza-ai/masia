import Image from "next/image";
import { Star, Clock, CheckCircle2 } from "lucide-react";

import type { ActivityResult } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookButton } from "@/components/search/BookButton";
import { BookingPrice } from "@/components/search/BookingPrice";

export function ActivityCard({
  activity,
  destinationSlug,
  guests = 1,
}: {
  activity: ActivityResult;
  destinationSlug: string;
  guests?: number;
}) {
  const bestOffer = activity.providers[0];

  return (
    <Card className="overflow-hidden">
      <div className="relative aspect-[4/3] w-full">
        <Image src={activity.photo} alt={activity.title} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
        {activity.freeCancellation && (
          <Badge variant="success" className="absolute left-2 top-2 gap-1">
            <CheckCircle2 className="h-3 w-3" /> Free cancellation
          </Badge>
        )}
      </div>
      <CardContent className="flex flex-col gap-2 p-4">
        <Badge variant="outline" className="w-fit font-normal">
          {activity.category}
        </Badge>
        <h3 className="font-semibold leading-tight">{activity.title}</h3>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Star className="h-3.5 w-3.5 fill-accent text-accent" /> {activity.rating} ({activity.reviewCount})
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> {activity.durationHours}h
          </span>
        </div>
        <div className="mt-2 flex items-end justify-between gap-3">
          <div>
            <BookingPrice price={bestOffer.price} currency={bestOffer.currency} guests={guests} size="sm" />
            <p className="text-xs text-muted-foreground">per person</p>
          </div>
          <BookButton
            provider={bestOffer.provider}
            category="activities"
            destinationSlug={destinationSlug}
            price={bestOffer.price}
            currency={bestOffer.currency}
            guests={guests}
            label="Book"
            size="sm"
          />
        </div>
      </CardContent>
    </Card>
  );
}
