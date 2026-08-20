import { NextResponse } from "next/server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, getClientIp } from "@/lib/ratelimit";
import { trackClickSchema } from "@/lib/validations";
import { recordClick } from "@/lib/click-tracking";
import { isStripeConfigured, stripe } from "@/lib/stripe";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

/**
 * Starts a booking: logs the click, then either sends the user to Stripe
 * Checkout to actually collect the masia processing fee (when STRIPE_SECRET_KEY
 * is configured) or falls back to a direct provider redirect with the fee
 * merely recorded, not charged, so the site keeps working with zero config.
 */
export async function POST(request: Request) {
  const ip = getClientIp(request);
  const { success: withinLimit } = await checkRateLimit(`checkout:${ip}`);
  if (!withinLimit) {
    return NextResponse.json({ error: "Too many requests. Please slow down." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = trackClickSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input", details: parsed.error.flatten() }, { status: 400 });
  }

  const input = parsed.data;
  const session = await auth();
  const click = await recordClick(input, {
    userId: session?.user?.id,
    ip,
    userAgent: request.headers.get("user-agent") ?? undefined,
    referrer: request.headers.get("referer") ?? undefined,
  });

  if (!isStripeConfigured() || !stripe) {
    // No Stripe account connected yet - go straight to the provider, fee not collected.
    return NextResponse.json({ url: click.targetUrl, feeCollected: false });
  }

  const currency = click.currency.toLowerCase();

  const checkoutSession = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        price_data: {
          currency,
          product_data: {
            name: `masia booking fee (${click.guests} traveler${click.guests > 1 ? "s" : ""})`,
            description: `Secure booking fee for your ${input.category.slice(0, -1)} reservation via ${input.provider}`,
          },
          unit_amount: click.processingFeeCents,
        },
        quantity: 1,
      },
    ],
    success_url: `${SITE_URL}/booking/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${SITE_URL}/booking/cancelled`,
    metadata: { clickId: click.id },
    customer_email: session?.user?.email ?? undefined,
  });

  await prisma.click.update({
    where: { id: click.id },
    data: { stripeSessionId: checkoutSession.id },
  });

  if (!checkoutSession.url) {
    return NextResponse.json({ error: "Could not start checkout" }, { status: 502 });
  }

  return NextResponse.json({ url: checkoutSession.url, feeCollected: true });
}
