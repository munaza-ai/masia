import { NextResponse } from "next/server";
import type Stripe from "stripe";

import { prisma } from "@/lib/prisma";
import { isStripeConfigured, stripe } from "@/lib/stripe";

/**
 * Confirms the masia booking fee was actually paid. Point a Stripe webhook
 * (dashboard.stripe.com/webhooks) at this URL listening for
 * checkout.session.completed - this is what marks a click's fee as collected,
 * not the client-side success redirect (which a user could otherwise fake).
 */
export async function POST(request: Request) {
  if (!isStripeConfigured() || !stripe) {
    return NextResponse.json({ error: "Stripe not configured" }, { status: 503 });
  }

  const signature = request.headers.get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!signature || !webhookSecret) {
    return NextResponse.json({ error: "Missing signature or webhook secret" }, { status: 400 });
  }

  const rawBody = await request.text();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch (err) {
    console.error("[stripe webhook] signature verification failed", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const checkoutSession = event.data.object as Stripe.Checkout.Session;
    const clickId = checkoutSession.metadata?.clickId;

    if (clickId) {
      await prisma.click.updateMany({
        where: { id: clickId, stripeSessionId: checkoutSession.id },
        data: { feePaid: true, feePaidAt: new Date() },
      });
    }
  }

  return NextResponse.json({ received: true });
}
