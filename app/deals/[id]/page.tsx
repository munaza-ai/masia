import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MapPin, ShieldCheck, Tag } from "lucide-react";

import { deals, getDealById } from "@/lib/mock-data/deals";
import { getDestinationBySlug } from "@/lib/mock-data/destinations";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { BookButton } from "@/components/search/BookButton";
import { calculateProcessingFee } from "@/lib/affiliates";
import { formatPrice } from "@/lib/utils";

interface PageProps {
  params: { id: string };
}

export function generateStaticParams() {
  return deals.map((deal) => ({ id: deal.id }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const deal = getDealById(params.id);
  if (!deal) return { title: "Deal not found" };

  return {
    title: deal.title,
    description: deal.description,
    openGraph: {
      title: deal.title,
      description: deal.description,
      images: [deal.image],
    },
  };
}

export default function DealDetailPage({ params }: PageProps) {
  const deal = getDealById(params.id);
  if (!deal) notFound();

  const destination = getDestinationBySlug(deal.destinationSlug);
  const originalPrice = deal.discountPercent
    ? Math.round(deal.basePrice / (1 - deal.discountPercent / 100))
    : deal.basePrice;
  const bookingFee = calculateProcessingFee(1);
  const totalWithFee = deal.basePrice + bookingFee;

  const offerJsonLd = {
    "@context": "https://schema.org",
    "@type": "Offer",
    name: deal.title,
    description: deal.description,
    priceCurrency: deal.currency,
    price: deal.basePrice,
    availability: "https://schema.org/InStock",
    url: `https://masia.travel/deals/${deal.id}`,
    seller: {
      "@type": "Organization",
      name: deal.providerLabel,
    },
  };

  return (
    <div className="container max-w-4xl py-10">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(offerJsonLd) }}
      />

      <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
        <Badge variant="outline" className="capitalize">
          {deal.category}
        </Badge>
        <span className="flex items-center gap-1">
          <MapPin className="h-3.5 w-3.5" /> {deal.destinationCity}
          {destination && `, ${destination.country}`}
        </span>
      </div>

      <div className="relative mb-6 aspect-[16/9] w-full overflow-hidden rounded-2xl">
        <Image src={deal.image} alt={deal.title} fill sizes="(max-width: 768px) 100vw, 768px" className="object-cover" priority />
        {deal.discountPercent && (
          <Badge variant="accent" className="absolute left-4 top-4 gap-1 text-sm">
            <Tag className="h-3.5 w-3.5" /> Save {deal.discountPercent}%
          </Badge>
        )}
      </div>

      <div className="grid gap-8 md:grid-cols-[2fr_1fr]">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">{deal.title}</h1>
          <p className="mt-3 text-muted-foreground">{deal.description}</p>

          <Separator className="my-6" />

          <h2 className="mb-3 text-lg font-semibold">About this deal</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            This {deal.category.slice(0, -1)} deal for {deal.destinationCity} is offered by {deal.providerLabel}.
            Availability, exact pricing and cancellation terms are confirmed on {deal.providerLabel}&apos;s site at
            checkout. masia compares this offer against other providers so you can be confident you&apos;re getting
            a competitive price before you book.
          </p>
        </div>

        <Card className="h-fit">
          <CardContent className="space-y-4 p-5">
            <h3 className="font-semibold">Price breakdown</h3>
            <div className="space-y-2 text-sm">
              {deal.discountPercent && (
                <div className="flex justify-between text-muted-foreground">
                  <span>Original price</span>
                  <span className="line-through">{formatPrice(originalPrice, deal.currency)}</span>
                </div>
              )}
              <div className="flex justify-between font-medium">
                <span>{deal.providerLabel} price</span>
                <span>{formatPrice(deal.basePrice, deal.currency)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>masia booking fee (per person)</span>
                <span>{formatPrice(bookingFee, deal.currency, 2)}</span>
              </div>
              <p className="text-xs text-muted-foreground">
                masia adds a small booking fee to cover secure payment processing. Any further taxes or fees are set
                by {deal.providerLabel} and confirmed at checkout on their site.
              </p>
            </div>

            <Separator />

            <div className="flex items-baseline justify-between">
              <span className="text-sm text-muted-foreground">Total from</span>
              <span className="text-2xl font-bold text-primary">{formatPrice(totalWithFee, deal.currency, 2)}</span>
            </div>

            <BookButton
              provider={deal.provider}
              category={deal.category}
              destinationSlug={deal.destinationSlug}
              dealId={deal.id}
              price={deal.basePrice}
              currency={deal.currency}
              label={`Book on ${deal.providerLabel}`}
              className="w-full"
              size="lg"
            />

            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <ShieldCheck className="h-3.5 w-3.5" /> Opens {deal.providerLabel} in a new tab to complete your booking.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
