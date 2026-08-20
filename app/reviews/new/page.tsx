import type { Metadata } from "next";

import { ReviewForm } from "@/components/ReviewForm";

export const metadata: Metadata = {
  title: "Leave a review",
  description: "Share your experience booking travel through masia.",
};

export default function NewReviewPage() {
  return (
    <div className="container max-w-lg py-12">
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-bold">Leave a review</h1>
        <p className="mt-1 text-muted-foreground">
          Booked a trip through masia? Let other travelers know how it went.
        </p>
      </div>
      <ReviewForm />
    </div>
  );
}
