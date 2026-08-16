// Server-only: in-memory sliding-window rate limiter for the chatbot API
// route. State lives in module scope for the lifetime of the server process
// — good enough for a low-traffic personal portfolio, but note it resets on
// redeploy/restart and isn't shared across multiple server instances.

interface Bucket {
  minuteTimestamps: number[];
  dayCount: number;
  dayStart: number;
}

export interface RateLimitConfig {
  perMinute: number;
  perDay: number;
}

export interface RateLimitResult {
  allowed: boolean;
  reason?: "minute" | "day";
  retryAfterSeconds?: number;
}

const MINUTE_MS = 60_000;
const DAY_MS = 24 * 60 * 60_000;
const CLEANUP_INTERVAL_MS = 10 * 60_000;

const buckets = new Map<string, Bucket>();
let lastCleanup = Date.now();

/** Drops buckets whose day window has fully elapsed, so memory doesn't grow forever. */
function cleanupStaleBuckets(now: number) {
  if (now - lastCleanup < CLEANUP_INTERVAL_MS) return;
  lastCleanup = now;
  for (const [key, bucket] of buckets) {
    if (now - bucket.dayStart > DAY_MS) buckets.delete(key);
  }
}

/**
 * Checks and records a request against a per-key sliding window. Call once
 * per distinct limiting dimension (e.g. `ip:1.2.3.4`, `session:<uuid>`) —
 * each call both checks the limit and, if allowed, counts the request.
 */
export function checkRateLimit(key: string, config: RateLimitConfig): RateLimitResult {
  const now = Date.now();
  cleanupStaleBuckets(now);

  let bucket = buckets.get(key);
  if (!bucket || now - bucket.dayStart > DAY_MS) {
    bucket = { minuteTimestamps: [], dayCount: 0, dayStart: now };
    buckets.set(key, bucket);
  }

  bucket.minuteTimestamps = bucket.minuteTimestamps.filter((t) => now - t < MINUTE_MS);

  if (bucket.dayCount >= config.perDay) {
    return {
      allowed: false,
      reason: "day",
      retryAfterSeconds: Math.ceil((bucket.dayStart + DAY_MS - now) / 1000),
    };
  }

  if (bucket.minuteTimestamps.length >= config.perMinute) {
    const oldest = bucket.minuteTimestamps[0];
    return {
      allowed: false,
      reason: "minute",
      retryAfterSeconds: Math.max(1, Math.ceil((oldest + MINUTE_MS - now) / 1000)),
    };
  }

  bucket.minuteTimestamps.push(now);
  bucket.dayCount += 1;
  return { allowed: true };
}
