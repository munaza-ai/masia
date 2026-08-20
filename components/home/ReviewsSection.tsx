import Link from "next/link";
import { Star } from "lucide-react";

import { prisma } from "@/lib/prisma";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";

export async function ReviewsSection() {
  // Keeps the homepage rendering even if the database is briefly unreachable -
  // this section just quietly stays hidden rather than breaking the page.
  const reviews = await prisma.review
    .findMany({
      where: { approved: true },
      orderBy: { approvedAt: "desc" },
      take: 6,
      select: { id: true, name: true, rating: true, comment: true, createdAt: true },
    })
    .catch(() => []);

  // Nothing fabricated - this section only appears once real customers have left approved reviews.
  if (reviews.length === 0) return null;

  const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

  return (
    <section className="container py-16">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">What travelers say</h2>
          <p className="mt-1 flex items-center gap-1.5 text-muted-foreground">
            <span className="flex items-center text-accent">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={i < Math.round(avgRating) ? "h-4 w-4 fill-accent" : "h-4 w-4"} />
              ))}
            </span>
            {avgRating.toFixed(1)} average from {reviews.length} review{reviews.length > 1 ? "s" : ""}
          </p>
        </div>
        <Button asChild variant="outline" size="sm">
          <Link href="/reviews/new">Leave a review</Link>
        </Button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review) => (
          <Card key={review.id}>
            <CardContent className="flex flex-col gap-2 p-5">
              <span className="flex items-center text-accent">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-accent" />
                ))}
              </span>
              <p className="text-sm text-muted-foreground">&ldquo;{review.comment}&rdquo;</p>
              <p className="mt-auto text-xs font-medium">
                {review.name} · {formatDate(review.createdAt.toISOString())}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
