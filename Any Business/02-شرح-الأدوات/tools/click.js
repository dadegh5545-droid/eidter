// يضغط زر/رابط بنصه (للتنقّل فقط) ويطبع الصفحات المفتوحة بعدها
const puppeteer = require('C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
const race = (p, ms) => Promise.race([p, new Promise((_, r) => setTimeout(() => r(new Error('timeout')), ms))]);
(async () => {
  const b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9333', defaultViewport: null });
  const pages = await b.pages(); const p = pages.find(x => x.url().includes('amplifyapp')) || pages[0];
  const label = process.argv[2];
  const r = await race(p.evaluate((label) => { const el = [...document.querySelectorAll('button,a,[role=button]')].find(e => e.innerText.trim().includes(label)); if (!el) return 'not found'; const info = el.tagName + ' ' + (el.getAttribute('href') || '') + ' ' + (el.getAttribute('onclick') || ''); el.click(); return info; }, label), 10000);
  console.log('clicked:', r);
  await new Promise(r => setTimeout(r, 4000));
  for (const q of await b.pages()) console.log('PAGE', q.url());
  b.disconnect(); process.exit(0);
})();
