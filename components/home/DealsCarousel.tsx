import Image from "next/image";
import Link from "next/link";
import { Flame } from "lucide-react";

import { getCheapestDealsThisWeek } from "@/lib/mock-data/deals";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/utils";

export function DealsCarousel() {
  const deals = getCheapestDealsThisWeek(8);

  return (
    <section className="bg-muted/40 py-16">
      <div className="container">
        <div className="mb-8 flex items-center gap-2">
          <Flame className="h-6 w-6 text-accent" />
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Cheapest this week</h2>
        </div>
        <div className="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2">
          {deals.map((deal) => (
            <Link
              key={deal.id}
              href={`/deals/${deal.id}`}
              className="w-64 flex-none snap-start"
            >
              <Card className="overflow-hidden transition-shadow hover:shadow-lg">
                <div className="relative aspect-[3/2] w-full">
                  <Image src={deal.image} alt={deal.title} fill sizes="256px" className="object-cover" />
                  {deal.discountPercent && (
                    <Badge variant="accent" className="absolute left-2 top-2">
                      -{deal.discountPercent}%
                    </Badge>
                  )}
                </div>
                <div className="p-3">
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">{deal.category}</p>
                  <p className="truncate font-semibold">{deal.title}</p>
                  <p className="mt-1 text-sm">
                    From <span className="font-bold text-primary">{formatPrice(deal.basePrice, deal.currency)}</span>
                  </p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
