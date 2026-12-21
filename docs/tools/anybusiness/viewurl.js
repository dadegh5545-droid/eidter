// قراءة بس: يفتح عنوان عام (فيسبوك أو إنستغرام) في تبويب جديد أنا أفتحه وأسكّره، ويطبع عنوانه وأول سطوره وياخذ صورة. ما يضغط شي.
//   node viewurl.js "<url>" <shot.png> [waitMs]
const puppeteer = require(process.env.PUPPETEER || 'C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const lim = (pr, ms, what) => Promise.race([pr, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout ' + what)), ms))]);
(async () => {
  const url = process.argv[2]; const shot = process.argv[3] || 'viewurl.png'; const wait = +(process.argv[4] || 9000);
  if (!/^https:\/\/(www\.|m\.)?(facebook\.com|instagram\.com)\//.test(url)) throw new Error('url not allowed');
  const b = await lim(puppeteer.connect({ browserURL: 'http://127.0.0.1:9333', defaultViewport: null, targetFilter: t => t.type() === 'browser' || t.url() === '' || t.url() === 'about:blank' || /facebook\.com\/(reel|plugins|watch|login)|instagram\.com\/reel\//.test(t.url()) }), 20000, 'connect');
  const pg = await lim(b.newPage(), 20000, 'newPage');
  try {
    try { const s = await pg.target().createCDPSession(); await lim(s.send('Emulation.setFocusEmulationEnabled', { enabled: true }), 5000, 'focus'); } catch (e) {}
    const resp = await lim(pg.goto(url, { waitUntil: 'domcontentloaded', timeout: 40000 }), 45000, 'goto');
    await sleep(wait);
    const r = await lim(pg.evaluate(() => ({ url: location.href.replace(/[?#].*$/, ''), ready: document.readyState, title: document.title.slice(0, 120), text: (document.body.innerText || '').split('\n').map(s => s.trim()).filter(Boolean).slice(0, 30), vids: document.querySelectorAll('video').length })), 15000, 'evaluate');
    console.log('status', resp ? resp.status() : null, '|', r.url.slice(0, 110), '|', r.ready, '| videos', r.vids, '|', r.title);
    console.log(JSON.stringify(r.text).replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g, '‹email›').slice(0, 900));
    await lim(pg.screenshot({ path: shot }), 15000, 'shot').catch(() => {});
  } finally { await lim(pg.close(), 10000, 'close').catch(e => console.log('close', e.message)); }
  b.disconnect();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
