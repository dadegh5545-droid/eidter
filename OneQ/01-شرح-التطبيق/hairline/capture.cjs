// يصوّر رسمة Hairline وهي تشتغل (المؤشر يقرب ← الدمبل يرتفع ← يبتعد) بـ screencast حقيقي، ويكتب الفريمات بتوقيتها
const puppeteer = require('C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
const fs = require('fs'), path = require('path');
const [, , html, out] = process.argv;
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--force-device-scale-factor=1'] });
  const p = await b.newPage(); await p.setViewport({ width: 1400, height: 1500, deviceScaleFactor: 1 });
  await p.goto('file:///' + html.split(String.fromCharCode(92)).join('/') + '?theme=dark&w=1300', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 1500));
  const box = await p.evaluate(() => { const s = document.querySelector('svg'); const r = s.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; });
  const vb = (x, y) => [box.x + x / 400 * box.w, box.y + y / 320 * box.h];
  const cdp = await p.target().createCDPSession(); const frames = [];
  cdp.on('Page.screencastFrame', async (f) => { frames.push({ t: f.metadata.timestamp, d: f.data }); try { await cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }); } catch (e) {} });
  await p.mouse.move(...vb(392, 312));
  await cdp.send('Page.startScreencast', { format: 'png', everyNthFrame: 1, maxWidth: 1400, maxHeight: 1500 });
  const t0 = Date.now(), wait = (ms) => new Promise(r => setTimeout(r, Math.max(0, ms - (Date.now() - t0))));
  await wait(700); const [ax, ay] = vb(200, 205);
  for (let i = 1; i <= 12; i++) { const [sx, sy] = vb(392 - (392 - 200) * i / 12, 312 - (312 - 205) * i / 12); await p.mouse.move(sx, sy); await new Promise(r => setTimeout(r, 25)); }
  await wait(2900); await p.mouse.move(...vb(399, 319)); await wait(4300);
  await cdp.send('Page.stopScreencast');
  fs.writeFileSync(path.join(out, 'box.json'), JSON.stringify({ box, dpr: 2 }));
  const lines = []; frames.forEach((f, i) => { const n = path.join(out, `f${String(i).padStart(4, '0')}.png`); fs.writeFileSync(n, Buffer.from(f.d, 'base64')); lines.push(`file '${n.split(String.fromCharCode(92)).join('/')}'`); const nx = frames[i + 1]; lines.push(`duration ${nx ? (nx.t - f.t).toFixed(4) : 0.05}`); });
  fs.writeFileSync(path.join(out, 'list.txt'), lines.join('\n'));
  console.log('frames', frames.length, 'span', (frames[frames.length - 1].t - frames[0].t).toFixed(2), 's', JSON.stringify(box));
  await b.close();
})();
