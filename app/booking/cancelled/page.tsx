import type { Metadata } from "next";
import Link from "next/link";
import { XCircle } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Checkout cancelled",
  robots: { index: false },
};

export default function BookingCancelledPage() {
  return (
    <div className="container flex min-h-[70vh] max-w-lg items-center py-16">
      <Card className="w-full">
        <CardContent className="flex flex-col items-center gap-4 p-8 text-center">
          <XCircle className="h-12 w-12 text-muted-foreground" />
          <div>
            <h1 className="text-xl font-bold">Checkout cancelled</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              No payment was taken. You can go back and try again whenever you&apos;re ready.
            </p>
          </div>
          <Button asChild variant="outline">
            <Link href="/">Back to masia</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
