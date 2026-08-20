import Link from "next/link";
import { MousePointerClick, TrendingUp, Wallet, CreditCard, Clock, Star } from "lucide-react";

import { getAdminStats } from "@/lib/admin-stats";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";

export const dynamic = "force-dynamic";

const PROVIDER_LABELS: Record<string, string> = {
  booking: "Booking.com",
  travelpayouts: "Travelpayouts",
  skyscanner: "Skyscanner",
  rentalcars: "Rentalcars.com",
  viator: "Viator",
};

export default async function AdminDashboardPage() {
  const stats = await getAdminStats(30);
  const maxDayClicks = Math.max(1, ...stats.byDay.map((d) => d.clicks));
  const pendingReviews = await prisma.review.count({ where: { approved: false } });

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Click analytics</h1>
          <p className="text-muted-foreground">Affiliate click performance over the last 30 days.</p>
        </div>
        <Button asChild variant="outline" className="gap-2">
          <Link href="/admin/reviews">
            <Star className="h-4 w-4" />
            Reviews
            {pendingReviews > 0 && (
              <Badge variant="accent" className="ml-1">
                {pendingReviews} pending
              </Badge>
            )}
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <StatCard icon={MousePointerClick} label="Total clicks" value={stats.totalClicks.toLocaleString()} />
        <StatCard
          icon={TrendingUp}
          label="Est. affiliate commission"
          value={formatPrice(stats.totalEstimatedCommission)}
          hint="Modeled from illustrative per-provider commission rates"
        />
        <StatCard
          icon={Wallet}
          label="Avg. commission / click"
          value={formatPrice(stats.totalClicks > 0 ? stats.totalEstimatedCommission / stats.totalClicks : 0)}
        />
        <StatCard
          icon={CreditCard}
          label="Fee revenue collected"
          value={formatPrice(stats.totalProcessingFeeRevenue)}
          hint={`${stats.feesCollectedCount} paid via Stripe · €10/person surcharge`}
        />
        <StatCard
          icon={Clock}
          label="Fee not yet collected"
          value={formatPrice(stats.totalPendingFeeRevenue)}
          hint="Connect Stripe (see .env) to start charging this automatically"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Clicks by provider</CardTitle>
            <CardDescription>Click-through share and estimated commission per provider.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {stats.byProvider.length === 0 && (
              <p className="text-sm text-muted-foreground">No clicks recorded yet.</p>
            )}
            {stats.byProvider.map((p) => (
              <div key={p.provider} className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{PROVIDER_LABELS[p.provider] ?? p.provider}</span>
                  <span className="text-muted-foreground">
                    {p.clicks} clicks · {p.share.toFixed(1)}% · {formatPrice(p.estimatedCommission)}
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${p.share}%` }} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Clicks by category</CardTitle>
            <CardDescription>Which verticals drive the most outbound clicks.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {stats.byCategory.length === 0 && (
              <p className="text-sm text-muted-foreground">No clicks recorded yet.</p>
            )}
            {stats.byCategory.map((c) => (
              <div key={c.category} className="flex items-center justify-between text-sm">
                <Badge variant="outline" className="capitalize">
                  {c.category}
                </Badge>
                <span className="font-medium">{c.clicks} clicks</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Clicks by day</CardTitle>
          <CardDescription>Daily click volume and estimated commission, last 30 days.</CardDescription>
        </CardHeader>
        <CardContent>
          {stats.byDay.length === 0 ? (
            <p className="text-sm text-muted-foreground">No clicks recorded yet.</p>
          ) : (
            <div className="flex h-40 items-end gap-1">
              {stats.byDay.map((d) => (
                <div key={d.date} className="group relative flex-1">
                  <div
                    className="w-full rounded-t bg-primary/80 transition-colors group-hover:bg-primary"
                    style={{ height: `${(d.clicks / maxDayClicks) * 100}%`, minHeight: 2 }}
                    title={`${d.date}: ${d.clicks} clicks, ${formatPrice(d.estimatedCommission)}`}
                  />
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  hint,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Icon className="h-4 w-4" />
          <span className="text-xs font-medium uppercase tracking-wide">{label}</span>
        </div>
        <p className="mt-2 text-2xl font-bold">{value}</p>
        {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
      </CardContent>
    </Card>
  );
}
