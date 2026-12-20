// يفتح رابط في نفس النافذة (قراءة وتصوير بس — بلا ضغط أزرار حفظ/حذف) ويطبع النص والروابط
// node nav.js <url|path> <out.png> [waitMs]
const puppeteer = require('C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
const race = (p, ms) => Promise.race([p, new Promise((_, r) => setTimeout(() => r(new Error('timeout')), ms))]);
(async () => {
  const b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9333', defaultViewport: null });
  const pages = await b.pages();
  const p = pages.find(x => x.url().includes('amplifyapp')) || pages[0];
  let u = process.argv[2]; if (u && u.startsWith('/')) u = 'https://main.d2j0gcz4dl8str.amplifyapp.com' + u;
  try { await race(p.bringToFront(), 5000); } catch (e) {}
  if (u && u !== 'stay') { try { await race(p.goto(u, { waitUntil: 'networkidle2' }), 30000); } catch (e) { console.log('goto', e.message); } }
  await new Promise(r => setTimeout(r, +(process.argv[4] || 2500)));
  const info = await race(p.evaluate(() => ({
    url: location.href, text: document.body.innerText.slice(0, 4000),
    links: [...document.querySelectorAll('a[href]')].map(a => [a.innerText.trim().replace(/\s+/g, ' ').slice(0, 40), a.getAttribute('href')]).slice(0, 100),
  })), 15000);
  console.log(JSON.stringify(info, null, 1));
  try { const s = await p.createCDPSession(); const r = await race(s.send('Page.captureScreenshot', { format: 'png', fromSurface: true }), 15000); require('fs').writeFileSync(process.argv[3] || 'app/now.png', Buffer.from(r.data, 'base64')); console.log('shot ok'); } catch (e) { console.log('shot fail', e.message); }
  b.disconnect(); process.exit(0);
})();
