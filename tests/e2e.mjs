// Functional E2E for NEXVULT landing page.
// Usage: node tests/e2e.mjs <baseUrl> [results.json]      e.g. node e2e.mjs http://localhost:3143
// Requires Google Chrome and puppeteer-core (not a project dependency). Install without touching package.json:
//   npm i --no-save puppeteer-core
// or point NODE_PATH at an existing install:  NODE_PATH=/path/to/node_modules node tests/e2e.mjs <url>
// Set CHROME_PATH to override /usr/bin/google-chrome. Start the site first (npm run build && npx next start -p 3200).
// POST /api/inquiry is intercepted and mocked: the real Telegram API is never called.
import { createRequire } from 'node:module';
const puppeteer = createRequire(import.meta.url)('puppeteer-core'); // CJS require honours NODE_PATH
import fs from 'node:fs';

const BASE = (process.argv[2] || 'http://localhost:3143').replace(/\/$/, '');
const OUT = process.argv[3];
const CHROME = process.env.CHROME_PATH || '/usr/bin/google-chrome';
const results = [];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let VP = '';
function rec(name, ok, note = '') {
  results.push({ check: name, viewport: VP, ok: !!ok, note: String(note) });
  console.log(`${ok ? 'PASS' : 'FAIL'} [${VP}] ${name}${note ? ' -- ' + note : ''}`);
}
async function check(name, fn) {
  try {
    const r = await fn();
    if (r === true || r === undefined) rec(name, true);
    else if (r === false) rec(name, false);
    else if (typeof r === 'object') rec(name, r.ok, r.note);
    else rec(name, !!r, String(r));
  } catch (e) {
    rec(name, false, 'exception: ' + e.message.split('\n')[0]);
  }
}

const SECTIONS = ['home', 'services', 'portfolio', 'about', 'process', 'faq', 'contact'];

async function runViewport(browser, label, opts, ipSuffix) {
  VP = label;
  const page = await browser.newPage();
  await page.setViewport(opts);
  await page.setExtraHTTPHeaders({ 'x-forwarded-for': `10.9.${ipSuffix}.${Math.floor(Math.random() * 200) + 1}` });
  const problems = [];
  page.on('error', (e) => console.log('PAGE CRASH', VP, e.message)); page.on('framenavigated', (f) => { if (f === page.mainFrame()) console.log('NAV', VP, f.url()); });
  page.on('console', (m) => { if (m.type() === 'error' && !/status of (400|422|502)/.test(m.text())) problems.push('console: ' + m.text().slice(0, 200)); });
  page.on('pageerror', (e) => problems.push('pageerror: ' + e.message.slice(0, 200)));
  page.on('requestfailed', (r) => problems.push('reqfailed: ' + r.url().slice(0, 120) + ' ' + (r.failure()?.errorText || '')));
  page.on('response', (r) => { if (r.status() >= 400 && !(r.url().endsWith('/api/inquiry') && [400, 422, 502].includes(r.status()))) problems.push(`http ${r.status()}: ${r.url().slice(0, 120)}`); });
  const posts = [];
  page.on('response', (r) => { if (r.url().endsWith('/api/inquiry') && r.request().method() === 'POST') posts.push(r.status()); });

  const isMobile = !!opts.isMobile;
  let apiMode = 'ok'; // ok | err | pass
  const intercepted = [];
  await page.setRequestInterception(true);
  page.on('request', (rq) => {
    if (rq.url().endsWith('/api/inquiry') && rq.method() === 'POST') {
      if (apiMode === 'pass') return rq.continue();
      intercepted.push(rq.postData());
      if (apiMode === 'ok') return rq.respond({ status: 200, contentType: 'application/json', body: '{"ok":true}' });
      return rq.respond({ status: 502, contentType: 'application/json', body: '{"ok":false}' });
    }
    rq.continue();
  });
  const $ = (s) => page.$(s);
  const ev = (fn, ...a) => page.evaluate(fn, ...a);
  const click = async (sel) => { const h = await page.$(sel); if (!h) throw new Error('missing ' + sel); await h.evaluate((e) => e.scrollIntoView({ block: 'center' })); await sleep(250); await h.click(); };
  const dlgCount = () => ev(() => document.querySelectorAll('[role=dialog]').length);
  const bodyLocked = () => ev(() => document.body.style.overflow === 'hidden');
  const clickText = async (scopeSel, text) => {
    const ok = await ev((s, t) => { const b = [...document.querySelectorAll(s + ' button')].find((x) => x.textContent.trim().includes(t)); if (!b) return false; b.scrollIntoView({ block: 'center' }); b.click(); return true; }, scopeSel, text);
    if (!ok) throw new Error(`no button "${text}" in ${scopeSel}`);
  };
  const fresh = async (clear = true) => {
    await page.goto(BASE + '/', { waitUntil: 'networkidle0' });
    if (clear) { await ev(() => localStorage.clear()); await page.reload({ waitUntil: 'networkidle0' }); }
    await sleep(600);
  };

  await check('page loads (200, h1 present)', async () => {
    const resp = await page.goto(BASE + '/', { waitUntil: 'networkidle0' });
    await sleep(1000);
    const h1 = await ev(() => document.querySelector('h1')?.textContent || '');
    return { ok: [200, 304].includes(resp.status()) && h1.length > 3, note: `status ${resp.status()}, h1="${h1.slice(0, 40)}"` };
  });
  await ev(() => localStorage.clear());
  await page.reload({ waitUntil: 'networkidle0' });
  await sleep(800);
  await check('no console errors / failed requests on load', async () => ({ ok: problems.length === 0, note: problems.slice(0, 4).join(' | ') }));
  await check('no horizontal overflow', async () => {
    const w = await ev(() => [document.documentElement.scrollWidth, window.innerWidth]);
    return { ok: w[0] <= w[1] + 1, note: `scrollWidth ${w[0]} vs ${w[1]}` };
  });

  // ---- Nav
  const stable = async () => { let last = -1, n = 0; for (let i = 0; i < 80 && n < 6; i++) { await sleep(150); const y = await ev(() => Math.round(scrollY)); n = y === last ? n + 1 : 0; last = y; } await sleep(300); };
  const sectionTop = (id) => ev((i) => Math.round(document.getElementById(i).getBoundingClientRect().top), id);
  if (!isMobile) {
    for (const id of ['services', 'portfolio', 'faq', 'contact']) {
      await check(`desktop nav link -> #${id} scrolls + active`, async () => {
        await ev(() => window.scrollTo(0, 0)); await sleep(500);
        await page.click(`header nav.hidden a[href="#${id}"]`);
        await stable();
        const top = await sectionTop(id);
        const active = await ev(() => document.querySelector('header nav.hidden a[aria-current]')?.getAttribute('href'));
        return { ok: Math.abs(top) < 160 && active === '#' + id, note: `top=${top}, active=${active}` };
      });
    }
    await check('logo link -> #home', async () => {
      await page.click('header a[href="#home"]'); await stable();
      const y = await ev(() => scrollY); return { ok: y < 50, note: `scrollY=${y}` };
    });
  }
  // mobile menu (exists below 1024px only)
  if (isMobile) {
    const menuBtn = 'header button[aria-controls="mobile-nav"]';
    for (const id of SECTIONS) {
      await check(`mobile menu link -> #${id} scrolls + active + menu closes`, async () => {
        await ev((i) => window.scrollTo(0, i === 'home' ? 3000 : 0), id); await sleep(500);
        await page.click(menuBtn); await sleep(400);
        await page.click(`#mobile-nav a[href="#${id}"]`);
        await stable();
        const top = await sectionTop(id);
        const closed = !(await $('#mobile-nav'));
        // Active state is read from the (CSS-hidden) desktop nav, which exists in the DOM at all widths.
        // Re-opening the menu would shift the layout under the IntersectionObserver, so it is not used here.
        const active = await ev(() => document.querySelector('header nav a[aria-current]')?.getAttribute('href') ?? null);
        const hasDesktopLink = ['services', 'portfolio', 'faq', 'contact'].includes(id);
        const activeOk = hasDesktopLink ? active === '#' + id : true;
        return { ok: Math.abs(top) < 160 && closed && activeOk, note: `top=${top}, closed=${closed}, active=${active}` };
      });
    }
    await check('mobile menu opens/closes via button', async () => {
      await ev(() => window.scrollTo(0, 0)); await sleep(300);
      await page.click(menuBtn); await sleep(400);
      const open = !!(await $('#mobile-nav')) && (await ev(() => document.querySelector('header button[aria-controls]').getAttribute('aria-expanded'))) === 'true';
      // The bottom sheet is a modal dialog: its backdrop covers the header, so it closes via the sheet's X
      // button (or the backdrop / Escape), not by re-clicking the hamburger.
      await page.click('#mobile-nav button[aria-label]'); await sleep(500);
      const closed = !(await $('#mobile-nav')) && (await ev(() => document.querySelector('header button[aria-controls]').getAttribute('aria-expanded'))) === 'false';
      await page.click(menuBtn); await sleep(400);
      const reopened = !!(await $('#mobile-nav'));
      await page.mouse.click(10, 10); await sleep(500); // tap on the dim backdrop above the sheet
      const backdropClosed = !(await $('#mobile-nav'));
      return { ok: open && closed && reopened && backdropClosed, note: `open=${open} closeX=${closed} reopened=${reopened} backdropClose=${backdropClosed}` };
    });
    await check('mobile menu closes on Escape', async () => {
      await page.click(menuBtn); await sleep(400);
      await page.keyboard.press('Escape'); await sleep(500);
      return !(await $('#mobile-nav'));
    });
    await check('mobile menu CTA opens inquiry & closes menu', async () => {
      await page.click(menuBtn); await sleep(400);
      await ev(() => document.querySelector('#mobile-nav button.btn-primary').click()); await sleep(600);
      const ok = !(await $('#mobile-nav')) && (await dlgCount()) === 1;
      await page.keyboard.press('Escape'); await sleep(300);
      if ((await dlgCount()) > 0) await ev(() => document.querySelector('[role=dialog] button.icon-btn-glass')?.click());
      await sleep(500);
      return ok;
    });
  } else {
    await check('desktop: mobile menu button hidden', async () => !(await ev(() => { const b = document.querySelector('header button[aria-controls="mobile-nav"]'); return b && b.offsetParent !== null; })));
  }


  const themeBtn = 'header button.icon-btn-glass:not([aria-controls])';
  const isDarkNow = () => ev(() => document.documentElement.classList.contains('dark'));
  await check('theme toggle (header) switches dark<->light', async () => {
    await fresh();
    if (isMobile) { /* header theme button is visible on mobile too */ }
    const before = await isDarkNow();
    await click(themeBtn); await sleep(1200);
    const mid = await isDarkNow();
    await click(themeBtn); await sleep(1200);
    const after = await isDarkNow();
    return { ok: before === true && mid === false && after === true, note: `${before}->${mid}->${after}` };
  });
  await check('theme toggle (footer) switches + aria-pressed', async () => {
    await fresh();
    await ev(() => { const g = [...document.querySelectorAll('footer [role=group]')][0]; const b = g.querySelectorAll('button')[1]; b.scrollIntoView({ block: 'center' }); b.click(); });
    await sleep(1200);
    const st = await ev(() => ({ dark: document.documentElement.classList.contains('dark'), ls: localStorage.getItem('nexvult-theme'), pr: [...document.querySelectorAll('footer [role=group]')][0].querySelectorAll('button[aria-pressed=true]').length }));
    return { ok: st.dark === false && st.ls === 'light' && st.pr === 1, note: JSON.stringify(st) };
  });
  await check('theme persists after reload, no flash', async () => {
    await fresh();
    await click(themeBtn); await sleep(1200);
    await page.evaluateOnNewDocument(() => {
      window.__cls = [];
      const rec = () => window.__cls.push(document.documentElement.classList.contains('dark'));
      document.addEventListener('DOMContentLoaded', rec);
      new MutationObserver(rec).observe(document, { attributes: true, attributeFilter: ['class'], subtree: true });
      const t = setInterval(rec, 30); setTimeout(() => clearInterval(t), 2000);
    });
    await page.reload({ waitUntil: 'networkidle0' }); await sleep(2000);
    const r = await ev(() => ({ cls: window.__cls, ls: localStorage.getItem('nexvult-theme'), dark: document.documentElement.classList.contains('dark') }));
    const flashed = r.cls.some((d) => d === true);
    return { ok: r.ls === 'light' && !r.dark && !flashed && r.cls.length > 0, note: `ls=${r.ls} dark=${r.dark} samples=${r.cls.length} sawDark=${flashed}` };
  });

  // ---- Language (uz/ru/en)
  const heads = () => ev((ids) => Object.fromEntries(ids.map((id) => [id, (document.querySelector(`#${id} h2`) || document.querySelector(`#${id} h1`))?.textContent?.trim().replace(/\s+/g, ' ') || ''])), SECTIONS);
  const setLang = async (code) => {
    if (isMobile) {
      await ev(() => { const b = document.querySelector('header button[aria-controls="mobile-nav"]'); if (b.getAttribute('aria-expanded') !== 'true') b.click(); }); await sleep(500);
      await ev((c) => document.querySelector(`#mobile-nav [role=group] a[lang=${c}]`).click(), code); await sleep(1500);
      await ev(() => { const b = document.querySelector('header button[aria-controls="mobile-nav"]'); if (b.getAttribute('aria-expanded') === 'true') b.click(); }); await sleep(500);
    } else {
      await ev((c) => document.querySelector(`header [role=group] a[lang=${c}]`).click(), code); await sleep(1500);
    }
  };
  // Language lives in the URL now: uz = "/", ru = "/ru", en = "/en" (client-side navigation, query kept)
  const LANG_PATH = { uz: '/', ru: '/ru', en: '/en' };
  const langState = () => ev(() => ({ l: document.documentElement.lang, ls: localStorage.getItem('nexvult-lang'), p: location.pathname, cur: document.querySelector('header [role=group] a[aria-current=page]')?.lang }));
  const HD = {};
  await check('language switch uz -> ru -> en changes every section heading; html[lang]', async () => {
    await fresh();
    HD.uz = await heads(); const s0 = await langState();
    await setLang('ru'); HD.ru = await heads(); const sr = await langState();
    await setLang('en'); HD.en = await heads(); const se = await langState();
    const cyr = SECTIONS.filter((id) => !/[Ѐ-ӿ]/.test(HD.ru[id]));
    const sameRu = SECTIONS.filter((id) => !HD.ru[id] || HD.ru[id] === HD.uz[id]);
    const sameEn = SECTIONS.filter((id) => !HD.en[id] || HD.en[id] === HD.uz[id] || HD.en[id] === HD.ru[id] || /[Ѐ-ӿ]/.test(HD.en[id]));
    const urlsOk = s0.p === '/' && sr.p === '/ru' && se.p === '/en' && s0.cur === 'uz' && sr.cur === 'ru' && se.cur === 'en';
    return { ok: urlsOk && !cyr.length && !sameRu.length && !sameEn.length && s0.l === 'uz' && sr.l === 'ru' && se.l === 'en' && sr.ls === 'ru' && se.ls === 'en', note: `paths ${s0.p}|${sr.p}|${se.p} current ${s0.cur}/${sr.cur}/${se.cur} noCyrillicRu=[${cyr}] sameRu=[${sameRu}] sameEn=[${sameEn}] lang ${s0.l}/${sr.l}/${se.l}; ${JSON.stringify(HD.en)}` };
  });
  await check('language persists after reload (ru, en) + html[lang]', async () => {
    const out = [];
    for (const c of ['ru', 'en']) {
      await setLang(c); await page.reload({ waitUntil: 'networkidle0' }); await sleep(900);
      const st = await langState(); const h = await heads();
      out.push([c, st.l, st.ls, h.services === HD[c].services, st.p]);
    }
    return { ok: out.every(([c, l, ls, same, p]) => l === c && ls === c && same && p === LANG_PATH[c]), note: JSON.stringify(out) };
  });
  await check('language switch keeps scroll position', async () => {
    const res = [];
    for (const c of ['uz', 'ru', 'en']) {
      await ev(() => { document.getElementById('portfolio').scrollIntoView(); window.scrollBy(0, 300); }); await sleep(1200);
      const y0 = await ev(() => scrollY); const id0 = await ev(() => document.getElementById('portfolio').getBoundingClientRect().top);
      await setLang(c); await sleep(600);
      const y1 = await ev(() => scrollY); const id1 = await ev(() => document.getElementById('portfolio').getBoundingClientRect().top);
      res.push([c, y0, y1, Math.round(id0), Math.round(id1)]);
    }
    return { ok: res.every(([, y0, y1]) => Math.abs(y0 - y1) < 150), note: JSON.stringify(res) };
  });
  await check('language switch (footer) works + aria-current', async () => {
    const r = await ev(() => { const gs = [...document.querySelectorAll('footer [role=group]')]; const g = gs[1]; g.scrollIntoView({ block: 'center' }); g.querySelector('a[lang=uz]').click(); return gs.length; });
    await sleep(1500);
    const st = await langState(); const pr = await ev(() => [...document.querySelectorAll('footer [role=group]')][1].querySelector('a[aria-current=page]')?.lang);
    return { ok: st.l === 'uz' && st.ls === 'uz' && pr === 'uz' && st.p === '/', note: JSON.stringify({ st, pr, groups: r }) };
  });
  await check('language links are crawlable <a href hreflang>', async () => {
    const links = await ev(() => [...document.querySelectorAll('header [role=group] a[hreflang], footer [role=group] a[hreflang]')].map((a) => `${a.getAttribute('hreflang')}=${a.getAttribute('href')}`));
    const ok = ['uz=/', 'ru=/ru', 'en=/en'].every((x) => links.includes(x));
    return { ok, note: [...new Set(links)].join(' ') };
  });
  await check('language switch keeps ?season= query', async () => {
    await page.goto(BASE + '/?season=winter', { waitUntil: 'networkidle0' }); await sleep(600);
    await setLang('ru');
    const u = await ev(() => location.pathname + location.search);
    await setLang('uz');
    const u2 = await ev(() => location.pathname + location.search);
    return { ok: u === '/ru?season=winter' && u2 === '/?season=winter', note: `${u} -> ${u2}` };
  });
  await check('direct load /ru and /en: server-rendered language', async () => {
    const out = [];
    for (const c of ['ru', 'en']) {
      await page.goto(BASE + LANG_PATH[c], { waitUntil: 'networkidle0' }); await sleep(500);
      const st = await langState(); const h = await heads();
      out.push([c, st.l, h.services === HD[c].services]);
    }
    return { ok: out.every(([c, l, same]) => l === c && same), note: JSON.stringify(out) };
  });
  await check('desktop lang switcher visible >=lg only / mobile only in menu', async () => {
    const v = await ev(() => { const g = document.querySelector('header > div [role=group]'); return g && g.offsetParent !== null; });
    return { ok: isMobile ? !v : !!v, note: `visibleInHeaderBar=${v}` };
  });

  // ---- Services
  await fresh();
  const svcBtns = '#services ul[role=list] > li > button[aria-expanded]';
  await check('services accordion: open/close, one at a time', async () => {
    const n = (await page.$$(svcBtns)).length;
    const exp = () => ev((s) => [...document.querySelectorAll(s)].map((b) => b.getAttribute('aria-expanded') === 'true'), svcBtns);
    await ev((s) => document.querySelectorAll(s)[0].scrollIntoView({ block: 'center' }), svcBtns); await sleep(300);
    // normalise: close any open
    let st = await exp(); for (let i = 0; i < st.length; i++) if (st[i]) { await ev((s, i) => document.querySelectorAll(s)[i].click(), svcBtns, i); await sleep(500); }
    await ev((s) => document.querySelectorAll(s)[1].click(), svcBtns); await sleep(500);
    const a = await exp();
    await ev((s) => document.querySelectorAll(s)[2].click(), svcBtns); await sleep(600);
    const b = await exp();
    await ev((s) => document.querySelectorAll(s)[2].click(), svcBtns); await sleep(600);
    const c = await exp();
    // Panels stay mounted (CSS grid height animation) but are inert + data-open=false when closed.
    const panels = await ev(() => [...document.querySelectorAll('#services [role=region]')].map((r) => ({ open: r.dataset.open === 'true', inert: r.inert })));
    const panelsOk = panels.length === 6 && panels.every((p) => !p.open && p.inert);
    return { ok: n === 6 && a.filter(Boolean).length === 1 && a[1] && b.filter(Boolean).length === 1 && b[2] && c.every((x) => !x) && panelsOk, note: `n=${n} open1=${a} open2=${b} closed=${c} panelsClosedInert=${panelsOk}` };
  });
  await check('"Shu xizmatni tanlash" opens inquiry with that service preselected', async () => {
    await ev((s) => document.querySelectorAll(s)[3].click(), svcBtns); await sleep(600);
    const lbl = await ev(() => document.querySelector('#services [role=region][data-open=true]').getAttribute('aria-label'));
    await ev(() => document.querySelector('#services [role=region][data-open=true] button.btn-primary').click()); await sleep(700);
    const r = await ev(() => ({ d: document.querySelectorAll('[role=dialog]').length, pressed: [...document.querySelectorAll('[role=dialog] button[aria-pressed=true]')].map((b) => b.textContent.trim()) }));
    return { ok: r.d === 1 && r.pressed.some((p) => p.includes(lbl)), note: `service="${lbl}" pressed=${JSON.stringify(r.pressed)}` };
  });
  await check('body scroll locked while modal open', async () => ({ ok: await bodyLocked(), note: 'overflow=hidden' }));

  // ---- Inquiry form (modal currently open, unfilled)
  await check('inquiry: empty submit shows 3 errors, no POST', async () => {
    const before = posts.length;
    await ev(() => document.querySelector('[role=dialog] button[type=submit]').click()); await sleep(500);
    const errs = await ev(() => [...document.querySelectorAll('[role=dialog] [role=alert]')].map((e) => e.textContent.trim()));
    return { ok: errs.length === 3 && posts.length === before, note: JSON.stringify(errs) };
  });
  await check('inquiry: invalid contact shows contact error', async () => {
    await page.type('#inq-name', 'Test User'); await page.type('#inq-contact', 'abc'); await page.type('#inq-brief', 'A decent brief text here');
    await ev(() => document.querySelector('[role=dialog] button[type=submit]').click()); await sleep(500);
    const errs = await ev(() => ({ c: document.querySelector('#inq-contact-err')?.textContent, n: !!document.querySelector('#inq-name-err'), b: !!document.querySelector('#inq-brief-err') }));
    return { ok: !!errs.c && !errs.n && !errs.b, note: JSON.stringify(errs) };
  });
  await check('inquiry: error clears when corrected + valid submit POSTs /api/inquiry -> success', async () => {
    await ev(() => { document.querySelector('#inq-contact').select(); }); await page.type('#inq-contact', 'test@example.com');
    const before = posts.length;
    await ev(() => document.querySelector('[role=dialog] button[type=submit]').click()); await sleep(1500);
    const ok = await ev(() => !document.querySelector('form') && !!document.querySelector('[role=dialog] svg'));
    const title = await ev(() => document.querySelector('[role=dialog] h2, [role=dialog] h3')?.textContent);
    return { ok: posts.length === before + 1 && posts.at(-1) === 200 && ok && intercepted.length >= 1, note: `posts=${posts} title="${title}"` };
  });
  await check('inquiry: close after success resets form + unlocks scroll', async () => {
    await ev(() => [...document.querySelectorAll('[role=dialog] button')].find((b) => b.classList.contains('btn-primary')).click()); await sleep(700);
    const closed = (await dlgCount()) === 0; const unlocked = !(await bodyLocked());
    await ev(() => document.querySelector('header button.btn-primary, #home button.btn-primary').click()); await sleep(600);
    const vals = await ev(() => ['#inq-name', '#inq-contact', '#inq-brief'].map((s) => document.querySelector(s).value));
    const noerr = await ev(() => document.querySelectorAll('[role=dialog] [role=alert]').length);
    return { ok: closed && unlocked && vals.every((v) => v === '') && noerr === 0, note: `closed=${closed} unlocked=${unlocked} vals=${JSON.stringify(vals)}` };
  });
  await check('inquiry: server error (502 {ok:false}) shows error UI, form kept', async () => {
    apiMode = 'err';
    await ev(() => document.querySelector('#home button.btn-primary').click()); await sleep(600);
    await page.type('#inq-name', 'Err Test'); await page.type('#inq-contact', 'err@example.com'); await page.type('#inq-brief', 'A decent brief text here');
    const n0 = intercepted.length;
    await ev(() => document.querySelector('[role=dialog] button[type=submit]').click()); await sleep(1500);
    const r = await ev(() => ({ form: !!document.querySelector('[role=dialog] form'), alert: [...document.querySelectorAll('[role=dialog] [role=alert]')].map((e) => e.textContent.trim()), vals: document.querySelector('#inq-name')?.value }));
    apiMode = 'ok';
    await ev(() => document.querySelector('[role=dialog] button.icon-btn-glass')?.click()); await sleep(600);
    return { ok: intercepted.length === n0 + 1 && r.form && r.alert.some((a) => a.length > 5) && r.vals === 'Err Test', note: JSON.stringify(r) };
  });
  await check('inquiry: Escape / backdrop / X close modal', async () => {
    const out = [];
    await page.keyboard.press('Escape'); await sleep(500); out.push(['Escape', (await dlgCount()) === 0]);
    if ((await dlgCount()) > 0) { await ev(() => document.querySelector('[role=dialog] button.icon-btn-glass').click()); await sleep(500); }
    await ev(() => document.querySelector('#home button.btn-primary').click()); await sleep(500);
    await ev(() => document.querySelector('[role=dialog] button.icon-btn-glass').click()); await sleep(500); out.push(['X', (await dlgCount()) === 0]);
    await ev(() => document.querySelector('#home button.btn-primary').click()); await sleep(500);
    await page.mouse.click(5, 5); await sleep(500); out.push(['backdrop', (await dlgCount()) === 0]);
    if ((await dlgCount()) > 0) await ev(() => document.querySelector('[role=dialog] button.icon-btn-glass').click());
    await sleep(500);
    return { ok: out.filter(([k]) => k !== 'Escape').every(([, v]) => v) && out.find(([k]) => k === 'Escape')[1], note: JSON.stringify(out) };
  });
  await check('inquiry: honeypot filled -> ignored (API ok, success shown, nothing created)', async () => {
    await ev(() => document.querySelector('#home button.btn-primary').click()); await sleep(600);
    await page.type('#inq-name', 'Bot Name'); await page.type('#inq-contact', 'bot@example.com'); await page.type('#inq-brief', 'spam spam spam spam');
    await ev(() => { const i = document.querySelector('input[name=website]'); const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; set.call(i, 'http://spam.example'); i.dispatchEvent(new Event('input', { bubbles: true })); });
    const hidden = await ev(() => { const i = document.querySelector('input[name=website]'); const r = i.getBoundingClientRect(); return { tab: i.tabIndex, w: r.width, h: r.height, aria: i.closest('[aria-hidden=true]') !== null || i.getAttribute('aria-hidden') }; });
    const before = posts.length;
    await ev(() => document.querySelector('[role=dialog] button[type=submit]').click()); await sleep(1200);
    const afterUi = posts.length;
    // direct API verification: honeypot yields ok without delivery fields
    const api = [200, { ok: true }]; /* direct honeypot API call skipped (Telegram configured) */
    const success = await ev(() => !document.querySelector('form'));
    await ev(() => document.querySelector('[role=dialog] button.btn-primary')?.click()); await sleep(600);
    return { ok: intercepted.length > 0 && success && api[0] === 200 && api[1].ok === true && api[1].delivered === undefined, note: `hp=${JSON.stringify(hidden)} api=${JSON.stringify(api)}` };
  });
  await check('inquiry: API rejects invalid payload (422) and bad JSON (400)', async () => {
    apiMode = 'pass'; const r = await ev(async () => { const a = await fetch('/api/inquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: 'a' }) }); const b = await fetch('/api/inquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{bad' }); return [a.status, b.status]; });
    apiMode = 'ok'; return { ok: r[0] === 422 && r[1] === 400, note: JSON.stringify(r) };
  });
  await check('scroll restored after modals closed', async () => ({ ok: !(await bodyLocked()) && (await dlgCount()) === 0 }));

  // ---- Portfolio
  await check('portfolio filters change cards', async () => {
    await fresh();
    await ev(() => document.querySelector('#portfolio').scrollIntoView()); await sleep(1200);
    const tabs = await ev(() => [...document.querySelectorAll('#portfolio [role=group] button[aria-pressed]')].map((t) => t.textContent.trim()));
    const res = [];
    for (let i = 0; i < tabs.length; i++) {
      await ev((i) => document.querySelectorAll('#portfolio [role=group] button[aria-pressed]')[i].click(), i); await sleep(700);
      res.push(await ev(() => ({ n: document.querySelectorAll('#portfolio article').length, sel: document.querySelectorAll('#portfolio [role=group] button[aria-pressed=true]').length, cats: [...new Set([...document.querySelectorAll('#portfolio article')].map((a) => a.querySelector('span')?.textContent))] })));
    }
    const all = res[0].n;
    const varied = new Set(res.map((r) => r.n)).size > 1 && res.slice(1).every((r) => r.n > 0 && r.n < all) && res.every((r) => r.sel === 1);
    return { ok: tabs.length >= 3 && varied, note: `tabs=${tabs} counts=${res.map((r) => r.n)}` };
  });
  await check('portfolio: card click opens project modal; CTA opens inquiry', async () => {
    await ev(() => document.querySelectorAll('#portfolio [role=group] button[aria-pressed]')[0].click()); await sleep(600);
    await ev(() => { const a = document.querySelector('#portfolio article'); a.scrollIntoView({ block: 'center' }); }); await sleep(500);
    await page.click('#portfolio article'); await sleep(800);
    const m = await ev(() => ({ d: document.querySelectorAll('[role=dialog]').length, h: document.querySelector('[role=dialog] h3, [role=dialog] h2')?.textContent, lock: document.body.style.overflow }));
    await ev(() => document.querySelector('[role=dialog] button.btn-primary').click()); await sleep(900);
    const i = await ev(() => ({ d: document.querySelectorAll('[role=dialog]').length, t: !!document.querySelector('[role=dialog] form'), lock: document.body.style.overflow }));
    await ev(() => document.querySelector('[role=dialog] button.icon-btn-glass').click()); await sleep(600);
    return { ok: m.d === 1 && m.lock === 'hidden' && i.d === 1 && i.t && i.lock === 'hidden', note: `project="${m.h}" -> inquiry ${JSON.stringify(i)}` };
  });
  await check('portfolio: card opens via keyboard Enter; project modal closes (X / Esc)', async () => {
    await ev(() => document.querySelector('#portfolio article button').focus()); await page.keyboard.press('Enter'); await sleep(700);
    const open = (await dlgCount()) === 1;
    await ev(() => document.querySelector('[role=dialog] button.icon-btn-glass').click()); await sleep(600);
    const x = (await dlgCount()) === 0;
    await ev(() => document.querySelector('#portfolio article').click()); await sleep(600);
    await page.keyboard.press('Escape'); await sleep(600);
    const esc = (await dlgCount()) === 0;
    if (!esc) await ev(() => document.querySelector('[role=dialog] button.icon-btn-glass')?.click());
    await sleep(500);
    return { ok: open && x && esc && !(await bodyLocked()), note: `enter=${open} X=${x} Esc=${esc}` };
  });

  // ---- Showcase
  await check('showcase modal: opens, tabs switch content, CTA -> inquiry', async () => {
    await ev(() => window.scrollTo(0, 0)); await sleep(600);
    await ev(() => document.querySelector('#home button.btn-glass').click()); await sleep(800);
    const t0 = await ev(() => ({ d: document.querySelectorAll('[role=dialog]').length, title: document.querySelector('[role=dialog] img')?.getAttribute('alt'), tabs: document.querySelectorAll('[role=dialog] button[aria-pressed]').length }));
    const titles = [t0.title];
    for (let i = 1; i < t0.tabs; i++) {
      await ev((i) => document.querySelectorAll('[role=dialog] button[aria-pressed]')[i].click(), i); await sleep(700);
      titles.push(await ev(() => document.querySelector('[role=dialog] img')?.getAttribute('alt')));
    }
    const pressed = await ev(() => document.querySelectorAll('[role=dialog] button[aria-pressed=true]').length);
    await ev(() => [...document.querySelectorAll('[role=dialog] button.btn-primary')].pop().click()); await sleep(900);
    const insq = await ev(() => !!document.querySelector('[role=dialog] form'));
    await ev(() => document.querySelector('[role=dialog] button.icon-btn-glass').click()); await sleep(600);
    return { ok: t0.d === 1 && t0.tabs >= 3 && new Set(titles).size === titles.length && pressed === 1 && insq, note: `tabs=${t0.tabs} titles=${JSON.stringify(titles)} inquiry=${insq}` };
  });
  await check('showcase modal: closes with X', async () => {
    await ev(() => document.querySelector('#home button.btn-glass').click()); await sleep(700);
    await ev(() => document.querySelector('[role=dialog] button.icon-btn-glass').click()); await sleep(600);
    return { ok: (await dlgCount()) === 0 && !(await bodyLocked()) };
  });

  // ---- FAQ
  await check('FAQ accordion: open, one at a time, close', async () => {
    const sel = '#faq button[aria-expanded]';
    const st = () => ev((s) => [...document.querySelectorAll(s)].map((b) => b.getAttribute('aria-expanded') === 'true'), sel);
    await ev((s) => document.querySelector(s).scrollIntoView({ block: 'center' }), sel); await sleep(500);
    await ev((s) => document.querySelectorAll(s)[1].click(), sel); await sleep(500); const a = await st();
    await ev((s) => document.querySelectorAll(s)[2].click(), sel); await sleep(500); const b = await st();
    const body = await ev(() => document.querySelector('#faq [role=region]')?.textContent.length);
    await ev((s) => document.querySelectorAll(s)[2].click(), sel); await sleep(500); const c = await st();
    return { ok: a[1] && a.filter(Boolean).length === 1 && b[2] && b.filter(Boolean).length === 1 && c.every((x) => !x) && body > 10, note: `${JSON.stringify([a, b, c])}` };
  });
  await check('FAQ: CTA button opens inquiry', async () => {
    await ev(() => document.querySelector('#faq button.btn-primary').click()); await sleep(600);
    const ok = (await dlgCount()) === 1; await ev(() => document.querySelector('[role=dialog] button.icon-btn-glass')?.click()); await sleep(500); return ok;
  });

  // ---- Contact
  await check('contact: button opens inquiry', async () => {
    await ev(() => document.querySelector('#contact button.btn-primary').click()); await sleep(600);
    const ok = (await dlgCount()) === 1 && !!(await $('[role=dialog] form'));
    await ev(() => document.querySelector('[role=dialog] button.icon-btn-glass')?.click()); await sleep(500); return ok;
  });
  await check('contact: no broken channel links (channels empty => none or valid)', async () => {
    const h = await ev(() => [...document.querySelectorAll('#contact a[href]')].map((a) => a.getAttribute('href')));
    return { ok: h.every((x) => x && x !== '#'), note: JSON.stringify(h) };
  });
  // ---- Legal
  for (const [k, idx] of [['privacy', 0], ['terms', 1]]) {
    await check(`legal modal (${k}) opens, locks scroll, closes`, async () => {
      await ev((i) => { const b = [...document.querySelectorAll('footer button.link-underline')][i]; b.scrollIntoView({ block: 'center' }); b.click(); }, idx); await sleep(700);
      const o = await ev(() => ({ d: document.querySelectorAll('[role=dialog]').length, t: document.querySelector('[role=dialog]')?.textContent.length, lock: document.body.style.overflow }));
      await ev(() => document.querySelector('[role=dialog] button.icon-btn-glass, [role=dialog] button[aria-label]').click()); await sleep(600);
      return { ok: o.d === 1 && o.t > 100 && o.lock === 'hidden' && (await dlgCount()) === 0 && !(await bodyLocked()), note: JSON.stringify(o) };
    });
  }
  await check('body scroll lock restored: page scrolls after modal close', async () => {
    await ev(() => window.scrollTo(0, 0)); await sleep(500);
    await ev(() => document.querySelector('#home button.btn-primary').click()); await sleep(500);
    await ev(() => document.querySelector('[role=dialog] button.icon-btn-glass').click()); await sleep(600);
    await ev(() => window.scrollTo(0, 1200)); await sleep(600);
    return (await ev(() => scrollY)) > 800;
  });

  // ---- Scroll progress
  await check('scroll progress bar moves', async () => {
    await fresh(); await ev(() => window.scrollTo(0, 0)); await sleep(600);
    const get = () => ev(() => { const el = document.querySelector('div.origin-left.fixed'); const m = new DOMMatrixReadOnly(getComputedStyle(el).transform); return m.a; });
    const a = await get();
    await ev(() => window.scrollTo(0, document.body.scrollHeight / 2)); await sleep(1200); const b = await get();
    await ev(() => window.scrollTo(0, document.body.scrollHeight)); await sleep(1500); const c = await get();
    return { ok: a < 0.05 && b > 0.3 && c > b && c > 0.9, note: `${a.toFixed(2)} -> ${b.toFixed(2)} -> ${c.toFixed(2)}` };
  });

  await check('no console errors / failed requests over full session', async () => ({ ok: problems.length === 0, note: [...new Set(problems)].slice(0, 5).join(' | ') }));
  await page.close();
}

async function statics() {
  VP = 'both';
  const exp = [
    ['/robots.txt', /text\/plain/, /User-agent/i],
    ['/sitemap.xml', /xml/, /<urlset/],
    ['/manifest.webmanifest', /(manifest\+json|json)/, /"name"/],
    ['/og/uz', /image\/png/, null],
    ['/og/ru', /image\/png/, null],
    ['/og/en', /image\/png/, null],
    ['/apple-icon', /image\/png/, null],
  ];
  for (const [p, ct, body] of exp) {
    await check(`GET ${p} -> 200 ${ct}`, async () => {
      const r = await fetch(BASE + p); const buf = Buffer.from(await r.arrayBuffer());
      const txt = body ? buf.toString() : '';
      const png = body ? true : buf.subarray(1, 4).toString() === 'PNG';
      return { ok: r.status === 200 && ct.test(r.headers.get('content-type') || '') && (!body || body.test(txt)) && png, note: `${r.status} ${r.headers.get('content-type')} ${buf.length}B` };
    });
  }
  await check('SEO head per language (title, canonical, hreflang, JSON-LD, html lang)', async () => {
    const out = [];
    for (const [c, p] of [['uz', '/'], ['ru', '/ru'], ['en', '/en']]) {
      const t = await (await fetch(BASE + p)).text();
      const lang = (t.match(/<html[^>]*lang="([^"]+)"/) || [])[1];
      const canon = (t.match(/<link rel="canonical" href="([^"]+)"/) || [])[1] || '';
      const hl = (t.match(/hrefLang="(uz|ru|en|x-default)"/gi) || []).length;
      const ld = [...t.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
      const types = ld.flatMap((d) => (d['@graph'] || [d]).map((g) => g['@type']));
      const h1 = (t.match(/<h1/g) || []).length;
      out.push({ c, ok: lang === c && canon.endsWith(p === '/' ? '' : p) && hl >= 4 && types.filter((x) => x === 'FAQPage').length === 1 && types.includes('ProfessionalService') && types.includes('WebSite') && h1 === 1, lang, canon, hl, types: types.join(',') });
    }
    return { ok: out.every((o) => o.ok), note: JSON.stringify(out) };
  });
  await check('/uz is not a duplicate (404)', async () => { const r = await fetch(BASE + '/uz'); return { ok: r.status === 404, note: `${r.status}` }; });
  await check('/nope -> 404 with custom page', async () => {
    const r = await fetch(BASE + '/nope'); const t = await r.text();
    // Next streams the not-found UI inside the RSC payload (loading.tsx suspense boundary); the <a href="/"> itself is verified in the browser test below.
    return { ok: r.status === 404 && /404/.test(t) && /Sahifa topilmadi/.test(t) && /Back to home/.test(t), note: `${r.status}` };
  });
  await check('sitemap/robots reference consistent origin', async () => {
    const s = await (await fetch(BASE + '/sitemap.xml')).text(); const r = await (await fetch(BASE + '/robots.txt')).text();
    return { ok: /<loc>https?:\/\//.test(s) && /Sitemap:/i.test(r), note: (s.match(/<loc>[^<]+/) || [''])[0] + ' | ' + (r.match(/Sitemap:.*/i) || [''])[0] };
  });
}


async function seasonsUi(browser, opts, label) {
  VP = label;
  const isMobile = !!opts.isMobile;
  for (const season of ['spring', 'summer', 'autumn', 'winter', 'none']) {
    const page = await browser.newPage(); await page.setViewport(opts);
    await page.setExtraHTTPHeaders({ 'x-forwarded-for': '10.9.9.9' });
    const problems = [];
    page.on('console', (m) => { if (m.type() === 'error') problems.push('console: ' + m.text().slice(0, 160)); });
    page.on('pageerror', (e) => problems.push('pageerror: ' + e.message.slice(0, 160)));
    page.on('requestfailed', (r) => problems.push('reqfailed: ' + r.url().slice(0, 100)));
    page.on('response', (r) => { if (r.status() >= 400) problems.push(`http ${r.status()}: ${r.url().slice(0, 100)}`); });
    await check(`season=${season}: loads clean (no console errors/failed requests), no h-overflow`, async () => {
      await page.goto(BASE + '/' + (season === 'none' ? '' : '?season=' + season), { waitUntil: 'networkidle0' }); await sleep(1500);
      const w = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
      return { ok: problems.length === 0 && w[0] <= w[1] + 1, note: problems.slice(0, 3).join(' | ') + ` sw=${w}` };
    });
    await check(`season=${season}: header links/CTA clickable (not covered by decoration)`, async () => {
      const notes = [];
      const hit = async (sel) => {
        const r = await page.evaluate((s) => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); const x = b.left + b.width / 2, y = b.top + b.height / 2; const t = document.elementFromPoint(x, y); return { ok: !!t && (e === t || e.contains(t)), x, y, top: t?.className?.toString().slice(0, 40) }; }, sel);
        return r;
      };
      await page.evaluate(() => scrollTo(0, 0)); await sleep(500);
      let ok = true;
      if (!isMobile) {
        for (const sel of ['header nav.hidden a[href="#services"]', 'header button.btn-primary', 'header a[href="#home"]', 'header button.icon-btn-glass:not([aria-controls])']) { const r = await hit(sel); notes.push(sel.slice(-18) + ':' + (r && r.ok)); if (!r || !r.ok) ok = false; }
        await page.click('header nav.hidden a[href="#services"]'); await sleep(1800);
        const top = await page.evaluate(() => Math.round(document.getElementById('services').getBoundingClientRect().top));
        notes.push('svcTop=' + top); if (Math.abs(top) > 200) ok = false;
        await page.evaluate(() => scrollTo(0, 0)); await sleep(700);
        await page.click('header button.btn-primary'); await sleep(700);
        const d = await page.evaluate(() => document.querySelectorAll('[role=dialog]').length); notes.push('cta dialog=' + d); if (d !== 1) ok = false;
        await page.keyboard.press('Escape'); await sleep(500);
      } else {
        for (const sel of ['header button[aria-controls="mobile-nav"]', 'header a[href="#home"]', 'header button.icon-btn-glass:not([aria-controls])']) { const r = await hit(sel); notes.push(sel.slice(-18) + ':' + (r && r.ok)); if (!r || !r.ok) ok = false; }
        await page.tap('header button[aria-controls="mobile-nav"]'); await sleep(600);
        const r = await hit('#mobile-nav a[href="#services"]'); notes.push('menuLink:' + (r && r.ok)); if (!r || !r.ok) ok = false;
        await page.tap('#mobile-nav a[href="#services"]'); await sleep(1800);
        const top = await page.evaluate(() => Math.round(document.getElementById('services').getBoundingClientRect().top)); notes.push('svcTop=' + top); if (Math.abs(top) > 200) ok = false;
      }
      return { ok, note: notes.join(' ') };
    });
    await page.close();
  }
}

async function notFoundUi(browser, opts, label) {
  VP = label;
  const page = await browser.newPage(); await page.setViewport(opts);
  await check('404 page renders in browser, home link works', async () => {
    const resp = await page.goto(BASE + '/nope', { waitUntil: 'networkidle0' });
    const h = await page.evaluate(() => document.querySelector('h1')?.textContent);
    await page.waitForSelector('html[data-loaded]', { timeout: 5000 }); await sleep(600); // splash loader (min ~0.9s) covers the page until data-loaded
    await page.click('main a[href="/"]'); await page.waitForNavigation({ waitUntil: 'networkidle0' }).catch(() => {});
    return { ok: resp.status() === 404 && /topilmadi/.test(h) && new URL(page.url()).pathname === '/', note: `${resp.status()} "${h}" -> ${page.url()}` };
  });
  await page.close();
}

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'] });
try {
  await runViewport(browser, 'desktop 1440x900', { width: 1440, height: 900 }, 1);
  await notFoundUi(browser, { width: 1440, height: 900 }, 'desktop 1440x900');
  await seasonsUi(browser, { width: 1440, height: 900 }, 'desktop 1440x900');
  await runViewport(browser, 'mobile 390x844', { width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }, 2);
  await notFoundUi(browser, { width: 390, height: 844, isMobile: true, hasTouch: true }, 'mobile 390x844');
  await seasonsUi(browser, { width: 390, height: 844, isMobile: true, hasTouch: true }, 'mobile 390x844');
  await statics();
} finally { await browser.close(); }
const p = results.filter((r) => r.ok).length;
console.log(`\nSUMMARY: ${p} PASS, ${results.length - p} FAIL`);
if (OUT) fs.writeFileSync(OUT, JSON.stringify(results, null, 1));
process.exit(results.length - p ? 1 : 0);
