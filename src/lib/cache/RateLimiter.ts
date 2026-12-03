import { TtlCache } from "./TtlCache";

/**
 * Sliding-window rate limiter per key (e.g. IP). Backed by a bounded cache,
 * so memory can't grow without limit no matter how many clients hit it.
 */
export class RateLimiter {
  private readonly hits: TtlCache<number[]>;

  constructor(
    private readonly max: number,
    private readonly windowMs: number,
    maxKeys = 5000,
  ) {
    this.hits = new TtlCache(maxKeys, windowMs);
  }

  /** Records a hit; returns true if the key is over the limit. */
  limited(key: string): boolean {
    const now = Date.now();
    const recent = (this.hits.get(key) ?? []).filter((t) => now - t < this.windowMs);
    recent.push(now);
    this.hits.set(key, recent);
    return recent.length > this.max;
  }
}
