import { NextResponse } from 'next/server';
import { clientLimited, globalLimited } from '@/lib/ratelimit';

export const runtime = 'nodejs';

type Inquiry = {
  name?: unknown;
  contact?: unknown;
  service?: unknown;
  budget?: unknown;
  brief?: unknown;
  lang?: unknown;
  website?: unknown; // honeypot: real users never fill it
};

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const esc = (s: string) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]!);

const MAX_BODY = 16 * 1024;

function hash(s: string) {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  return h.toString(36);
}

// Deployment assumption: the app runs behind a trusted reverse proxy / platform
// (e.g. Vercel) that sets x-real-ip or appends the connecting client IP to the END of
// x-forwarded-for. The left-most XFF entries are client-controlled and must not be
// trusted, so we use x-real-ip, else the LAST XFF entry. With neither header (plain
// `next start`, proxy not forwarding IPs) we must not put every visitor in one bucket,
// so we fall back to a coarse fingerprint: hash of user-agent + accept-language.
function clientKey(req: Request) {
  const real = req.headers.get('x-real-ip')?.trim();
  if (real) return 'ip:' + real.slice(0, 64);
  const xff = req.headers.get('x-forwarded-for');
  if (xff) {
    const parts = xff.split(',').map((x) => x.trim()).filter(Boolean);
    if (parts.length) return 'ip:' + parts[parts.length - 1].slice(0, 64);
  }
  const ua = req.headers.get('user-agent') || '';
  const lang = req.headers.get('accept-language') || '';
  return 'fp:' + hash(ua.slice(0, 300) + '|' + lang.slice(0, 100));
}

function hostOf(u: string | null | undefined) {
  if (!u) return '';
  try {
    return new URL(u).host.toLowerCase();
  } catch {
    return '';
  }
}

// www and apex are equivalent.
const normHost = (h: string) => h.toLowerCase().trim().replace(/^www\./, '');

function allowedHosts(req: Request) {
  const set = new Set<string>();
  const add = (h: string | null | undefined) => {
    if (h) set.add(normHost(h.split(',')[0]));
  };
  add(req.headers.get('host'));
  add(req.headers.get('x-forwarded-host'));
  add(hostOf(process.env.NEXT_PUBLIC_SITE_URL)); // unset -> '' -> ignored (Host comparison only)
  return set;
}

// Only rejects a request whose Origin is present, parseable and matches none of the
// known hosts. Missing Origin/Referer is allowed: honeypot + rate limit cover abuse.
function originAllowed(req: Request) {
  const origin = req.headers.get('origin');
  const allowed = allowedHosts(req);
  if (origin && origin !== 'null') {
    const h = hostOf(origin);
    return !h || allowed.has(normHost(h));
  }
  const ref = hostOf(req.headers.get('referer'));
  if (ref) return allowed.has(normHost(ref));
  return true;
}

const json = (body: Record<string, unknown>, status: number, headers?: Record<string, string>) =>
  NextResponse.json(body, { status, headers });

async function readCapped(req: Request): Promise<string | null> {
  if (!req.body) return '';
  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_BODY) {
      await reader.cancel().catch(() => {});
      return null;
    }
    chunks.push(value);
  }
  const buf = new Uint8Array(total);
  let off = 0;
  for (const c of chunks) {
    buf.set(c, off);
    off += c.byteLength;
  }
  return new TextDecoder().decode(buf);
}

export async function POST(req: Request) {
  try {
    return await handle(req);
  } catch {
    return json({ ok: false, error: 'server_error' }, 500);
  }
}

const notAllowed = () => json({ ok: false, error: 'method_not_allowed' }, 405, { Allow: 'POST' });
export const GET = notAllowed;
export const PUT = notAllowed;
export const PATCH = notAllowed;
export const DELETE = notAllowed;
export const OPTIONS = notAllowed;

async function handle(req: Request) {
  if (!originAllowed(req)) return json({ ok: false, error: 'forbidden' }, 403);
  if (await clientLimited(clientKey(req))) return json({ ok: false, error: 'rate_limited' }, 429);

  const ct = (req.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
  if (ct !== 'application/json') return json({ ok: false, error: 'unsupported_media_type' }, 415);

  const cl = Number(req.headers.get('content-length'));
  if (Number.isFinite(cl) && cl > MAX_BODY) return json({ ok: false, error: 'too_large' }, 413);

  const raw = await readCapped(req);
  if (raw === null) return json({ ok: false, error: 'too_large' }, 413);

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: 'bad_json' }, 400);
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return json({ ok: false, error: 'bad_json' }, 400);
  }
  const body = parsed as Inquiry;

  // Bots fill hidden fields; pretend success so they do not retry.
  if (str(body.website, 200)) return NextResponse.json({ ok: true });

  const data = {
    name: str(body.name, 100),
    contact: str(body.contact, 150),
    service: str(body.service, 100),
    budget: str(body.budget, 100),
    brief: str(body.brief, 3000),
    lang: str(body.lang, 5),
  };
  if (data.name.length < 2 || data.contact.length < 4 || data.brief.length < 8) {
    return json({ ok: false, error: 'invalid' }, 422);
  }

  // Validated request: now apply the generous global backstop.
  if (await globalLimited()) return json({ ok: false, error: 'rate_limited' }, 429);

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    if (process.env.NODE_ENV === 'production') {
      console.error('[inquiry] TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID are not configured; inquiry not delivered');
      return json({ ok: false, error: 'not_configured' }, 503);
    }
    console.warn(
      `[inquiry] Telegram not configured (dev) service=${JSON.stringify(data.service)} budget=${JSON.stringify(data.budget)} lang=${JSON.stringify(data.lang)} briefLen=${data.brief.length}`,
    );
    return NextResponse.json({ ok: true, delivered: false });
  }

  const text = [
    '<b>🟢 Yangi ariza — NEXVULT</b>',
    `<b>Ism:</b> ${esc(data.name)}`,
    `<b>Aloqa:</b> ${esc(data.contact)}`,
    `<b>Xizmat:</b> ${esc(data.service)}`,
    `<b>Byudjet:</b> ${esc(data.budget)}`,
    `<b>Til:</b> ${esc(data.lang)}`,
    '',
    esc(data.brief),
  ].join('\n');

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML' }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Telegram ${res.status}`);
  } catch (err) {
    console.error('[inquiry] delivery error:', err instanceof Error ? err.message.replace(/bot[^/\s]+/g, 'bot***') : 'unknown');
    return json({ ok: false, error: 'delivery_failed' }, 502);
  }

  return NextResponse.json({ ok: true, delivered: true });
}
