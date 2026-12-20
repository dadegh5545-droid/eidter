// يتصل بنافذة كروم المفتوحة (منفذ 9333): نص الصفحة وروابطها أول، ثم لقطة (بمهلة)
const puppeteer = require('C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
const race = (p, ms) => Promise.race([p, new Promise((_, r) => setTimeout(() => r(new Error('timeout')), ms))]);
(async () => {
  const b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9333', defaultViewport: null });
  const pages = await b.pages();
  const p = pages.find(x => x.url().includes('amplifyapp')) || pages[0];
  const info = await race(p.evaluate(() => ({
    url: location.href, title: document.title, lang: document.documentElement.lang,
    text: document.body.innerText.slice(0, 3000),
    links: [...document.querySelectorAll('a[href]')].map(a => [a.innerText.trim().replace(/\s+/g, ' ').slice(0, 40), a.getAttribute('href')]).filter(x => x[1] && !x[1].startsWith('http')).slice(0, 80),
  })), 15000);
  console.log(JSON.stringify(info, null, 1));
  try { await race(p.bringToFront(), 5000); } catch (e) {}
  try { const s = await p.createCDPSession(); const r = await race(s.send('Page.captureScreenshot', { format: 'png', fromSurface: true }), 15000); require('fs').writeFileSync(process.argv[2] || 'app/now.png', Buffer.from(r.data, 'base64')); console.log('shot ok'); } catch (e) { console.log('shot fail', e.message); }
  b.disconnect(); process.exit(0);
})();
