// يصوّر شعار AB من الموقع نفسه بدقة عالية (DPR 12) — بدون رسم من الذاكرة
const puppeteer = require('C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox'] });
  const p = await b.newPage(); await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 12 });
  await p.goto('https://main.d2j0gcz4dl8str.amplifyapp.com/app/', { waitUntil: 'networkidle2', timeout: 90000 }).catch(() => {});
  await new Promise(r => setTimeout(r, 2500));
  const info = await p.evaluate(() => {
    const el = [...document.querySelectorAll('*')].find(e => e.children.length === 0 && e.textContent.trim() === 'AB');
    if (!el) return null; let box = el; for (let i = 0; i < 3 && box; i++) { const cs = getComputedStyle(box); if (cs.backgroundColor !== 'rgba(0, 0, 0, 0)') break; box = box.parentElement; }
    box.setAttribute('data-logo', '1'); const cs = getComputedStyle(box), ce = getComputedStyle(el), r = box.getBoundingClientRect();
    return { w: r.width, h: r.height, bg: cs.backgroundColor, radius: cs.borderRadius, color: ce.color, font: ce.fontFamily, weight: ce.fontWeight, size: ce.fontSize, ls: ce.letterSpacing, shadow: cs.boxShadow };
  });
  console.log(JSON.stringify(info));
  const h = await p.$('[data-logo="1"]'); await h.screenshot({ path: 'assets/logo_tile.png', omitBackground: true });
  await b.close();
})();
