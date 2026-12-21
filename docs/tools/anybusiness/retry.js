// يضغط «إعادة» على كرت الرفع المتوقف (لازم يكون كرت واحد)، ويتابع النتيجة لين ينجح أو يتوقف مرة ثانية
const { connect, sleep, clickExact } = require('./lib.js');
(async () => {
  const { b, p } = await connect();
  const st = () => p.evaluate(() => { const t = document.body.innerText || ''; const m = t.match(/(\d+)\s*جاهز\s*·\s*(\d+)\s*مراجعة\s*·\s*(\d+)\s*مادة/); return { counts: m ? m[0] : null, stopped: /توقّف الرفع/.test(t), pct: (t.match(/\d+\s*[٪%]/g) || []).join(' ') }; });
  const s0 = await st(); console.log('before', JSON.stringify(s0)); if (!s0.stopped) { b.disconnect(); return; }
  await clickExact(p, 'إعادة', 'button,[role="button"]');
  const t0 = Date.now(); let last = '';
  while (Date.now() - t0 < +(process.argv[2] || 240000)) { await sleep(4000); const s = await st(); const line = JSON.stringify(s); if (line !== last) { console.log(Math.round((Date.now() - t0) / 1000) + 's', line); last = line; }
    if (s.counts !== s0.counts) { console.log('uploaded'); break; } if (s.stopped && Date.now() - t0 > 8000) { console.log('stopped again'); break; } }
  await p.screenshot({ path: 'retry.png' }); b.disconnect();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
