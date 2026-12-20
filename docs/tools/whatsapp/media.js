// تنزيل مقاطع ألبوم من محادثة واتساب ويب مفتوحة (9333) — بدون إرسال ولا Escape:
//   node media.js open <msg-id>        → يضغط أول صورة مصغّرة بالألبوم، يصوّر (media.png)، ويطبع أزرار العارض
//   node media.js grab <out-dir> <n>   → ينزّل المعروض بالعارض عبر زر «تنزيل» ثم «التالي»، n مرات (التنزيلات تروح out-dir)
//   node media.js close                → يقفل العارض بزر «إغلاق»
const puppeteer = require(process.env.PUPPETEER || 'C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
const fs = require('fs'), path = require('path');
const [mode, a1, a2] = process.argv.slice(2);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const LBL = () => [...document.querySelectorAll('[aria-label], [title]')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && (e.tagName === 'BUTTON' || e.getAttribute('role') === 'button' || e.tagName === 'SPAN'); }).map(e => (e.getAttribute('aria-label') || e.getAttribute('title') || '').trim()).filter(Boolean);
(async () => {
  const b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9333', defaultViewport: null, targetFilter: t => t.type() === 'browser' || t.url().includes('web.whatsapp.com') });
  const p = (await b.pages()).find(x => x.url().startsWith('https://web.whatsapp.com'));
  await p.bringToFront();
  const clickLabel = async (re) => {
    const r = await p.evaluate((src) => {
      const re = new RegExp(src);
      const cand = [...document.querySelectorAll('[aria-label], [title]')].filter(e => { const q = e.getBoundingClientRect(); return q.width > 0 && q.height > 0 && re.test((e.getAttribute('aria-label') || e.getAttribute('title') || '').trim()); });
      const el = cand.find(e => { const q = e.getBoundingClientRect(); const t = document.elementFromPoint(q.x + q.width / 2, q.y + q.height / 2); return t && (e.contains(t) || t.contains(e)); });
      if (!el) return null; const q = el.getBoundingClientRect(); const cx = q.x + q.width / 2, cy = q.y + q.height / 2; const top = document.elementFromPoint(cx, cy); if (!top || !(el.contains(top) || top.contains(el))) return null; return { x: cx, y: cy, l: el.getAttribute('aria-label') || el.getAttribute('title') };
    }, re.source);
    if (!r) return null; await p.mouse.click(r.x, r.y); return r.l;
  };
  if (mode === 'open') {
    const r = await p.evaluate((ID) => {
      const d = document.querySelector(`#main [data-id*="${ID}"]`); if (!d) return null;
      const row = d.closest('[role="row"]') || d; row.scrollIntoView({ block: 'center' });
      const imgs = [...row.querySelectorAll('img, [role="button"]')].filter(e => { const q = e.getBoundingClientRect(); return q.width > 80 && q.height > 80; });
      const t = imgs[0]; if (!t) return 'no-thumb'; const q = t.getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2, n: imgs.length };
    }, a1);
    if (!r || r === 'no-thumb') { console.log(JSON.stringify({ err: r })); b.disconnect(); return; }
    await sleep(600); await p.mouse.click(r.x, r.y); await sleep(3000);
    await p.screenshot({ path: path.join(__dirname, 'media.png') });
    console.log(JSON.stringify({ clicked: r, labels: [...new Set(await p.evaluate(LBL))].slice(0, 60) }));
  } else if (mode === 'grab') {
    const dir = path.resolve(a1); fs.mkdirSync(dir, { recursive: true });
    const s = await b.target().createCDPSession();
    await s.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: dir, eventsEnabled: true });
    let done = 0; s.on('Browser.downloadProgress', e => { if (e.state === 'completed') done++; });
    const n = +(a2 || 1);
    const counter = () => p.evaluate(() => { const m = (document.body.innerText.match(/(\d+)\s*من\s*(\d+)/) || []); return m.length ? [+m[1], +m[2]] : null; });
    // نرجع لأول عنصر
    for (let k = 0; k < 10; k++) { const c = await counter(); if (!c || c[0] === 1) break; await clickLabel(/^(السابق|Previous)$/); await sleep(1800); }
    console.log('start at', JSON.stringify(await counter()));
    for (let i = 0; i < n; i++) {
      await sleep(1200);
      const m = await clickLabel(/^(القائمة|Menu)$/); await sleep(900);
      const it = await p.evaluate(() => { const el = [...document.querySelectorAll('[role="menuitem"], [role="application"] li, li')].find(e => /^(تنزيل|Download)$/.test((e.innerText || '').trim())); if (!el) return null; const q = el.getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2 }; });
      if (it) await p.mouse.click(it.x, it.y);
      console.log('item', JSON.stringify(await counter()), 'menu:', m, 'download:', !!it);
      await sleep(4000);
      if (i < n - 1) { const nx = await clickLabel(/^(التالي|Next)$/); if (!nx) { console.log('no next'); break; } await sleep(2500); }
    }
    for (let k = 0; k < 60 && done < n; k++) await sleep(1000);
    await s.send('Browser.setDownloadBehavior', { behavior: 'default' });
    console.log(JSON.stringify({ completed: done, files: fs.readdirSync(dir) }));
  } else if (mode === 'close') {
    console.log(JSON.stringify({ closed: await clickLabel(/^(إغلاق|Close)$/) }));
  }
  b.disconnect();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
