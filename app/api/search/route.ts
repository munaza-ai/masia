import { NextResponse } from "next/server";

import { checkRateLimit, getClientIp } from "@/lib/ratelimit";
import { searchQuerySchema } from "@/lib/validations";
import { resolveDestinationSlug } from "@/lib/mock-data/destinations";
import { generateHotelResults } from "@/lib/mock-data/hotels";
import { generateFlightResults } from "@/lib/mock-data/flights";
import { generateCarResults } from "@/lib/mock-data/cars";
import { generateActivityResults } from "@/lib/mock-data/activities";
import { generateBusResults } from "@/lib/mock-data/buses";

export async function GET(request: Request) {
  const ip = getClientIp(request);
  const { success: withinLimit } = await checkRateLimit(`search:${ip}`);
  if (!withinLimit) {
    return NextResponse.json({ error: "Too many requests. Please slow down." }, { status: 429 });
  }

  const { searchParams } = new URL(request.url);
  const parsed = searchQuerySchema.safeParse(Object.fromEntries(searchParams.entries()));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input", details: parsed.error.flatten() }, { status: 400 });
  }

  const { category, destination, origin, checkIn, checkOut, guests } = parsed.data;
  const slug = resolveDestinationSlug(destination);

  switch (category) {
    case "hotels":
      return NextResponse.json({ results: generateHotelResults(slug) });
    case "flights":
      return NextResponse.json({
        results: generateFlightResults(origin ?? "NYC", slug, checkIn ?? new Date().toISOString().slice(0, 10), checkOut),
      });
    case "cars":
      return NextResponse.json({ results: generateCarResults(slug) });
    case "activities":
      return NextResponse.json({ results: generateActivityResults(slug) });
    case "bus":
      return NextResponse.json({
        results: generateBusResults(origin ?? destination, destination, checkIn ?? new Date().toISOString().slice(0, 10)),
      });
    default:
      return NextResponse.json({ error: "Unsupported category" }, { status: 400 });
  }
}
