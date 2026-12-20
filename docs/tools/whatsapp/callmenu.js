// يفتح قائمة الاتصال بهيدر المحادثة المفتوحة (السهم جنب أيقونة الفيديو) ويصوّر — بدون ما يتصل
// node callmenu.js            → يطبع أزرار الهيدر ويفتح القائمة ويصوّر callmenu.png
// node callmenu.js click "<نص>" → يضغط عنصر بالقائمة نصه يطابق (مثلاً «مكالمة صوتية»)
const puppeteer = require(process.env.PUPPETEER || 'C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
const [mode, label] = process.argv.slice(2);
(async () => {
  const b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9333', defaultViewport: null });
  const p = (await b.pages()).find(x => x.url().startsWith('https://web.whatsapp.com'));
  if (mode === 'click') {
    const r = await p.evaluate((L) => {
      const els = [...document.querySelectorAll('[role="application"] [role="button"], [role="menu"] *, [role="menuitem"], li, button, div[role="button"]')];
      const e = els.find(x => (x.innerText || x.getAttribute('aria-label') || '').trim() === L) || els.find(x => (x.getAttribute('aria-label') || '').includes(L) || (x.innerText || '').trim().startsWith(L));
      if (!e) return null; const q = e.getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2, t: (e.innerText || e.getAttribute('aria-label') || '').trim().slice(0, 40) };
    }, label);
    if (!r) { console.log('not-found'); b.disconnect(); return; }
    await p.mouse.click(r.x, r.y); console.log('clicked', JSON.stringify(r));
    await new Promise(r => setTimeout(r, 3000));
    await p.screenshot({ path: 'callmenu.png' }); b.disconnect(); return;
  }
  const hb = await p.evaluate(() => [...document.querySelectorAll('#main header [role="button"], #main header button')].map(e => { const q = e.getBoundingClientRect(); return { l: e.getAttribute('aria-label') || e.title || e.innerText.trim(), x: Math.round(q.x + q.width / 2), y: Math.round(q.y + q.height / 2) }; }));
  console.log(JSON.stringify(hb));
  if (mode === 'xy') { const [x, y] = label.split(',').map(Number); await p.mouse.click(x, y); await new Promise(r => setTimeout(r, 1500)); }
  await p.screenshot({ path: 'callmenu.png' });
  b.disconnect();
})();
