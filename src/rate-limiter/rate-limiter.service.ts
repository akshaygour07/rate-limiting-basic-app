import { Injectable } from '@nestjs/common';

type RateLimitBucket = {
  timestamps: number[];
  windowMs: number;
};

@Injectable()
export class RateLimiterService {
  private readonly buckets = new Map<string, RateLimitBucket>();
  private lastCleanupAt = 0;

  checkLimit(key: string, limit: number, windowMs: number) {
    const now = Date.now();

    this.cleanupExpiredEntries(now);

    const bucket = this.buckets.get(key) ?? {
      timestamps: [],
      windowMs,
    };

    bucket.windowMs = windowMs;
    bucket.timestamps = bucket.timestamps.filter(
      (timestamp) => now - timestamp < windowMs,
    );

    if (bucket.timestamps.length >= limit) {
      this.buckets.set(key, bucket);

      return {
        allowed: false,
        remaining: 0,
        retryAfterMs: windowMs - (now - bucket.timestamps[0]),
      };
    }

    bucket.timestamps.push(now);
    this.buckets.set(key, bucket);

    return {
      allowed: true,
      remaining: limit - bucket.timestamps.length,
      retryAfterMs: 0,
    };
  }

  private cleanupExpiredEntries(now: number) {
    if (now - this.lastCleanupAt < 1_000) {
      return;
    }

    for (const [key, bucket] of this.buckets.entries()) {
      bucket.timestamps = bucket.timestamps.filter(
        (timestamp) => now - timestamp < bucket.windowMs,
      );

      if (bucket.timestamps.length === 0) {
        this.buckets.delete(key);
      }
    }

    this.lastCleanupAt = now;
  }
}
