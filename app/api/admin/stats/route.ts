import { NextResponse } from "next/server";

import { auth } from "@/auth";
import { getAdminStats } from "@/lib/admin-stats";

export async function GET(request: Request) {
  const session = await auth();
  if (session?.user?.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { searchParams } = new URL(request.url);
  const daysBack = Math.min(90, Math.max(1, Number(searchParams.get("days") ?? 30)));

  const stats = await getAdminStats(daysBack);
  return NextResponse.json(stats);
}
