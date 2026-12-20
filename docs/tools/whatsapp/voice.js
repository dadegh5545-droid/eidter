// ينزّل رسالة صوتية من الجروب المفتوح في واتساب ويب (9333) بدون صوت على السماعات:
//   node voice.js <message-id> <out.ogg>
// يكتم كل تشغيل صوت (HTMLMediaElement.play → muted) ويضغط زر التشغيل للرسالة، يمسك الـblob ويوقف.
const puppeteer = require(process.env.PUPPETEER || 'C:/Users/DELL/.claude/plugins/cache/majed-plugins/majed-video/6.3.0/video-ad-editor/node_modules/puppeteer-core');
const fs = require('fs');
const [ID, OUT] = process.argv.slice(2);
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9333', defaultViewport: null });
  const p = (await b.pages()).find(x => x.url().startsWith('https://web.whatsapp.com'));
  await p.evaluate(() => {
    if (window.__capHook) return; window.__capHook = true; window.__cap = [];
    const op = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () { this.muted = true; this.volume = 0; window.__cap.push(this); return op.call(this); };
  });
  await p.evaluate(() => { window.__cap = []; });
  const found = await p.evaluate((ID) => {
    const d = document.querySelector(`#main [data-id*="${ID}"]`); if (!d) return 'no-msg';
    d.scrollIntoView({ block: 'center' });
    const row = d.closest('[role="row"]') || d;
    const btn = [...row.querySelectorAll('button')].find(e => /Play voice|تشغيل/i.test(e.getAttribute('aria-label') || ''));
    if (!btn) return 'no-btn';
    (btn.closest('button') || btn).click(); return 'clicked';
  }, ID);
  if (found !== 'clicked') { console.log(JSON.stringify({ ok: false, why: found })); b.disconnect(); return; }
  let b64 = null, info = null;
  for (let i = 0; i < 40 && !b64; i++) {
    await sleep(500);
    const r = await p.evaluate(async () => {
      const a = window.__cap.find(x => x.src || x.currentSrc); if (!a) return null;
      const src = a.currentSrc || a.src; a.pause();
      const buf = await (await fetch(src)).arrayBuffer(); const u = new Uint8Array(buf); let s = '';
      for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000));
      return { b64: btoa(s), n: u.length, dur: a.duration };
    });
    if (r) { b64 = r.b64; info = { n: r.n, dur: r.dur }; }
  }
  if (!b64) { console.log(JSON.stringify({ ok: false, why: 'no-audio' })); b.disconnect(); return; }
  fs.writeFileSync(OUT, Buffer.from(b64, 'base64'));
  console.log(JSON.stringify({ ok: true, out: OUT, ...info }));
  b.disconnect();
})();
