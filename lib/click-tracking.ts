import type { Click } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { calculateProcessingFee, generateSubId, getAffiliateProvider } from "@/lib/affiliates";
import type { TrackClickInput } from "@/lib/validations";
import type { SearchCategory } from "@/types";

const CATEGORY_TO_CLICK_CATEGORY: Record<SearchCategory, "flight" | "hotel" | "car" | "bus" | "activity"> = {
  flights: "flight",
  hotels: "hotel",
  cars: "car",
  bus: "bus",
  activities: "activity",
};

export interface RecordClickContext {
  userId?: string;
  ip: string;
  userAgent?: string;
  referrer?: string;
}

/**
 * Builds the affiliate deep link and logs the click to Postgres. Shared by
 * /api/track-click (fee-free tracking) and /api/checkout (fee-gated booking).
 */
export async function recordClick(input: TrackClickInput, ctx: RecordClickContext): Promise<Click> {
  const provider = getAffiliateProvider(input.provider);
  const subId = generateSubId(input.sessionId);
  const deepLink = provider.buildDeepLink({
    category: input.category,
    destinationSlug: input.destinationSlug,
    origin: input.origin,
    checkIn: input.checkIn,
    checkOut: input.checkOut,
    guests: input.guests,
    hotelId: input.hotelId,
    dealId: input.dealId,
    subId,
  });

  const guests = input.guests ?? 1;

  return prisma.click.create({
    data: {
      provider: input.provider,
      category: CATEGORY_TO_CLICK_CATEGORY[input.category],
      destinationSlug: input.destinationSlug,
      dealId: input.dealId,
      subId,
      targetUrl: deepLink,
      price: input.price ? Math.round(input.price * 100) : undefined,
      currency: input.currency,
      processingFeeCents: Math.round(calculateProcessingFee(guests) * 100),
      guests,
      sessionId: input.sessionId,
      userId: ctx.userId,
      ip: ctx.ip,
      userAgent: ctx.userAgent,
      referrer: ctx.referrer,
    },
  });
}
