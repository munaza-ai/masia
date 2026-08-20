import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const hasUpstashConfig = Boolean(
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
);

const redis = hasUpstashConfig
  ? new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL!,
      token: process.env.UPSTASH_REDIS_REST_TOKEN!,
    })
  : undefined;

// 30 requests/minute per IP, matching the /api/search and /api/track-click spec.
export const rateLimiter = redis
  ? new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(30, "60 s"),
      analytics: true,
      prefix: "masia:ratelimit",
    })
  : undefined;

/**
 * Enforces the shared 30 req/min per-IP limit. Falls back to allowing all
 * requests (with a console warning) when Upstash env vars aren't configured,
 * so local dev works without a Redis instance.
 */
export async function checkRateLimit(identifier: string): Promise<{ success: boolean; remaining: number }> {
  if (!rateLimiter) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[ratelimit] UPSTASH_REDIS_REST_URL/TOKEN not set - rate limiting disabled.");
    }
    return { success: true, remaining: 30 };
  }
  const { success, remaining } = await rateLimiter.limit(identifier);
  return { success, remaining };
}

export function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) return forwardedFor.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}
