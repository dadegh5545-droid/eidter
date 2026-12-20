// يمرّ على صفحات (قراءة وتصوير بس) ويحفظ app/<name>.png + app/<name>.txt
const puppeteer = require('C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
const fs = require('fs');
const race = (p, ms) => Promise.race([p, new Promise((_, r) => setTimeout(() => r(new Error('timeout')), ms))]);
const BASE = 'https://main.d2j0gcz4dl8str.amplifyapp.com';
const list = process.argv.slice(2);
(async () => {
  const b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9333', defaultViewport: null });
  const pages = await b.pages(); const p = pages.find(x => x.url().includes('amplifyapp')) || pages[0];
  try { await race(p.bringToFront(), 5000); } catch (e) {}
  for (const item of list) {
    const [name, path] = item.split('=');
    try { await race(p.goto(BASE + path, { waitUntil: 'networkidle2' }), 30000); } catch (e) {}
    await new Promise(r => setTimeout(r, 2500));
    let txt = ''; try { txt = await race(p.evaluate(() => location.href + '\n' + document.body.innerText), 15000); } catch (e) { txt = 'ERR ' + e.message; }
    fs.writeFileSync(`app/${name}.txt`, txt);
    try { const s = await p.createCDPSession(); const r = await race(s.send('Page.captureScreenshot', { format: 'png', fromSurface: true }), 15000); fs.writeFileSync(`app/${name}.png`, Buffer.from(r.data, 'base64')); await s.detach(); } catch (e) {}
    console.log('=== ' + name + ' :: ' + txt.replace(/\s+/g, ' ').slice(0, 700));
  }
  b.disconnect(); process.exit(0);
})();
