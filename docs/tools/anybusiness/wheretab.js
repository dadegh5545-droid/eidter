// تبويب التطبيق لو طلع لصفحة منشور (إنستغرام /reel/ أو فيسبوك): يطبع عنوانها ونصها وياخذ صورة، ومع --back يرجّعه للتطبيق
//   node wheretab.js [shot.png] [--back]
const puppeteer = require(process.env.PUPPETEER || 'C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const lim = (pr, ms, what) => Promise.race([pr, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout ' + what)), ms))]);
const EXT = /instagram\.com\/(reel|p)\/|facebook\.com|fb\.watch/;
(async () => {
  const b = await lim(puppeteer.connect({ browserURL: 'http://127.0.0.1:9333', defaultViewport: null, targetFilter: t => t.type() === 'browser' || /amplifyapp\.com/.test(t.url()) || EXT.test(t.url()) }), 20000, 'connect');
  const pages = await lim(b.pages(), 20000, 'pages');
  pages.forEach(p => console.log('tab:', p.url().replace(/[?#].*$/, '').slice(0, 120)));
  const p = pages.find(x => EXT.test(x.url()));
  if (!p) { console.log('no external tab'); b.disconnect(); return; }
  try { const s = await p.target().createCDPSession(); await lim(s.send('Emulation.setFocusEmulationEnabled', { enabled: true }), 5000, 'focus'); } catch (e) { console.log('focus-emu', e.message); }
  await sleep(4000);
  try {
    const info = await lim(p.evaluate(() => ({ title: document.title.slice(0, 160), text: (document.body.innerText || '').split('\n').map(s => s.trim()).filter(Boolean).slice(0, 40) })), 15000, 'evaluate');
    console.log('title:', info.title);
    console.log('text:', JSON.stringify(info.text).replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g, '‹email›').slice(0, 1500));
  } catch (e) { console.log('read', e.message); }
  const shot = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : 'wheretab.png';
  await lim(p.screenshot({ path: shot }), 15000, 'shot').catch(e => console.log('shot', e.message));
  if (process.argv.includes('--back')) {
    await lim(p.goto('https://main.d2j0gcz4dl8str.amplifyapp.com/app/', { waitUntil: 'domcontentloaded', timeout: 40000 }), 45000, 'goto');
    await sleep(6000);
    const r = await lim(p.evaluate(() => ({ path: location.pathname, banner: ((document.body.innerText || '').match(/وضع الدعم · ([^\n]*)/) || [null, null])[1], exitBtn: document.querySelectorAll('[aria-label="الخروج من وضع الدعم"]').length })), 15000, 'evaluate2');
    console.log('back:', JSON.stringify(r));
  }
  b.disconnect();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
