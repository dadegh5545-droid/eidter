// node shot.js [out.png] [url-to-goto]  — لقطة لتبويب ElevenLabs في 9333 (قراءة بس)
const puppeteer = require(process.env.PUPPETEER || 'C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
(async () => {
  const b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9333', defaultViewport: null });
  const p = (await b.pages()).find(x => x.url().includes('elevenlabs.io'));
  if (process.argv[3]) { await p.goto(process.argv[3], { waitUntil: 'domcontentloaded' }); await new Promise(r => setTimeout(r, 4000)); }
  await p.screenshot({ path: process.argv[2] || 'el.png' });
  console.log(p.url(), '|', await p.title());
  b.disconnect();
})();
