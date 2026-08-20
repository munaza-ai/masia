import Link from "next/link";
import { Star } from "lucide-react";

import { prisma } from "@/lib/prisma";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ReviewModerationActions } from "@/components/admin/ReviewModerationActions";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminReviewsPage() {
  const [pending, approved] = await Promise.all([
    prisma.review.findMany({ where: { approved: false }, orderBy: { createdAt: "desc" } }),
    prisma.review.findMany({ where: { approved: true }, orderBy: { approvedAt: "desc" }, take: 20 }),
  ]);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Reviews</h1>
          <p className="text-muted-foreground">
            Approve real customer reviews before they appear on the site. Nothing is shown publicly until approved
            here.
          </p>
        </div>
        <Link href="/admin" className="text-sm text-primary hover:underline">
          ← Back to dashboard
        </Link>
      </div>

      <div>
        <h2 className="mb-3 text-lg font-semibold">Pending ({pending.length})</h2>
        {pending.length === 0 ? (
          <p className="text-sm text-muted-foreground">No reviews waiting for approval.</p>
        ) : (
          <div className="space-y-3">
            {pending.map((review) => (
              <Card key={review.id}>
                <CardContent className="flex flex-col gap-2 p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{review.name}</span>
                      {review.destinationSlug && (
                        <Badge variant="outline" className="font-normal">
                          {review.destinationSlug}
                        </Badge>
                      )}
                      <span className="flex items-center text-accent">
                        {Array.from({ length: review.rating }).map((_, i) => (
                          <Star key={i} className="h-3.5 w-3.5 fill-accent" />
                        ))}
                      </span>
                    </div>
                    <span className="text-xs text-muted-foreground">{formatDate(review.createdAt.toISOString())}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{review.comment}</p>
                  <ReviewModerationActions reviewId={review.id} />
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      <div>
        <h2 className="mb-3 text-lg font-semibold">Recently approved</h2>
        {approved.length === 0 ? (
          <p className="text-sm text-muted-foreground">No approved reviews yet.</p>
        ) : (
          <div className="space-y-3">
            {approved.map((review) => (
              <Card key={review.id}>
                <CardContent className="flex flex-col gap-2 p-4">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{review.name}</span>
                    <span className="flex items-center text-accent">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-accent" />
                      ))}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{review.comment}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
