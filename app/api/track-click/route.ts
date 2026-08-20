import { NextResponse } from "next/server";

import { auth } from "@/auth";
import { checkRateLimit, getClientIp } from "@/lib/ratelimit";
import { trackClickSchema } from "@/lib/validations";
import { recordClick } from "@/lib/click-tracking";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const { success: withinLimit } = await checkRateLimit(`track-click:${ip}`);
  if (!withinLimit) {
    return NextResponse.json({ error: "Too many requests. Please slow down." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = trackClickSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input", details: parsed.error.flatten() }, { status: 400 });
  }

  const session = await auth();
  const click = await recordClick(parsed.data, {
    userId: session?.user?.id,
    ip,
    userAgent: request.headers.get("user-agent") ?? undefined,
    referrer: request.headers.get("referer") ?? undefined,
  });

  return NextResponse.json({ deepLink: click.targetUrl });
}
