import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ExternalLink } from "lucide-react";

import { prisma } from "@/lib/prisma";
import { stripe, isStripeConfigured } from "@/lib/stripe";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Booking fee confirmed",
  robots: { index: false },
};

export const dynamic = "force-dynamic";

export default async function BookingSuccessPage({
  searchParams,
}: {
  searchParams: { session_id?: string };
}) {
  const sessionId = searchParams.session_id;
  const click = sessionId ? await prisma.click.findUnique({ where: { stripeSessionId: sessionId } }) : null;

  let paid = click?.feePaid ?? false;
  if (!paid && click && isStripeConfigured() && stripe) {
    // Webhook delivery can lag a few seconds behind the redirect - confirm directly with Stripe for instant feedback.
    const checkoutSession = await stripe.checkout.sessions.retrieve(sessionId!);
    paid = checkoutSession.payment_status === "paid";
  }

  return (
    <div className="container flex min-h-[70vh] max-w-lg items-center py-16">
      <Card className="w-full">
        <CardContent className="flex flex-col items-center gap-4 p-8 text-center">
          {click && paid ? (
            <>
              <CheckCircle2 className="h-12 w-12 text-success" />
              <div>
                <h1 className="text-xl font-bold">Booking fee confirmed</h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  {formatPrice(click.processingFeeCents / 100, click.currency, 2)} received. One last step —
                  complete your reservation on {click.provider}.
                </p>
              </div>
              <Button asChild size="lg" className="w-full gap-2">
                <a href={click.targetUrl} target="_blank" rel="noopener noreferrer">
                  Continue to {click.provider} <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            </>
          ) : (
            <>
              <h1 className="text-xl font-bold">We couldn&apos;t confirm this payment</h1>
              <p className="text-sm text-muted-foreground">
                If you completed checkout, this can take a few seconds to confirm. Otherwise, head back and try
                again.
              </p>
              <Button asChild variant="outline">
                <Link href="/">Back to masia</Link>
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
