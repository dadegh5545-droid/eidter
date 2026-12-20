// يطلّع مسارات الصفحات من ملفات جافاسكربت المحمّلة (بدون أي ضغط)
const puppeteer = require('C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
const race = (p, ms) => Promise.race([p, new Promise((_, r) => setTimeout(() => r(new Error('timeout')), ms))]);
(async () => {
  const b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9333', defaultViewport: null });
  const pages = await b.pages(); const p = pages.find(x => x.url().includes('amplifyapp')) || pages[0];
  try { await race(p.goto('https://main.d2j0gcz4dl8str.amplifyapp.com/app/', { waitUntil: 'networkidle2' }), 30000); } catch (e) {}
  const r = await race(p.evaluate(async () => {
    const srcs = [...new Set([...document.querySelectorAll('script[src]')].map(s => s.src).concat(performance.getEntriesByType('resource').map(e => e.name).filter(n => n.endsWith('.js'))))];
    const found = new Set();
    for (const s of srcs) { try { const t = await (await fetch(s)).text(); for (const m of t.matchAll(/["'`](\/(?:app\/)?[a-z][a-z0-9\-]*(?:\/[a-z0-9\-\[\]]+)*)["'`]/g)) found.add(m[1]); } catch (e) {} }
    return { n: srcs.length, routes: [...found].sort() };
  }), 60000);
  console.log(r.n, 'scripts'); console.log(r.routes.filter(x => !/\.(js|css|png|svg)$/.test(x)).join('\n'));
  b.disconnect(); process.exit(0);
})();
