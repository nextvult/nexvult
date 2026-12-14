import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

const WINDOW_MS = 10 * 60_000;
const PER_CLIENT_MAX = 5; // primary limit
// Global backstop: callers only invoke it for fully validated requests.
const GLOBAL_MAX = 200;
const MAX_KEYS = 5000;

// ---- In-memory store (per server instance; fallback when Upstash is not configured)
const hits = new Map<string, number[]>();
let globalHits: number[] = [];

function memClient(key: string) {
  const now = Date.now();
  for (const [k, v] of hits) {
    if (v.length === 0 || now - v[v.length - 1] >= WINDOW_MS) hits.delete(k);
  }
  while (hits.size >= MAX_KEYS) {
    const oldest = hits.keys().next().value;
    if (oldest === undefined) break;
    hits.delete(oldest);
  }
  const recent = (hits.get(key) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.delete(key);
  hits.set(key, recent);
  return recent.length > PER_CLIENT_MAX;
}

function memGlobal() {
  const now = Date.now();
  globalHits = globalHits.filter((t) => now - t < WINDOW_MS);
  if (globalHits.length >= GLOBAL_MAX) return true;
  globalHits.push(now);
  return false;
}

// ---- Upstash store (shared across serverless instances)
type Upstash = { client: Ratelimit; global: Ratelimit };
let upstash: Upstash | null | undefined;

function getUpstash(): Upstash | null {
  if (upstash !== undefined) return upstash;
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return (upstash = null);
  const redis = new Redis({ url, token });
  upstash = {
    client: new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(PER_CLIENT_MAX, '10 m'),
      prefix: 'nexvult:rl:client',
    }),
    global: new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(GLOBAL_MAX, '10 m'),
      prefix: 'nexvult:rl:global',
    }),
  };
  return upstash;
}

/** Per-client check; counts the attempt. Returns true when limited. */
export async function clientLimited(key: string): Promise<boolean> {
  const u = getUpstash();
  if (!u) return memClient(key);
  try {
    return !(await u.client.limit(key)).success;
  } catch (err) {
    console.error('[ratelimit] upstash error, using in-memory:', err instanceof Error ? err.message : 'unknown');
    return memClient(key);
  }
}

/** Global backstop for validated requests only. Returns true when limited. */
export async function globalLimited(): Promise<boolean> {
  const u = getUpstash();
  if (!u) return memGlobal();
  try {
    return !(await u.global.limit('all')).success;
  } catch (err) {
    console.error('[ratelimit] upstash error, using in-memory:', err instanceof Error ? err.message : 'unknown');
    return memGlobal();
  }
}
