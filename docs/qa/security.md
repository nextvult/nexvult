# Security review (read-only, tested against `next start` on :3141, no external calls)

Counts: High 0, Medium 2, Low 4. `npm audit --omit=dev`: 0 vulnerabilities.

## Findings

### M1. Rate limit bypass via spoofed x-forwarded-for (Medium)
src/app/api/inquiry/route.ts:29-30. The key is the first XFF entry, which is client-controlled unless the proxy overwrites it. Tested: 7 requests with different XFF values all returned 200, while 7 with the same key got 429 on the 6th. An attacker can flood Telegram (spam and Bot API 429s that block real leads).
Fix: use the right-most entry added by your trusted proxy, or the platform IP header (e.g. x-real-ip set by the host). Add a global cap on all requests as a backstop.

### M2. No body size limit, and the rate-limit map grows without bound (Medium)
route.ts:34 and :19-25. A 20 MB JSON body was parsed and accepted (200). Fields are truncated only after full parse. `hits` keeps one entry per unique key forever, so with spoofed XFF it is a memory leak. Also, the limiter runs before validation and counts honeypot hits.
Fix: check the Content-Length header, or read the text and reject it if over about 16 KB, before JSON.parse. Prune stale `hits` keys (sweep on each call or cap the map size).

### L1. `null` JSON body gives 500 (Low)
route.ts:34-40. Body `null` makes `body.website` throw a TypeError, so the response is an unhandled 500 with an empty body. Verified. `[]` is fine (422).
Fix: after parsing, require `body && typeof body === 'object'`, else 400.

### L2. No CSRF or Origin check, and content-type is not enforced (Low)
route.ts:34. `text/plain` and a cross-origin `Origin: https://evil.com` both returned 200. A cross-site form or fetch can submit leads, subject to the rate limit. Impact is spam only; there is no auth or session.
Fix: require Content-Type application/json, and compare Origin/Host against the site URL.

### L3. No Content-Security-Policy (Low)
next.config.ts:13-25. Other headers are good (nosniff, XFO, HSTS, Referrer-Policy, Permissions-Policy), but there is no CSP. The inline theme script and Next's inline scripts would need a nonce or hash.
Fix: add a CSP, at least `frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'`, and tighten script-src later.

### L4. PII written to server logs (Low)
route.ts:58. With Telegram unset, the name, contact and brief are logged in full. Newlines or ANSI are not neutralised, but the object is logged as a structure, so injection risk is low.
Fix: acceptable for dev; in production require the TELEGRAM_* vars, or redact the log.

## Fine
- Telegram message: HTML-escapes `& < >` (enough for parse_mode HTML). Inputs are typed-checked, trimmed and length-capped. chat_id and token come only from env. The 8s timeout is set. Errors from Telegram are not echoed to the client. The bot token only appears in the URL of a server-side fetch.
- Honeypot returns a fake ok (OK). GET returns 405.
- themeScript (layout.tsx:65) is a static constant with no user input. localStorage values are only compared, never injected.
- FaqSection.tsx:29: JSON.stringify with `<` escaped to <, which is safe. It is the only other dangerouslySetInnerHTML.
- The one `target="_blank"` (ContactSection.tsx:94) has rel="noopener noreferrer".
- Secrets: .gitignore has `.env*` with `!.env.example`. .env.example holds empty values only, and no .env file is tracked or present.
- poweredByHeader is off. Image caching headers are fine.
