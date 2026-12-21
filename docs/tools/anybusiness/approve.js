// اعتماد عنصر واحد من «قيد المراجعة» (ينقله إلى «جاهز»). بدون --go يفتح ويتأكد بس.
//   node approve.js "<شركة>" "<عنوان الفيديو بالضبط>" [--go]
const { connect, sleep, mask, openCompanyContent, clickTab } = require('./lib.js');
(async () => { const { b, p } = await connect(); const [company, title] = process.argv.slice(2); const go = process.argv.includes('--go');
  await openCompanyContent(p, company); await sleep(1200);
  const counts = () => p.evaluate(() => { const m = (document.body.innerText || '').match(/(\d+) جاهز · (\d+) مراجعة · (\d+) مادة/); return m ? { ready: +m[1], review: +m[2], mat: +m[3] } : null; });
  const c0 = await counts(); console.log('before', JSON.stringify(c0));
  await clickTab(p, 'قيد المراجعة'); await sleep(1800);
  const label = 'فيديو: ' + title;
  const ok = await p.evaluate((label) => { const els = [...document.querySelectorAll('[aria-label]')].filter(e => e.getAttribute('aria-label') === label && e.offsetParent !== null && /قيد المراجعة/.test(e.innerText || '')); if (els.length !== 1) return 'found-' + els.length; els[0].scrollIntoView({ block: 'center' }); els[0].click(); return 'ok'; }, label);
  if (ok !== 'ok') throw new Error('card ' + ok); await sleep(3000);
  const d = await p.evaluate(() => { const d = document.querySelector('[role="dialog"],[aria-modal="true"]'); if (!d) return null; const L = (d.innerText || '').split('\n').map(s => s.trim()).filter(Boolean); return { head: L.slice(0, 6), note: (d.querySelector('textarea') || {}).value || '', approve: [...d.querySelectorAll('button')].filter(e => (e.innerText || '').trim() === 'موافقة').length }; });
  console.log('dialog', mask(JSON.stringify(d)));
  if (!d || d.head[0] !== title || !d.head.includes('بانتظار الموافقة') || d.approve !== 1) throw new Error('dialog mismatch');
  if (!go) { await p.screenshot({ path: 'approve_dry.png' }); await p.evaluate(() => { const d = document.querySelector('[role="dialog"],[aria-modal="true"]'); const x = [...d.querySelectorAll('button,[role="button"]')].find(e => (e.getAttribute('aria-label') || e.innerText || '').trim() === 'إغلاق'); if (x) x.click(); }); console.log('dry: closed'); b.disconnect(); return; }
  await p.evaluate(() => { const d = document.querySelector('[role="dialog"],[aria-modal="true"]'); [...d.querySelectorAll('button')].find(e => (e.innerText || '').trim() === 'موافقة').click(); });
  let c1 = null, after = null; for (let i = 0; i < 20; i++) { await sleep(1500); after = await p.evaluate(() => ({ dlg: [...document.querySelectorAll('[role="dialog"],[aria-modal="true"]')].map(d => (d.innerText || '').trim().replace(/\n+/g, ' | ').slice(0, 260)) })); c1 = await counts(); if (c1 && c0 && c1.ready === c0.ready + 1) break; if (i === 3) console.log('after-click', mask(JSON.stringify(after))); }
  console.log('after', JSON.stringify(c1), mask(JSON.stringify(after))); await p.screenshot({ path: 'approve_done.png' });
  b.disconnect(); })().catch(e => { console.error('ERR', e.message); process.exit(1); });
