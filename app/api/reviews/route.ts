import { NextResponse } from "next/server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, getClientIp } from "@/lib/ratelimit";
import { reviewSchema } from "@/lib/validations";

/** Public: list approved reviews only. Nothing shows until an admin approves it. */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const destinationSlug = searchParams.get("destinationSlug") ?? undefined;
  const limit = Math.min(50, Math.max(1, Number(searchParams.get("limit") ?? 12)));

  const reviews = await prisma.review.findMany({
    where: { approved: true, ...(destinationSlug ? { destinationSlug } : {}) },
    orderBy: { approvedAt: "desc" },
    take: limit,
    select: { id: true, name: true, rating: true, comment: true, destinationSlug: true, createdAt: true },
  });

  return NextResponse.json({ reviews });
}

/** Submits a review for moderation - never shown publicly until approved in /admin/reviews. */
export async function POST(request: Request) {
  const ip = getClientIp(request);
  const { success: withinLimit } = await checkRateLimit(`review-submit:${ip}`);
  if (!withinLimit) {
    return NextResponse.json({ error: "Too many requests. Please slow down." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = reviewSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input", details: parsed.error.flatten() }, { status: 400 });
  }

  const session = await auth();
  const input = parsed.data;

  const review = await prisma.review.create({
    data: {
      name: input.name,
      email: input.email || undefined,
      rating: input.rating,
      comment: input.comment,
      destinationSlug: input.destinationSlug,
      userId: session?.user?.id,
      ip,
    },
  });

  return NextResponse.json({ id: review.id, message: "Thanks! Your review will appear once it's approved." });
}
