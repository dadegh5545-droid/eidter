// ينتظر (بدون ضغط) لين تظهر بطاقات العناصر في الصفحة الحالية، ويطبع الطلبات المعلّقة (بدون روابط كاملة)
const { connect, sleep, mask } = require('./lib.js');
(async () => { const { b, p } = await connect(); const maxS = +(process.argv[2] || 150); const pend = new Map(); const bad = [];
  const short = u => u.split('?')[0].replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g, '‹id›').replace(/^https?:\/\//, '').slice(0, 70);
  p.on('request', r => pend.set(r, Date.now())); p.on('requestfinished', r => pend.delete(r));
  p.on('requestfailed', r => { pend.delete(r); bad.push('FAILED ' + (r.failure() ? r.failure().errorText : '') + ' ' + short(r.url())); });
  p.on('response', r => { if (r.status() >= 400) bad.push(r.status() + ' ' + short(r.url())); });
  const t0 = Date.now(); let n = 0, last = '';
  while ((Date.now() - t0) / 1000 < maxS) {
    const r = await p.evaluate(() => ({ n: [...document.querySelectorAll('button[aria-label]')].filter(e => /^(فيديو|صورة|ملف|مستند)\s*:/.test(e.getAttribute('aria-label'))).length, spin: document.querySelectorAll('[role="progressbar"]').length, sel: [...document.querySelectorAll('[role="tab"][aria-selected="true"]')].map(e => (e.innerText || '').trim().replace(/\s+/g, ' ')).join(',') }));
    n = r.n; const line = `t=${Math.round((Date.now() - t0) / 1000)}s cards=${r.n} spin=${r.spin} sel=${r.sel} pending=${pend.size}`; if (line.replace(/t=\d+s/, '') !== last) { console.log(line); last = line.replace(/t=\d+s/, ''); }
    if (n) break; await sleep(3000);
  }
  console.log('PENDING', JSON.stringify([...pend.keys()].slice(0, 8).map(r => r.method() + ' ' + short(r.url())))); console.log('BAD', mask(JSON.stringify([...new Set(bad)].slice(0, 12))));
  await p.screenshot({ path: 'waitcards.png' }); b.disconnect(); process.exit(n ? 0 : 4); })().catch(e => { console.error('ERR', e.message); process.exit(1); });
