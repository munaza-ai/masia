"use client";

import * as React from "react";
import { Loader2, ExternalLink } from "lucide-react";

import { Button, type ButtonProps } from "@/components/ui/button";
import { getClientSessionId } from "@/lib/client-session";
import type { ProviderId, SearchCategory } from "@/types";

export interface BookButtonProps extends Omit<ButtonProps, "onClick"> {
  provider: ProviderId;
  category: SearchCategory;
  destinationSlug?: string;
  dealId?: string;
  hotelId?: number;
  price?: number;
  currency?: string;
  origin?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  label?: string;
}

export function BookButton({
  provider,
  category,
  destinationSlug,
  dealId,
  hotelId,
  price,
  currency = "EUR",
  origin,
  checkIn,
  checkOut,
  guests,
  label = "Book Now",
  ...buttonProps
}: BookButtonProps) {
  const [loading, setLoading] = React.useState(false);

  async function handleClick() {
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          provider,
          category,
          destinationSlug,
          dealId,
          hotelId,
          price,
          currency,
          origin,
          checkIn,
          checkOut,
          guests,
          sessionId: getClientSessionId(),
        }),
      });

      if (!res.ok) throw new Error("Failed to start checkout");
      const { url, feeCollected } = (await res.json()) as { url: string; feeCollected: boolean };

      if (feeCollected) {
        // Full-page redirect to Stripe Checkout to collect the masia booking fee.
        window.location.href = url;
      } else {
        // Stripe isn't connected yet - go straight to the provider, fee not charged.
        window.open(url, "_blank", "noopener,noreferrer");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Button onClick={handleClick} disabled={loading} {...buttonProps}>
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ExternalLink className="h-4 w-4" />}
      {label}
    </Button>
  );
}
