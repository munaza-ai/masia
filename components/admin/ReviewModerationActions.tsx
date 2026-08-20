"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Check, X } from "lucide-react";

import { Button } from "@/components/ui/button";

export function ReviewModerationActions({ reviewId }: { reviewId: string }) {
  const router = useRouter();
  const [loading, setLoading] = React.useState<"approve" | "reject" | null>(null);

  async function handleApprove() {
    setLoading("approve");
    try {
      await fetch(`/api/admin/reviews/${reviewId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ approved: true }),
      });
      router.refresh();
    } finally {
      setLoading(null);
    }
  }

  async function handleReject() {
    setLoading("reject");
    try {
      await fetch(`/api/admin/reviews/${reviewId}`, { method: "DELETE" });
      router.refresh();
    } finally {
      setLoading(null);
    }
  }

  return (
    <div className="flex gap-2 pt-1">
      <Button size="sm" onClick={handleApprove} disabled={loading !== null} className="gap-1">
        <Check className="h-3.5 w-3.5" />
        Approve
      </Button>
      <Button size="sm" variant="outline" onClick={handleReject} disabled={loading !== null} className="gap-1">
        <X className="h-3.5 w-3.5" />
        Reject
      </Button>
    </div>
  );
}
