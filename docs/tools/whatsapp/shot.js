const puppeteer = require(process.env.PUPPETEER || 'C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
(async () => {
  const b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9333', defaultViewport: null });
  const p = (await b.pages()).find(x => x.url().includes('web.whatsapp.com'));
  await p.bringToFront(); await new Promise(r => setTimeout(r, 500));
  await p.screenshot({ path: process.argv[2] || 'now.png' });
  const r = await p.evaluate(() => [...document.querySelectorAll('#main footer [aria-label], footer [aria-label]')].map(e => e.getAttribute('aria-label')).slice(0, 20));
  console.log(JSON.stringify(r));
  b.disconnect();
})();
