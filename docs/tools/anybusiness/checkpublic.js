// قراءة بس: يفتح روابط المنشورات (من published.json) في تبويب جديد واحد أنا أفتحه وأسكّره، ويشوف هل الصفحة العامة فيها عنوان المنشور.
// ما يضغط شي ولا يسجّل دخول.
//   node checkpublic.js published.json posts.json [filter]
const fs = require('fs');
const puppeteer = require(process.env.PUPPETEER || 'C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const lim = (pr, ms, what) => Promise.race([pr, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout ' + what)), ms))]);
(async () => {
  const pub = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  const posts = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
  const only = process.argv[4] || '';
  const b = await lim(puppeteer.connect({ browserURL: 'http://127.0.0.1:9333', defaultViewport: null, targetFilter: t => t.type() === 'browser' || t.url() === '' || t.url() === 'about:blank' || /instagram\.com\/reel\/|facebook\.com\/reel\//.test(t.url()) }), 20000, 'connect');
  const pg = await lim(b.newPage(), 20000, 'newPage');
  const out = {};
  try {
    try { const s = await pg.target().createCDPSession(); await lim(s.send('Emulation.setFocusEmulationEnabled', { enabled: true }), 5000, 'focus'); } catch (e) {}
    for (const [company, rec] of Object.entries(pub)) {
      const post = posts.find(x => x.company === company);
      for (const l of (rec.links || [])) {
        if (!l.href || (only && !l.href.includes(only))) continue;
        const key = company + ' | ' + l.label.replace('فتح على ', '');
        try {
          await lim(pg.goto(l.href, { waitUntil: 'domcontentloaded', timeout: 40000 }), 45000, 'goto');
          await sleep(6500);
          const r = await lim(pg.evaluate(() => ({ url: location.href.replace(/[?#].*$/, ''), title: document.title.slice(0, 120), text: (document.body.innerText || '').split('\n').map(s => s.trim()).filter(Boolean).slice(0, 60), og: (document.querySelector('meta[property="og:description"],meta[name="description"]') || {}).content || '' })), 15000, 'evaluate');
          const all = r.text.join('\n') + '\n' + r.og + '\n' + r.title;
          const hasTitle = post ? all.includes(post.title) : null;
          const login = /accounts\/login|\/login\//.test(r.url);
          const gone = /isn't available|غير متاح|not available|Page Not Found|الصفحة غير متوفرة|content isn't available/i.test(all);
          out[key] = { url: r.url, title: r.title, hasTitle, login, gone, head: r.text.slice(0, 12) };
          const shot = 'pubcheck_' + key.replace(/[^\w]+/g, '_') + '.png';
          await lim(pg.screenshot({ path: shot }), 15000, 'shot').catch(() => {});
          console.log((hasTitle ? 'OK  ' : (login ? 'LOGIN' : (gone ? 'GONE' : '??  '))), key, '|', r.url.slice(0, 70), '|', r.title.slice(0, 50), '|', JSON.stringify(r.text.slice(0, 8)).replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g, '‹email›').slice(0, 260));
        } catch (e) { out[key] = { err: e.message }; console.log('ERR ', key, e.message); }
      }
    }
  } finally {
    await lim(pg.close(), 10000, 'close').catch(e => console.log('close', e.message));
  }
  fs.writeFileSync('pubcheck.json', JSON.stringify(out, null, 1));
  b.disconnect();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
