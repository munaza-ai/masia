import { prisma } from "@/lib/prisma";
import type { ProviderId } from "@/types";

// Illustrative commission rates per provider until real affiliate reporting is wired in.
export const COMMISSION_RATES: Record<ProviderId, number> = {
  booking: 0.04,
  travelpayouts: 0.03,
  skyscanner: 0.025,
  rentalcars: 0.05,
  viator: 0.08,
};

export interface ProviderStat {
  provider: string;
  clicks: number;
  share: number; // % of total clicks
  estimatedCommission: number; // EUR
}

export interface DailyStat {
  date: string; // YYYY-MM-DD
  clicks: number;
  estimatedCommission: number;
  processingFeeRevenue: number; // actually collected via Stripe (feePaid = true)
}

export interface AdminStats {
  totalClicks: number;
  totalEstimatedCommission: number;
  totalProcessingFeeRevenue: number; // actually collected via Stripe
  totalPendingFeeRevenue: number; // fee that would apply but wasn't charged (Stripe not connected, or checkout abandoned)
  feesCollectedCount: number;
  byProvider: ProviderStat[];
  byDay: DailyStat[];
  byCategory: { category: string; clicks: number }[];
}

export async function getAdminStats(daysBack = 30): Promise<AdminStats> {
  const since = new Date();
  since.setDate(since.getDate() - daysBack);

  const clicks = await prisma.click.findMany({
    where: { createdAt: { gte: since } },
    select: {
      provider: true,
      category: true,
      price: true,
      processingFeeCents: true,
      feePaid: true,
      createdAt: true,
    },
  });

  const totalClicks = clicks.length;

  const providerMap = new Map<string, { clicks: number; commission: number }>();
  const dayMap = new Map<string, { clicks: number; commission: number; fee: number }>();
  const categoryMap = new Map<string, number>();
  let totalPendingFeeRevenue = 0;
  let feesCollectedCount = 0;

  for (const click of clicks) {
    const rate = COMMISSION_RATES[click.provider as ProviderId] ?? 0.03;
    const priceEur = (click.price ?? 0) / 100;
    const commission = priceEur * rate;
    const feeEur = click.processingFeeCents / 100;
    const dayKey = click.createdAt.toISOString().slice(0, 10);

    const p = providerMap.get(click.provider) ?? { clicks: 0, commission: 0 };
    p.clicks += 1;
    p.commission += commission;
    providerMap.set(click.provider, p);

    const d = dayMap.get(dayKey) ?? { clicks: 0, commission: 0, fee: 0 };
    d.clicks += 1;
    d.commission += commission;
    if (click.feePaid) {
      d.fee += feeEur;
      feesCollectedCount += 1;
    } else {
      totalPendingFeeRevenue += feeEur;
    }
    dayMap.set(dayKey, d);

    categoryMap.set(click.category, (categoryMap.get(click.category) ?? 0) + 1);
  }

  const byProvider: ProviderStat[] = Array.from(providerMap.entries())
    .map(([provider, v]) => ({
      provider,
      clicks: v.clicks,
      share: totalClicks > 0 ? (v.clicks / totalClicks) * 100 : 0,
      estimatedCommission: v.commission,
    }))
    .sort((a, b) => b.clicks - a.clicks);

  const byDay: DailyStat[] = Array.from(dayMap.entries())
    .map(([date, v]) => ({ date, clicks: v.clicks, estimatedCommission: v.commission, processingFeeRevenue: v.fee }))
    .sort((a, b) => a.date.localeCompare(b.date));

  const byCategory = Array.from(categoryMap.entries())
    .map(([category, clicksCount]) => ({ category, clicks: clicksCount }))
    .sort((a, b) => b.clicks - a.clicks);

  const totalEstimatedCommission = byProvider.reduce((sum, p) => sum + p.estimatedCommission, 0);
  const totalProcessingFeeRevenue = byDay.reduce((sum, d) => sum + d.processingFeeRevenue, 0);

  return {
    totalClicks,
    totalEstimatedCommission,
    totalProcessingFeeRevenue,
    totalPendingFeeRevenue,
    feesCollectedCount,
    byProvider,
    byDay,
    byCategory,
  };
}
