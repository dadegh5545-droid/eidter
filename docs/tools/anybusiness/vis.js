// يفحص هل تبويب التطبيق ظاهر فعلًا (نافذة مصغّرة أو مغطّاة توقف الرسم)
const { puppeteer, sleep } = require('./lib.js');
(async () => { const b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9333', defaultViewport: null });
  const pages = await b.pages();
  for (const p of pages) { const u = p.url(); if (!/amplifyapp|whatsapp/.test(u)) continue;
    const s = await p.target().createCDPSession(); const w = await s.send('Browser.getWindowForTarget').catch(e => ({ err: e.message }));
    const v = await p.evaluate(() => ({ vis: document.visibilityState, focus: document.hasFocus(), w: innerWidth, h: innerHeight })).catch(e => ({ err: e.message }));
    let raf = null; try { raf = await Promise.race([p.evaluate(() => new Promise(r => { const t = performance.now(); requestAnimationFrame(() => r(Math.round(performance.now() - t))); })), sleep(4000).then(() => 'no-raf-4s')]); } catch (e) { raf = 'err'; }
    console.log(u.split('/')[2], JSON.stringify(w.bounds || w), JSON.stringify(v), 'raf', raf); await s.detach().catch(() => {}); }
  b.disconnect(); })().catch(e => { console.error('ERR', e.message); process.exit(1); });
