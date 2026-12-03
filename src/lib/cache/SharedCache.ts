import { TtlCache } from "./TtlCache";

/** The part of the Workers Cache API we use (Cloudflare exposes `caches.default`). */
type EdgeStore = {
  match(key: string): Promise<Response | undefined>;
  put(key: string, value: Response): Promise<void>;
};

/**
 * Two-level text cache.
 *
 * L1 is this instance's memory (instant, but each Worker isolate has its own).
 * L2 is Cloudflare's edge cache via the Cache API, shared by every isolate in
 * the same data centre, so a popular question is answered by the model once
 * per location instead of once per isolate. It needs no binding or setup.
 *
 * In dev (Node) there is no `caches.default`, so it is memory-only. Edge
 * errors are swallowed: a cache must never break a request.
 */
export class SharedCache {
  private readonly memory: TtlCache<string>;
  private readonly edge: EdgeStore | undefined;

  constructor(
    private readonly namespace: string,
    maxEntries: number,
    private readonly ttlMs: number,
  ) {
    this.memory = new TtlCache<string>(maxEntries, ttlMs);
    this.edge = (globalThis as { caches?: { default?: EdgeStore } }).caches?.default;
  }

  async get(key: string): Promise<string | undefined> {
    const hit = this.memory.get(key);
    if (hit !== undefined || !this.edge) return hit;
    try {
      const res = await this.edge.match(await this.url(key));
      if (!res) return undefined;
      const text = await res.text();
      this.memory.set(key, text);
      return text;
    } catch {
      return undefined;
    }
  }

  async set(key: string, value: string): Promise<void> {
    this.memory.set(key, value);
    if (!this.edge) return;
    try {
      const res = new Response(value, {
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": `public, max-age=${Math.floor(this.ttlMs / 1000)}`,
        },
      });
      await this.edge.put(await this.url(key), res);
    } catch {
      /* edge cache is best-effort */
    }
  }

  /** Cache API keys are URLs; hash the key so it is short and URL-safe. */
  private async url(key: string): Promise<string> {
    const bytes = new TextEncoder().encode(`${this.namespace}:${key}`);
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    const hex = [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
    return `https://cache.internal/${this.namespace}/${hex}`;
  }
}

/** Cheap stable hash (FNV-1a) — used to version cache keys by content. */
export function fnv1a(text: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}
