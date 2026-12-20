// node nav.js <url> <out.png> [esc]
const puppeteer = require(process.env.PUPPETEER || 'C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
(async () => {
  const b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9333', defaultViewport: null });
  const p = (await b.pages()).find(x => x.url().includes('elevenlabs.io'));
  if (process.argv[4] === 'esc') { await p.keyboard.press('Escape'); await new Promise(r => setTimeout(r, 800)); }
  if (process.argv[2] !== '-') { await p.goto(process.argv[2], { waitUntil: 'domcontentloaded' }); await new Promise(r => setTimeout(r, 6000)); }
  await p.screenshot({ path: process.argv[3] });
  const txt = await p.evaluate(() => document.body.innerText.slice(0, 3000));
  console.log(p.url()); console.log(txt.replace(/\n+/g, ' | ').slice(0, 2500));
  b.disconnect();
})();
