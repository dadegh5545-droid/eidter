// يدوّر زر إنهاء المكالمة ويضغطه، ويصوّر بعدها hangup.png
const puppeteer = require(process.env.PUPPETEER || 'C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
(async () => {
  const b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9333', defaultViewport: null });
  const pages = await b.pages();
  for (const p of pages) {
    const r = await p.evaluate(() => {
      const e = [...document.querySelectorAll('button, [role="button"]')].find(x => /إنهاء|End call|end call|قطع|Leave|مغادرة/.test(x.getAttribute('aria-label') || x.title || ''));
      if (!e) return null; const q = e.getBoundingClientRect(); return { l: e.getAttribute('aria-label') || e.title, x: q.x + q.width / 2, y: q.y + q.height / 2 };
    }).catch(() => null);
    console.log(p.url().slice(0, 60), JSON.stringify(r));
    if (r) { await p.mouse.click(r.x, r.y); await new Promise(r => setTimeout(r, 2000)); await p.screenshot({ path: 'hangup.png' }); break; }
  }
  b.disconnect();
})();
